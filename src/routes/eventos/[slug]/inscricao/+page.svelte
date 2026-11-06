<script lang="ts">
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';
	import { A, Alert, Button, Card, Heading, Input, Label, P, Radio } from 'flowbite-svelte';
	import MDHeader from '$lib/components/MDHeader.svelte';
	import MDEventCard from '$lib/components/MDEventCard.svelte';
	import { formatCpf, normalizeCpf } from '$lib/cpf';
	import { getRegistrationState, registrationLabels } from '$lib/events';
	import type { PageProps } from './$types';

	type Turnstile = {
		render: (
			element: HTMLElement,
			options: {
				sitekey: string;
				action: string;
				size: 'flexible';
				language: 'pt-br';
				'error-callback': () => void;
			}
		) => string;
		remove: (id: string) => void;
		reset: (id: string) => void;
	};

	let { data, form }: PageProps = $props();
	let student = $state('');
	let cpf = $state('');
	let cpfTouched = $state(false);
	const invalidCpf = $derived(Boolean(cpf && !normalizeCpf(cpf)));
	const showCpfError = $derived(invalidCpf && (cpfTouched || cpf.length === 14));
	const cpfMessage = 'Informe um CPF válido com 11 dígitos.';
	let widgetError = $state(false);
	let submitting = $state(false);
	let resetChallenge: (() => void) | undefined;
	const registration = $derived(getRegistrationState(data.event, data.now));

	function handleCpfInput(event: Event) {
		const input = event.currentTarget as HTMLInputElement;
		const raw = input.value;
		const digitsBeforeCaret = raw
			.slice(0, input.selectionStart ?? raw.length)
			.replace(/\D/g, '').length;
		const formatted = formatCpf(raw);
		if (raw !== formatted) {
			const caret = Math.min(digitsBeforeCaret, formatted.replace(/\D/g, '').length);
			let position = 0;
			let digits = 0;
			while (digits < caret) {
				if (/\d/.test(formatted[position++])) digits++;
			}
			input.value = formatted;
			input.setSelectionRange(position, position);
		}
		cpf = formatted;
		input.setCustomValidity(formatted && !normalizeCpf(formatted) ? cpfMessage : '');
	}

	function setupChallenge(element: HTMLElement) {
		const sitekey = data.verification.sitekey;
		const action = data.challenge;
		const browser = window as Window & { turnstile?: Turnstile };
		let api: Turnstile | undefined;
		let widget: string | undefined;
		const source = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
		const script =
			document.querySelector<HTMLScriptElement>('script[data-event-turnstile]') ??
			document.createElement('script');

		function render() {
			api = browser.turnstile;
			if (!api) {
				widgetError = true;
				return;
			}
			widget = api.render(element, {
				sitekey,
				action,
				size: 'flexible',
				language: 'pt-br',
				'error-callback': () => {
					widgetError = true;
				}
			});
			resetChallenge = () => {
				if (widget !== undefined) api?.reset(widget);
			};
		}

		function markFailed() {
			widgetError = true;
			script.remove();
		}

		if (browser.turnstile) render();
		else {
			script.addEventListener('load', render, { once: true });
			script.addEventListener('error', markFailed, { once: true });
			if (!script.isConnected) {
				script.dataset.eventTurnstile = 'true';
				script.src = source;
				script.async = true;
				document.head.append(script);
			}
		}
		return () => {
			script.removeEventListener('load', render);
			script.removeEventListener('error', markFailed);
			if (widget !== undefined) api?.remove(widget);
			resetChallenge = undefined;
		};
	}
</script>

<svelte:head><title>Inscrição em {data.event.title} | Meninas Digitais UTFPR-CP</title></svelte:head
>
<MDHeader signedIn={data.signedIn} />

<main class="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6 sm:py-12">
	<A
		href={resolve('/eventos/[slug]', { slug: data.event.slug })}
		class="text-brand-purple underline">Voltar para o evento</A
	>
	<Heading tag="h1" class="text-3xl">Inscrição</Heading>
	<MDEventCard
		event={data.event}
		now={data.now}
		imageSrc={data.event.hasImage
			? resolve('/eventos/[slug]/imagem', { slug: data.event.slug })
			: undefined}
	/>
	{#if data.confirmed}
		<Alert color="green">Inscrição confirmada!</Alert>
	{:else if registration !== 'open'}
		<Alert color="gray">{registrationLabels[registration]}.</Alert>
	{:else if !data.verification.available}
		<Alert color="gray">Inscrições temporariamente indisponíveis.</Alert>
	{:else}
		<Card size="xl" shadow="sm" class="rounded-2xl border-primary-200 p-5 sm:p-6">
			<form
				class="space-y-5"
				method="post"
				action="?/register"
				use:enhance={() => {
					submitting = true;
					return async ({ update }) => {
						try {
							await update({ reset: false });
						} finally {
							submitting = false;
							widgetError = false;
							resetChallenge?.();
						}
					};
				}}
			>
				{#if form?.message}<Alert color="red">{form.message}</Alert>{/if}
				<div>
					<Label for="registration-name" class="mb-1">Nome completo</Label>
					<Input id="registration-name" name="name" required maxlength={120} autocomplete="name" />
				</div>
				<div>
					<Label for="registration-email" class="mb-1">E-mail para certificado</Label>
					<Input
						id="registration-email"
						name="email"
						type="email"
						required
						maxlength={254}
						autocomplete="email"
					/>
				</div>
				<div>
					<Label for="registration-cpf" class="mb-1">CPF para certificado</Label>
					<Input
						id="registration-cpf"
						name="cpf"
						inputmode="numeric"
						required
						value={cpf}
						placeholder="000.000.000-00"
						color={showCpfError ? 'red' : 'default'}
						aria-invalid={showCpfError}
						aria-describedby={showCpfError ? 'registration-cpf-error' : undefined}
						oninput={handleCpfInput}
						onblur={() => {
							cpfTouched = true;
						}}
						oninvalid={() => {
							cpfTouched = true;
						}}
					/>
					{#if showCpfError}
						<P id="registration-cpf-error" class="mt-1 text-sm text-red-700" role="alert"
							>{cpfMessage}</P
						>
					{/if}
				</div>
				<fieldset>
					<legend class="mb-2 font-medium text-primary-950">Você estuda na UTFPR?</legend>
					<div class="flex flex-wrap gap-4">
						<Radio name="student" value="yes" bind:group={student} required>Sim</Radio>
						<Radio name="student" value="no" bind:group={student}>Não</Radio>
					</div>
				</fieldset>
				<div class:hidden={student === 'no'}>
					<Label for="registration-ra" class="mb-1">Registro Acadêmico (RA)</Label>
					<Input
						id="registration-ra"
						name="ra"
						inputmode="numeric"
						pattern={'[0-9]{1,20}'}
						maxlength={20}
						required={student === 'yes'}
						disabled={student === 'no'}
					/>
					<P class="mt-1 text-sm text-primary-900">Obrigatório para estudantes da UTFPR.</P>
				</div>
				{#if data.verification.sitekey}
					<fieldset class="max-w-full rounded-xl border border-primary-200 p-2 sm:p-3">
						<legend class="px-1 font-medium">Verificação humana</legend>
						<div {@attach setupChallenge}></div>
						{#if widgetError}<Alert color="red"
								>Não foi possível carregar a verificação. Recarregue a página e tente novamente.</Alert
							>{/if}
					</fieldset>
				{/if}
				<Button type="submit" disabled={submitting || widgetError} class="w-full"
					>Inscrever-se</Button
				>
			</form>
		</Card>
	{/if}
</main>
