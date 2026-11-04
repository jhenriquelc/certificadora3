import { expect, it } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import Login from './+page.svelte';
import '../../layout.css';

it('keeps the icons outside the text area when login fields are filled', async () => {
	render(Login, { data: {}, form: null, params: {} });

	for (const [label, value] of [
		['E-mail', 'pessoa@example.test'],
		['Senha', 'senha-ficticia']
	]) {
		const field = page.getByLabelText(label, { exact: true });
		await field.fill(value);
		await expect.element(field).toHaveValue(value);

		const input = field.element() as HTMLInputElement;
		const icon = input.parentElement?.querySelector('svg');
		expect(icon).not.toBeNull();
		const textStart =
			input.getBoundingClientRect().left + parseFloat(getComputedStyle(input).paddingLeft);
		expect(textStart).toBeGreaterThan(icon!.getBoundingClientRect().right);
	}
});
