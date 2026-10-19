import { error } from '@sveltejs/kit';
import { and, eq } from 'drizzle-orm';
import { db } from '$lib/server/db';
import { event } from '$lib/server/db/schema';
import { eventImageResponse } from '$lib/server/event-image';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ params, locals }) => {
	const canManage = locals.user?.role === 'admin' || locals.user?.role === 'user';
	const [record] = await db
		.select({ image: event.image })
		.from(event)
		.where(and(eq(event.slug, params.slug), canManage ? undefined : eq(event.status, 'published')));
	if (!record?.image) error(404, 'Imagem não encontrada.');
	return eventImageResponse(record.image);
};
