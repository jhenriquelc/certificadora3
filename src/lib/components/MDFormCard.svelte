<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Card, Heading, P } from 'flowbite-svelte';

	let {
		title,
		description,
		icon,
		children
	}: {
		title: string;
		description?: string;
		icon: Snippet;
		children: Snippet;
	} = $props();
</script>

<Card size="xl" shadow="sm" class="overflow-hidden rounded-2xl border-primary-200">
	<div
		class="border-b border-primary-200 bg-linear-to-br from-primary-50 to-primary-100 px-5 py-6 sm:px-8"
	>
		<div
			class="mb-4 grid size-12 place-items-center rounded-xl bg-primary-700 text-white"
			aria-hidden="true"
		>
			{@render icon()}
		</div>
		<Heading tag="h1" class="text-2xl text-primary-950 sm:text-3xl">{title}</Heading>
		{#if description}
			<P class="mt-2 text-sm text-primary-900">{description}</P>
		{/if}
	</div>
	<div class="p-5 sm:p-8">
		{@render children()}
	</div>
</Card>
