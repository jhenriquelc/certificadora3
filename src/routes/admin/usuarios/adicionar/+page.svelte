<script lang="ts">
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';
	import { Alert, Button, Card, Heading, Input, Label, P } from 'flowbite-svelte';
	import MDHeader from '$lib/components/MDHeader.svelte';
	import type { PageProps } from './$types';

	let { form }: PageProps = $props();
</script>

<svelte:head><title>Adicionar usuário | Meninas Digitais UTFPR-CP</title></svelte:head>
<MDHeader signedIn />

<main class="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6 sm:py-12">
	<Heading tag="h1" class="text-3xl">Adicionar usuário</Heading>
	<Card class="max-w-none border-primary-200 shadow-none">
		<form method="post" action="?/create" use:enhance class="space-y-5">
			{#if form?.message}<Alert color="red">{form.message}</Alert>{/if}
			<div>
				<Label for="member-email" class="mb-1">E-mail do usuário</Label>
				<Input
					id="member-email"
					name="email"
					type="email"
					value={form?.email ?? ''}
					required
					maxlength={254}
					autocomplete="off"
				/>
			</div>
			<div>
				<Label for="member-password" class="mb-1">Senha</Label>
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
				<P id="password-help" class="mt-1 text-sm text-primary-900"
					>Use pelo menos oito caracteres.</P
				>
			</div>
			<div class="flex flex-wrap justify-between gap-3">
				<Button href={resolve('/admin/usuarios')} color="alternative">Cancelar</Button>
				<Button type="submit">Criar usuário</Button>
			</div>
		</form>
	</Card>
</main>
