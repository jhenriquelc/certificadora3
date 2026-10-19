import { redirect } from '@sveltejs/kit';
import { auth } from '$lib/server/auth';
import { requireMember } from '$lib/server/access';
import { searchEvents } from '$lib/server/events';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, url }) => {
	const member = requireMember(locals);
	return {
		user: { id: member.id, name: member.name },
		isAdmin: member.role === 'admin',
		...(await searchEvents(url, { publicOnly: false }))
	};
};

export const actions: Actions = {
	signOut: async ({ request, locals }) => {
		requireMember(locals);
		await auth.api.signOut({ headers: request.headers });
		redirect(303, '/');
	}
};
