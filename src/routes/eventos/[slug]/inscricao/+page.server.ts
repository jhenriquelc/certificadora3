import { fail, redirect } from '@sveltejs/kit';
import { loadEvent } from '$lib/server/events';
import { registerForEvent, validateRegistration } from '$lib/server/registrations';
import {
	registrationChallenge,
	registrationChallengeSettings,
	verifyRegistrationChallenge
} from '$lib/server/turnstile';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals, cookies, url }) => ({
	event: await loadEvent(params.slug),
	now: new Date(),
	signedIn: Boolean(locals.user),
	confirmed:
		cookies.get('recent_registration') === params.slug && url.searchParams.has('confirmada'),
	verification: registrationChallengeSettings(),
	challenge: registrationChallenge
});

export const actions: Actions = {
	register: async ({ params, request, url, cookies }) => {
		const input = await request.formData();
		const result = validateRegistration(input);
		if (!result.record) return fail(400, { message: result.message });
		if (!(await verifyRegistrationChallenge(input.get('cf-turnstile-response'), url.hostname))) {
			return fail(400, {
				message: 'Não foi possível verificar se você é uma pessoa. Tente novamente.'
			});
		}
		const registered = await registerForEvent(params.slug, result.record);
		if (registered.status !== 201) return fail(registered.status, { message: registered.message });
		cookies.set('recent_registration', params.slug, { path: url.pathname, maxAge: 300 });
		redirect(303, '?confirmada=1');
	}
};
