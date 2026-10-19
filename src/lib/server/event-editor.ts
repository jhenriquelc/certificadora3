import { randomUUID } from 'node:crypto';
import { toEventDateTime } from '$lib/event-dates';
import { field } from './form';
import { readEventImage } from './event-image';

export async function validateEvent(form: FormData) {
	const values = {
		title: field(form, 'title'),
		description: field(form, 'description'),
		location: field(form, 'location'),
		startDate: field(form, 'startDate'),
		startTime: field(form, 'startTime'),
		endDate: field(form, 'endDate'),
		endTime: field(form, 'endTime'),
		capacity: field(form, 'capacity'),
		registrationOpen: form.has('registrationOpen')
	};

	const startsAt = toEventDateTime(values.startDate, values.startTime);
	const endsAt = toEventDateTime(values.endDate, values.endTime);
	const capacity = values.capacity === '' ? null : Number(values.capacity);

	if (
		!values.title ||
		values.title.length > 120 ||
		!values.location ||
		values.location.length > 200 ||
		values.description.length > 5000
	) {
		return {
			message: 'Informe um nome e um local válidos. A descrição pode ter até 5.000 caracteres.',
			values
		};
	}
	if (!startsAt || !endsAt || endsAt <= startsAt) {
		return {
			message: 'Informe datas e horários válidos. O término deve ser posterior ao início.',
			values
		};
	}
	if (
		capacity !== null &&
		(!Number.isSafeInteger(capacity) || capacity < 0 || capacity > 2147483647)
	) {
		return { message: 'O limite de vagas deve ser um número inteiro válido.', values };
	}
	const image = await readEventImage(form.get('image'));
	if (image === null) return { message: 'Selecione uma imagem PNG ou JPEG de até 400 KB.', values };

	return {
		record: {
			title: values.title,
			description: values.description,
			location: values.location,
			startsAt,
			endsAt,
			capacity,
			registrationClosed: !values.registrationOpen,
			image: image ?? (form.has('removeImage') ? null : undefined)
		}
	};
}

export function createEventSlug(title: string) {
	const base = title
		.normalize('NFD')
		.replace(/\p{Diacritic}/gu, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.slice(0, 80)
		.replace(/^-+|-+$/g, '');
	return (base || 'evento') + '-' + randomUUID();
}
