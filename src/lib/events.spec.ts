import { describe, expect, it } from 'vitest';
import { getRegistrationState, type EventSummary } from './events';

const now = new Date('2026-11-25T12:00:00Z');
const event: EventSummary = {
	id: '1',
	slug: 'oficina',
	title: 'Oficina',
	description: '',
	location: 'UTFPR',
	status: 'published',
	startsAt: new Date('2026-11-26T12:00:00Z'),
	endsAt: new Date('2026-11-26T13:00:00Z'),
	capacity: null,
	registrationClosed: false,
	registrationCount: 0
};

describe('getRegistrationState', () => {
	it('accepts registrations only for published future events with a free seat', () => {
		expect(getRegistrationState(event, now)).toBe('open');
		expect(getRegistrationState({ ...event, startsAt: now }, now)).toBe('closed');
		expect(getRegistrationState({ ...event, status: 'draft' }, now)).toBe('closed');
		expect(getRegistrationState({ ...event, status: 'cancelled' }, now)).toBe('cancelled');
		expect(getRegistrationState({ ...event, registrationClosed: true }, now)).toBe('closed');
		expect(getRegistrationState({ ...event, capacity: 2, registrationCount: 2 }, now)).toBe('full');
	});
});
