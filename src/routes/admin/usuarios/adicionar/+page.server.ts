import { fail, redirect } from '@sveltejs/kit';
import { requireAdmin } from '$lib/server/access';
import { field, isEmail } from '$lib/server/form';
import { createUser } from '$lib/server/users';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals }) => {
	requireAdmin(locals);
};

export const actions: Actions = {
	create: async ({ locals, request }) => {
		requireAdmin(locals);
		const form = await request.formData();
		const email = field(form, 'email').toLowerCase();
		const password = form.get('password');
		if (!isEmail(email)) return fail(400, { message: 'Informe um e-mail válido.', email });
		if (typeof password !== 'string' || password.length < 8 || password.length > 128) {
			return fail(400, { message: 'A senha deve ter entre 8 e 128 caracteres.', email });
		}
		try {
			await createUser({ email, name: email.split('@')[0], password, role: 'user' });
		} catch (cause) {
			if (cause instanceof Error && cause.message === 'USER_ALREADY_EXISTS') {
				return fail(409, { message: 'Já existe um usuário com esse e-mail.', email });
			}
			return fail(500, {
				message: 'Não foi possível cadastrar o usuário. Tente novamente.',
				email
			});
		}
		redirect(303, '/admin/usuarios');
	}
};
