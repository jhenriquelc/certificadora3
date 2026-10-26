import { asc, eq } from 'drizzle-orm';
import { requireMember } from '$lib/server/access';
import { loadEvent } from '$lib/server/events';
import { db } from '$lib/server/db';
import { eventRegistration } from '$lib/server/db/schema';
import type { RequestHandler } from './$types';

function csvCell(value: string | null) {
	const text = value ?? '';
	const safe = /^[\s\uFEFF]*[=+@-]|^[\t\r\n]/.test(text) ? "'" + text : text;
	return '"' + safe.replaceAll('"', '""') + '"';
}

export const GET: RequestHandler = async ({ locals, params }) => {
	requireMember(locals);
	const event = await loadEvent(params.slug, false);
	const rows = await db
		.select({
			name: eventRegistration.name,
			email: eventRegistration.email,
			cpf: eventRegistration.cpf,
			ra: eventRegistration.ra
		})
		.from(eventRegistration)
		.where(eq(eventRegistration.eventId, event.id))
		.orderBy(asc(eventRegistration.name), asc(eventRegistration.id));
	const body = [
		'Nome,E-mail,CPF,RA',
		...rows.map((row) => [row.name, row.email, row.cpf, row.ra].map(csvCell).join(','))
	];
	return new Response('\uFEFF' + body.join('\r\n'), {
		headers: {
			'Content-Type': 'text/csv; charset=utf-8',
			'Content-Disposition': 'attachment; filename="inscricoes.csv"',
			'Cache-Control': 'private, no-store'
		}
	});
};
