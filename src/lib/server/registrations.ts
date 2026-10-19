import { and, eq } from 'drizzle-orm';
import { db } from '$lib/server/db';
import { event, eventRegistration } from '$lib/server/db/schema';
import { getRegistrationState, registrationLabels } from '$lib/events';
import { field, isEmail } from './form';

export function normalizeCpf(input: string) {
	if (!/^(?:\d{11}|\d{3}\.\d{3}\.\d{3}-\d{2})$/.test(input)) return null;
	const cpf = input.replace(/\D/g, '');
	if (/^(\d)\1{10}$/.test(cpf)) return null;
	for (const size of [9, 10]) {
		const sum = [...cpf.slice(0, size)].reduce(
			(total, digit, i) => total + Number(digit) * (size + 1 - i),
			0
		);
		if (((sum * 10) % 11) % 10 !== Number(cpf[size])) return null;
	}
	return cpf;
}

export function validateRegistration(form: FormData) {
	const name = field(form, 'name');
	const email = field(form, 'email').toLowerCase();
	const cpf = normalizeCpf(field(form, 'cpf'));
	const student = field(form, 'student');
	const ra = student === 'yes' ? field(form, 'ra') : null;
	if (!name || name.length > 120) return { message: 'Informe o nome completo.' };
	if (!isEmail(email)) return { message: 'Informe um e-mail válido.' };
	if (!cpf) return { message: 'Informe um CPF válido.' };
	if (student !== 'yes' && student !== 'no') return { message: 'Informe se você estuda na UTFPR.' };
	if (ra !== null && !/^\d{1,20}$/.test(ra))
		return { message: 'Informe o RA usando apenas números.' };
	return { record: { name, email, cpf, ra } };
}

export async function registerForEvent(
	slug: string,
	record: { name: string; email: string; cpf: string; ra: string | null }
) {
	return db.transaction(async (tx) => {
		// Serialize submissions for the same event before checking the remaining seats.
		const [current] = await tx
			.select({
				id: event.id,
				status: event.status,
				startsAt: event.startsAt,
				capacity: event.capacity,
				registrationClosed: event.registrationClosed
			})
			.from(event)
			.where(and(eq(event.slug, slug), eq(event.status, 'published')))
			.for('update');
		if (!current) return { status: 404, message: 'Evento não encontrado.' } as const;
		const registrationCount = await tx.$count(
			eventRegistration,
			eq(eventRegistration.eventId, current.id)
		);
		const state = getRegistrationState({ ...current, registrationCount }, new Date());
		if (state !== 'open') return { status: 409, message: registrationLabels[state] + '.' } as const;

		const [created] = await tx
			.insert(eventRegistration)
			.values({ ...record, eventId: current.id })
			.onConflictDoNothing()
			.returning({ id: eventRegistration.id });
		if (!created)
			return {
				status: 409,
				message: 'Já existe uma inscrição neste evento com este CPF ou RA.'
			} as const;
		return { status: 201 } as const;
	});
}
