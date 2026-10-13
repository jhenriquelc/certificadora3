<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { SvelteURLSearchParams } from 'svelte/reactivity';
	import { A, Alert, Heading, P } from 'flowbite-svelte';
	import MDHeader from '$lib/components/MDHeader.svelte';
	import MDEventCard from '$lib/components/MDEventCard.svelte';
	import MDEventPagination from '$lib/components/MDEventPagination.svelte';
	import MDEventSearch from '$lib/components/MDEventSearch.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	function pageHref(number: number) {
		const query = new SvelteURLSearchParams(page.url.searchParams);
		query.set('pagina', String(number));
		return resolve('/arquivo') + '?' + query.toString();
	}
</script>

<svelte:head><title>Buscar eventos | Meninas Digitais UTFPR-CP</title></svelte:head>
<MDHeader signedIn={data.signedIn} />

<main class="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6 sm:py-12">
	<div class="space-y-2">
		<Heading tag="h1" class="text-3xl"
			>{data.filters.past ? 'Eventos passados' : 'Buscar eventos'}</Heading
		>
		{#if data.filters.past}
			<A href={resolve('/arquivo')} class="text-brand-purple underline"
				>Buscar em todos os eventos</A
			>
		{/if}
	</div>
	<MDEventSearch {...data.filters} />

	{#if data.message}
		<Alert color="red">{data.message}</Alert>
	{:else}
		<section aria-label="Resultados da busca" class="space-y-4">
			{#each data.events as event (event.id)}
				<MDEventCard
					{event}
					now={data.now}
					href={resolve('/eventos/[slug]', { slug: event.slug })}
					imageSrc={event.hasImage
						? resolve('/eventos/[slug]/imagem', { slug: event.slug })
						: undefined}
					registrationHref={resolve('/eventos/[slug]/inscricao', { slug: event.slug })}
				/>
			{:else}
				<P class="rounded-xl border border-primary-200 p-5 text-primary-900"
					>Nenhum evento encontrado.</P
				>
			{/each}
		</section>
		<MDEventPagination
			page={data.page}
			previous={data.page > 1 ? pageHref(data.page - 1) : undefined}
			next={data.hasNext ? pageHref(data.page + 1) : undefined}
		/>
	{/if}
</main>
