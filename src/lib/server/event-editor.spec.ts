import { expect, it } from 'vitest';
import { validateEvent } from './event-editor';

function eventForm() {
	const form = new FormData();
	form.set('title', 'Oficina de programação');
	form.set('location', 'UTFPR');
	form.set('startDate', '2026-12-10');
	form.set('startTime', '14:30');
	return form;
}

it('validates an event with only its start date and time', async () => {
	const result = await validateEvent(eventForm());
	expect(result).toHaveProperty('record.startsAt', new Date('2026-12-10T17:30:00Z'));
	expect(result).not.toHaveProperty('record.endsAt');
});

it('rejects an event without a valid time', async () => {
	const form = eventForm();
	form.set('startTime', '');
	expect(await validateEvent(form)).toHaveProperty(
		'message',
		'Informe uma data e um horário válidos para o evento.'
	);
});
