<script lang="ts">
	import { enhance } from '$app/forms';
	import { Alert, Button, Card, Heading, Input, Label } from 'flowbite-svelte';
	import MDHeader from '$lib/components/MDHeader.svelte';
	import type { PageProps } from './$types';

	let { form }: PageProps = $props();
</script>

<svelte:head><title>Entrar | Meninas Digitais UTFPR-CP</title></svelte:head>
<MDHeader />

<main class="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
	<Card class="max-w-none border-primary-200 shadow-none">
		<Heading tag="h1" class="mb-5 text-3xl">Entrar</Heading>
		<form method="post" action="?/signInEmail" use:enhance class="space-y-5">
			{#if form?.message}<Alert color="red">{form.message}</Alert>{/if}
			<div>
				<Label for="login-email" class="mb-1">E-mail</Label>
				<Input
					id="login-email"
					type="email"
					name="email"
					value={form?.email ?? ''}
					autocomplete="username"
					required
					maxlength={254}
				/>
			</div>
			<div>
				<Label for="login-password" class="mb-1">Senha</Label>
				<Input
					id="login-password"
					type="password"
					name="password"
					autocomplete="current-password"
					required
				/>
			</div>
			<div class="flex justify-center">
				<Button type="submit" class="w-full sm:w-auto">Entrar</Button>
			</div>
		</form>
	</Card>
</main>
