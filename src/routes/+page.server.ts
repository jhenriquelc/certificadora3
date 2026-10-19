import { loadHomeEvents } from '$lib/server/events';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => ({
	events: await loadHomeEvents(new Date()),
	signedIn: Boolean(locals.user)
});
