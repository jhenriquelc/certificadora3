import { describe, expect, it, vi } from 'vitest';
import { normalizeCpf, validateRegistration } from './registrations';

vi.mock('$lib/server/db', () => ({ db: {} }));

describe('registration form', () => {
	it('normalizes a valid CPF and rejects invalid check digits and repeated digits', () => {
		expect(normalizeCpf('529.982.247-25')).toBe('52998224725');
		expect(normalizeCpf('529.982.247-26')).toBeNull();
		expect(normalizeCpf('11111111111')).toBeNull();
	});

	it('requires RA only for students and ignores a stale value for other participants', () => {
		const form = new FormData();
		form.set('name', 'Pessoa de Teste');
		form.set('email', 'pessoa@example.com');
		form.set('cpf', '52998224725');
		form.set('student', 'yes');
		expect(validateRegistration(form)).toHaveProperty('message');
		form.set('ra', '0123456');
		expect(validateRegistration(form)).toHaveProperty('record.ra', '0123456');
		form.set('student', 'no');
		expect(validateRegistration(form)).toHaveProperty('record.ra', null);
	});
});
