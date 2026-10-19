import { asc, eq } from 'drizzle-orm';
import { requireMember } from '$lib/server/access';
import { loadEvent } from '$lib/server/events';
import { db } from '$lib/server/db';
import { eventRegistration } from '$lib/server/db/schema';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals, setHeaders }) => {
	requireMember(locals);
	setHeaders({ 'cache-control': 'private, no-store' });
	const event = await loadEvent(params.slug, false);
	const registrations = await db
		.select()
		.from(eventRegistration)
		.where(eq(eventRegistration.eventId, event.id))
		.orderBy(asc(eventRegistration.name), asc(eventRegistration.id));
	return { event, registrations, now: new Date() };
};
