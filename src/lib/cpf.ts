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

export function formatCpf(input: string) {
	const digits = input.replace(/\D/g, '').slice(0, 11);
	const groups = [digits.slice(0, 3), digits.slice(3, 6), digits.slice(6, 9)];
	const suffix = digits.slice(9);
	return groups.filter(Boolean).join('.') + (suffix ? '-' + suffix : '');
}
