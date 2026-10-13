<script lang="ts">
	import { resolve } from '$app/paths';
	import { A, Badge, Button, Heading, P } from 'flowbite-svelte';
	import MDHeader from '$lib/components/MDHeader.svelte';
	import MDEventImage from '$lib/components/MDEventImage.svelte';
	import { eventDate, eventTime, getRegistrationState, registrationLabels } from '$lib/events';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const event = $derived(data.event);
	const registration = $derived(getRegistrationState(event, data.now));
</script>

<svelte:head><title>{event.title} | Meninas Digitais UTFPR-CP</title></svelte:head>
<MDHeader signedIn={data.signedIn} />

<main class="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6 sm:py-12">
	<A href={resolve('/arquivo')} class="text-brand-purple underline">Voltar para eventos</A>
	<Heading tag="h1" class="text-3xl wrap-break-word sm:text-4xl">{event.title}</Heading>
	<MDEventImage
		src={event.hasImage ? resolve('/eventos/[slug]/imagem', { slug: event.slug }) : undefined}
		alt={'Imagem de divulgação de ' + event.title}
		class="h-52 w-full sm:h-72"
	/>
	<dl
		class="grid gap-4 rounded-xl border border-primary-200 bg-primary-50 p-4 text-primary-950 sm:grid-cols-3"
	>
		<div>
			<dt class="text-sm font-bold">Data de início</dt>
			<dd>
				<time datetime={event.startsAt.toISOString()}>{eventDate.format(event.startsAt)}</time>
			</dd>
		</div>
		<div>
			<dt class="text-sm font-bold">Horário</dt>
			<dd>
				{eventTime.format(event.startsAt)} a {eventTime.format(event.endsAt)}{eventDate.format(
					event.startsAt
				) !== eventDate.format(event.endsAt)
					? ' (' + eventDate.format(event.endsAt) + ')'
					: ''}
			</dd>
		</div>
		<div>
			<dt class="text-sm font-bold">Local</dt>
			<dd>{event.location}</dd>
		</div>
	</dl>
	{#if registration === 'open'}
		<Button href={resolve('/eventos/[slug]/inscricao', { slug: event.slug })} class="w-full"
			>Inscrever-se</Button
		>
	{:else}
		<Badge color="gray">{registrationLabels[registration]}</Badge>
	{/if}
	<section aria-label="Descrição do evento" class="space-y-2">
		<Heading tag="h2" class="text-2xl">Descrição</Heading>
		<P class="wrap-break-word whitespace-pre-wrap text-primary-900"
			>{event.description || 'Evento sem descrição.'}</P
		>
	</section>
</main>
