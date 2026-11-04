<script lang="ts">
	import { enhance } from '$app/forms';
	import { Alert, Button, ButtonGroup, Input, InputAddon, Label } from 'flowbite-svelte';
	import { ArrowRightOutline, EnvelopeOutline, LockOutline } from 'flowbite-svelte-icons';
	import MDFormCard from '$lib/components/MDFormCard.svelte';
	import MDHeader from '$lib/components/MDHeader.svelte';
	import type { PageProps } from './$types';

	let { form }: PageProps = $props();
</script>

<svelte:head><title>Entrar | Meninas Digitais UTFPR-CP</title></svelte:head>
<MDHeader />

<main class="mx-auto max-w-lg px-4 py-8 sm:px-6 sm:py-16">
	<MDFormCard
		title="Entrar"
		description="Use sua conta do projeto para acessar o painel de eventos."
	>
		{#snippet icon()}<LockOutline class="size-6" />{/snippet}
		<form method="post" action="?/signInEmail" use:enhance class="space-y-5">
			{#if form?.message}<Alert color="red">{form.message}</Alert>{/if}
			<div>
				<Label for="login-email" class="mb-1">E-mail</Label>
				<ButtonGroup class="w-full">
					<InputAddon
						><EnvelopeOutline aria-hidden="true" class="size-5 text-primary-700" /></InputAddon
					>
					<Input
						id="login-email"
						type="email"
						name="email"
						value={form?.email ?? ''}
						autocomplete="username"
						required
						maxlength={254}
					/>
				</ButtonGroup>
			</div>
			<div>
				<Label for="login-password" class="mb-1">Senha</Label>
				<ButtonGroup class="w-full">
					<InputAddon><LockOutline aria-hidden="true" class="size-5 text-primary-700" /></InputAddon
					>
					<Input
						id="login-password"
						type="password"
						name="password"
						autocomplete="current-password"
						required
					/>
				</ButtonGroup>
			</div>
			<Button type="submit" class="w-full gap-2">
				Entrar
				<ArrowRightOutline aria-hidden="true" class="size-4 shrink-0" />
			</Button>
		</form>
	</MDFormCard>
</main>
