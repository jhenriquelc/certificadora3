import { error, redirect } from '@sveltejs/kit';

export function requireMember(locals: App.Locals) {
	if (!locals.user) redirect(302, '/admin/login');
	if (locals.user.role !== 'admin' && locals.user.role !== 'user') {
		error(403, 'Você não tem permissão para acessar esta página.');
	}
	return locals.user;
}

export function requireAdmin(locals: App.Locals) {
	const member = requireMember(locals);
	if (member.role !== 'admin') error(403, 'Área exclusiva para administradores.');
	return member;
}
