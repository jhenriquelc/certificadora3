<script lang="ts">
	import { resolve } from '$app/paths';
	import { A, Button, Card, Heading, P } from 'flowbite-svelte';
	import { SearchOutline } from 'flowbite-svelte-icons';
	import MDHeader from '$lib/components/MDHeader.svelte';
	import MDEventCard from '$lib/components/MDEventCard.svelte';
	import type { EventSummary } from '$lib/events';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head><title>Início | Meninas Digitais UTFPR-CP</title></svelte:head>
<MDHeader signedIn={data.signedIn} />

<main class="mx-auto max-w-5xl space-y-10 px-4 py-8 sm:px-6 sm:py-12">
	<Card
		size="xl"
		shadow="sm"
		class="rounded-2xl border-primary-200 bg-primary-100 px-5 py-8 sm:px-8"
	>
		<Heading tag="h1" class="text-3xl text-primary-950 sm:text-4xl">
			Meninas Digitais: participe de eventos
		</Heading>
	</Card>
	<section aria-label="Próximos eventos" class="space-y-4">
		<div class="flex flex-wrap items-center justify-between gap-3">
			<Heading tag="h2" class="text-2xl">Próximos eventos</Heading>
			<Button href={resolve('/arquivo')} color="alternative" class="gap-2">
				<SearchOutline aria-hidden="true" class="size-4 shrink-0" /> Buscar um evento
			</Button>
		</div>
		{@render eventCards(data.events.upcoming, 'Nenhum evento programado no momento.')}
	</section>
	<section aria-label="Eventos anteriores" class="space-y-4">
		<div class="flex flex-wrap items-center justify-between gap-3">
			<Heading tag="h2" class="text-2xl">Eventos anteriores</Heading>
			<A href={resolve('/arquivo') + '?anteriores=1'} class="text-brand-purple underline">
				Ver arquivo
			</A>
		</div>
		{@render eventCards(data.events.past, 'Ainda não há eventos anteriores.')}
	</section>
</main>

{#snippet eventCards(events: (EventSummary & { hasImage: boolean })[], empty: string)}
	{#each events as event (event.id)}
		<MDEventCard
			{event}
			now={data.events.now}
			href={resolve('/eventos/[slug]', { slug: event.slug })}
			imageSrc={event.hasImage
				? resolve('/eventos/[slug]/imagem', { slug: event.slug })
				: undefined}
			registrationHref={resolve('/eventos/[slug]/inscricao', { slug: event.slug })}
		/>
	{:else}
		<P class="rounded-xl border border-primary-200 p-5 text-primary-900">{empty}</P>
	{/each}
{/snippet}
