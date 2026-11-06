import { expect, it } from 'vitest';
import { formatCpf, normalizeCpf } from './cpf';

it('masks a partial or pasted CPF and limits it to eleven digits', () => {
	expect(formatCpf('5299822')).toBe('529.982.2');
	expect(formatCpf(' 529.982.247-25 ')).toBe('529.982.247-25');
	expect(formatCpf('529982247250')).toBe('529.982.247-25');
});

it('normalizes a valid CPF and rejects invalid check digits and repeated digits', () => {
	expect(normalizeCpf('529.982.247-25')).toBe('52998224725');
	expect(normalizeCpf('52998224725')).toBe('52998224725');
	expect(normalizeCpf('529.982.247-26')).toBeNull();
	expect(normalizeCpf('11111111111')).toBeNull();
	expect(normalizeCpf('529.982.247')).toBeNull();
});
