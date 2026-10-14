<script lang="ts">
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { SvelteURLSearchParams } from 'svelte/reactivity';
	import { Alert, Button, Heading, P } from 'flowbite-svelte';
	import MDHeader from '$lib/components/MDHeader.svelte';
	import MDEventCard from '$lib/components/MDEventCard.svelte';
	import MDEventPagination from '$lib/components/MDEventPagination.svelte';
	import MDEventSearch from '$lib/components/MDEventSearch.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	function pageHref(number: number) {
		const query = new SvelteURLSearchParams(page.url.searchParams);
		query.set('pagina', String(number));
		return resolve('/admin') + '?' + query.toString();
	}
</script>

<svelte:head><title>Painel de eventos | Meninas Digitais UTFPR-CP</title></svelte:head>
<MDHeader signedIn />

<main class="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6 sm:py-12">
	<div class="flex flex-wrap items-center justify-between gap-4">
		<Heading tag="h1" class="text-3xl">Painel de eventos</Heading>
		<form method="post" action="?/signOut" use:enhance>
			<Button type="submit" color="alternative">Sair</Button>
		</form>
	</div>
	<MDEventSearch {...data.filters} />
	<div class="flex flex-wrap gap-3">
		<Button href={resolve('/admin/eventos/editar/[[slug]]', {})}>Adicionar evento</Button>
		{#if data.isAdmin}
			<Button href={resolve('/admin/usuarios')} color="alternative">Gerenciar usuários</Button>
		{/if}
	</div>
	{#if data.message}
		<Alert color="red">{data.message}</Alert>
	{:else}
		<section aria-label="Eventos do painel" class="space-y-4">
			{#each data.events as event (event.id)}
				<MDEventCard
					{event}
					now={data.now}
					href={resolve('/admin/eventos/[slug]', { slug: event.slug })}
					imageSrc={event.hasImage
						? resolve('/eventos/[slug]/imagem', { slug: event.slug })
						: undefined}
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
