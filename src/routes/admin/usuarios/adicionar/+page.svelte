<script lang="ts">
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';
	import { Alert, Button, ButtonGroup, Input, InputAddon, Label, P } from 'flowbite-svelte';
	import { EnvelopeOutline, LockOutline, UserAddOutline } from 'flowbite-svelte-icons';
	import MDFormCard from '$lib/components/MDFormCard.svelte';
	import MDHeader from '$lib/components/MDHeader.svelte';
	import type { PageProps } from './$types';

	let { form }: PageProps = $props();
</script>

<svelte:head><title>Adicionar usuário | Meninas Digitais UTFPR-CP</title></svelte:head>
<MDHeader signedIn />

<main class="mx-auto max-w-lg px-4 py-8 sm:px-6 sm:py-16">
	<MDFormCard title="Adicionar usuário" description="Defina o e-mail e a senha inicial da conta.">
		{#snippet icon()}<UserAddOutline class="size-6" />{/snippet}
		<form method="post" action="?/create" use:enhance class="space-y-5">
			{#if form?.message}<Alert color="red">{form.message}</Alert>{/if}
			<div>
				<Label for="member-email" class="mb-1">E-mail do usuário</Label>
				<ButtonGroup class="w-full">
					<InputAddon
						><EnvelopeOutline aria-hidden="true" class="size-5 text-primary-700" /></InputAddon
					>
					<Input
						id="member-email"
						name="email"
						type="email"
						value={form?.email ?? ''}
						required
						maxlength={254}
						autocomplete="off"
					/>
				</ButtonGroup>
			</div>
			<div>
				<Label for="member-password" class="mb-1">Senha</Label>
				<ButtonGroup class="w-full">
					<InputAddon><LockOutline aria-hidden="true" class="size-5 text-primary-700" /></InputAddon
					>
					<Input
						id="member-password"
						name="password"
						type="password"
						required
						minlength={8}
						maxlength={128}
						autocomplete="new-password"
						aria-describedby="password-help"
					/>
				</ButtonGroup>
				<P id="password-help" class="mt-1 text-sm text-primary-900"
					>Use pelo menos oito caracteres.</P
				>
			</div>
			<div class="flex flex-wrap justify-end gap-3 border-t border-primary-100 pt-5">
				<Button href={resolve('/admin/usuarios')} color="alternative">Cancelar</Button>
				<Button type="submit">Criar usuário</Button>
			</div>
		</form>
	</MDFormCard>
</main>
