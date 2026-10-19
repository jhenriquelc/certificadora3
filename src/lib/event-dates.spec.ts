import { describe, expect, it } from 'vitest';
import { eventDateFields, shiftDateYears, toEventDateTime } from './event-dates';

describe('event dates', () => {
	it('round trips dates at midnight in the campus time zone', () => {
		const date = toEventDateTime('2026-12-10', '23:30');
		expect(date?.toISOString()).toBe('2026-12-11T02:30:00.000Z');
		expect(date && eventDateFields(date)).toEqual({ date: '2026-12-10', time: '23:30' });
	});

	it('rejects overflowing dates and clamps leap days in filter bounds', () => {
		expect(toEventDateTime('2027-02-29')).toBeNull();
		expect(shiftDateYears('2028-02-29', 2)).toBe('2030-02-28');
	});
});
