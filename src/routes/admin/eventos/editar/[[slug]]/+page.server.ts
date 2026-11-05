import { error, fail, redirect } from '@sveltejs/kit';
import { and, eq, ne } from 'drizzle-orm';
import { requireMember } from '$lib/server/access';
import { db } from '$lib/server/db';
import { event } from '$lib/server/db/schema';
import { createEventSlug, validateEvent } from '$lib/server/event-editor';
import { eventFormValues, loadEvent } from '$lib/server/events';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, params }) => {
	requireMember(locals);
	if (!params.slug) return { event: null, values: null };
	const current = await loadEvent(params.slug, false);
	return { event: current, values: eventFormValues(current) };
};

export const actions: Actions = {
	save: async ({ locals, params, request }) => {
		const member = requireMember(locals);
		const result = await validateEvent(await request.formData());
		if (!result.record) return fail(400, { message: result.message, values: result.values });

		const slug = params.slug ?? createEventSlug(result.record.title);
		if (params.slug) {
			const [updated] = await db
				.update(event)
				.set(result.record)
				.where(and(eq(event.slug, slug), ne(event.status, 'cancelled')))
				.returning({ id: event.id });
			if (!updated) error(404, 'Não foi encontrado um evento ativo para editar.');
		} else {
			await db.insert(event).values({
				...result.record,
				// New events use one timestamp, but the legacy column still requires a value.
				endsAt: result.record.startsAt,
				slug,
				status: 'published',
				createdById: member.id
			});
		}
		redirect(303, '/admin/eventos/' + slug);
	},
	cancel: async ({ locals, params }) => {
		requireMember(locals);
		if (!params.slug) error(404, 'Evento não encontrado.');
		const [cancelled] = await db
			.update(event)
			.set({ status: 'cancelled' })
			.where(eq(event.slug, params.slug))
			.returning({ id: event.id });
		if (!cancelled) error(404, 'Evento não encontrado.');
		redirect(303, '/admin/eventos/' + params.slug);
	}
};
