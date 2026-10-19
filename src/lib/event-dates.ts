import { eventTimeZone } from './events';

const localDateTime = new Intl.DateTimeFormat('sv-SE', {
	timeZone: eventTimeZone,
	dateStyle: 'short',
	timeStyle: 'short'
});

const localOffset = new Intl.DateTimeFormat('en-US', {
	timeZone: eventTimeZone,
	timeZoneName: 'longOffset'
});

export function toEventDateTime(date: string, time = '00:00') {
	if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time)) return null;
	const utc = new Date(date + 'T' + time + ':00Z');
	if (!Number.isFinite(utc.getTime())) return null;

	const offset = localOffset.formatToParts(utc).find(({ type }) => type === 'timeZoneName')?.value;
	const parsed = new Date(date + 'T' + time + ':00' + (offset?.slice(3) || 'Z'));
	return Number.isFinite(parsed.getTime()) && localDateTime.format(parsed) === date + ' ' + time
		? parsed
		: null;
}

export function eventDateFields(timestamp: Date) {
	const [date, time] = localDateTime.format(timestamp).split(' ');
	return { date, time };
}

export function shiftDateYears(date: string, years: number) {
	const [year, month, day] = date.split('-').map(Number);
	const targetYear = year + years;
	const daysInMonth = new Date(Date.UTC(targetYear, month, 0)).getUTCDate();
	return [
		String(targetYear).padStart(4, '0'),
		String(month).padStart(2, '0'),
		String(Math.min(day, daysInMonth)).padStart(2, '0')
	].join('-');
}
