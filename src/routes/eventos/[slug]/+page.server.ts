import { loadEvent } from '$lib/server/events';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals }) => ({
	event: await loadEvent(params.slug),
	now: new Date(),
	signedIn: Boolean(locals.user)
});
