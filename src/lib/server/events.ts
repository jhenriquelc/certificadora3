import { error } from '@sveltejs/kit';
import { and, asc, desc, eq, gt, gte, isNotNull, lt, lte, sql, type SQL } from 'drizzle-orm';
import { eventDateFields, shiftDateYears, toEventDateTime } from '$lib/event-dates';
import { db } from '$lib/server/db';
import { event, eventRegistration } from '$lib/server/db/schema';

const registrationCount = db.$count(eventRegistration, eq(eventRegistration.eventId, event.id));
const eventFields = {
	id: event.id,
	slug: event.slug,
	title: event.title,
	description: event.description,
	location: event.location,
	startsAt: event.startsAt,
	endsAt: event.endsAt,
	status: event.status,
	capacity: event.capacity,
	registrationClosed: event.registrationClosed,
	hasImage: sql<boolean>`(${isNotNull(event.image)})`,
	registrationCount
};

export async function loadEvent(slug: string, publicOnly = true) {
	const [result] = await db
		.select(eventFields)
		.from(event)
		.where(and(eq(event.slug, slug), publicOnly ? eq(event.status, 'published') : undefined));
	if (!result) error(404, 'Evento não encontrado.');
	return result;
}

export async function loadHomeEvents(now: Date) {
	const published = eq(event.status, 'published');
	const [upcoming, past] = await Promise.all([
		db
			.select(eventFields)
			.from(event)
			.where(and(published, gt(event.startsAt, now)))
			.orderBy(asc(event.startsAt), asc(event.id))
			.limit(10),
		db
			.select(eventFields)
			.from(event)
			.where(and(published, lte(event.startsAt, now)))
			.orderBy(desc(event.startsAt), asc(event.id))
			.limit(10)
	]);
	return { upcoming, past, now };
}

export async function searchEvents(url: URL, { publicOnly = true } = {}) {
	const now = new Date();
	const title = (url.searchParams.get('nome') ?? '').trim().slice(0, 120);
	const past = publicOnly && url.searchParams.get('anteriores') === '1';
	const from = url.searchParams.get('inicio') ?? '';
	const to = url.searchParams.get('fim') ?? '';
	const page = Math.max(
		1,
		Math.min(100000, Number.parseInt(url.searchParams.get('pagina') ?? '', 10) || 1)
	);
	const filters = { title, from, to, past };
	const fromTime = from ? toEventDateTime(from) : null;
	const toTime = to ? toEventDateTime(to, '23:59') : null;

	let message = '';
	if ((from && !fromTime) || (to && !toTime)) message = 'Informe datas válidas.';
	else if (from && to && (to < from || to > shiftDateYears(from, 2))) {
		message = 'Informe um intervalo de até dois anos, com a data final após a inicial.';
	}
	if (message) return { events: [], now, filters, page, hasNext: false, message };

	const conditions: (SQL | undefined)[] = [
		publicOnly ? eq(event.status, 'published') : undefined,
		past ? lte(event.startsAt, now) : undefined,
		title ? sql`strpos(lower(${event.title}), lower(${title})) > 0` : undefined
	];
	const lower = fromTime ?? (to ? toEventDateTime(shiftDateYears(to, -2)) : null);
	const upper = toTime ?? (from ? toEventDateTime(shiftDateYears(from, 2), '23:59') : null);
	if (lower) conditions.push(gte(event.startsAt, lower));
	if (upper) conditions.push(lt(event.startsAt, new Date(upper.getTime() + 60_000)));

	const size = 20;
	const results = await db
		.select(eventFields)
		.from(event)
		.where(and(...conditions))
		.orderBy(desc(event.startsAt), asc(event.id))
		.limit(size + 1)
		.offset((page - 1) * size);
	return {
		events: results.slice(0, size),
		now,
		filters,
		page,
		hasNext: results.length > size,
		message
	};
}

export function eventFormValues(record: Awaited<ReturnType<typeof loadEvent>>) {
	const start = eventDateFields(record.startsAt);
	const end = eventDateFields(record.endsAt);
	return {
		title: record.title,
		description: record.description,
		location: record.location,
		startDate: start.date,
		startTime: start.time,
		endDate: end.date,
		endTime: end.time,
		capacity: record.capacity?.toString() ?? '',
		registrationOpen: !record.registrationClosed
	};
}
