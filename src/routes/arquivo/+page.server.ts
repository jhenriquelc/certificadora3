import { searchEvents } from '$lib/server/events';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, url }) => ({
	...(await searchEvents(url)),
	signedIn: Boolean(locals.user)
});
