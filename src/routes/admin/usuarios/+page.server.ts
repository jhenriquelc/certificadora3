import { asc, eq, sql, and } from 'drizzle-orm';
import { fail } from '@sveltejs/kit';
import { requireAdmin } from '$lib/server/access';
import { db } from '$lib/server/db';
import { user } from '$lib/server/db/schema';
import { field } from '$lib/server/form';
import { deactivateUser, reactivateUser } from '$lib/server/users';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, url }) => {
	requireAdmin(locals);
	const email = (url.searchParams.get('email') ?? '').trim().toLowerCase().slice(0, 254);
	const members = await db
		.select({ id: user.id, email: user.email, name: user.name, deactivatedAt: user.deactivatedAt })
		.from(user)
		.where(
			and(
				eq(user.role, 'user'),
				email ? sql`strpos(lower(${user.email}), ${email}) > 0` : undefined
			)
		)
		.orderBy(asc(user.email));
	return { email, members };
};

export const actions: Actions = {
	changeStatus: async ({ locals, request }) => {
		requireAdmin(locals);
		const input = await request.formData();
		const id = field(input, 'id');
		const [member] = await db
			.select({ id: user.id, deactivatedAt: user.deactivatedAt })
			.from(user)
			.where(and(eq(user.id, id), eq(user.role, 'user')));
		if (!member) return fail(404, { message: 'Usuário não encontrado.' });
		const operation = field(input, 'operation');
		if (operation === 'deactivate' && !member.deactivatedAt) {
			await deactivateUser(id);
			return { message: 'Usuário inativado.' };
		}
		if (operation === 'reactivate' && member.deactivatedAt) {
			await reactivateUser(id);
			return { message: 'Usuário reativado.' };
		}
		return fail(409, {
			message: 'O estado do usuário já mudou. Atualize a página e tente novamente.'
		});
	}
};
