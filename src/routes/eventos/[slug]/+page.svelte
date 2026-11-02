<script lang="ts">
	import { resolve } from '$app/paths';
	import { A, Badge, Button, Card, Heading, P } from 'flowbite-svelte';
	import { CalendarMonthOutline, ClockOutline, MapPinOutline } from 'flowbite-svelte-icons';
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
	<Card size="xl" shadow="sm" class="overflow-hidden rounded-2xl border-primary-200">
		<MDEventImage
			src={event.hasImage ? resolve('/eventos/[slug]/imagem', { slug: event.slug }) : undefined}
			alt={'Imagem de divulgação de ' + event.title}
			class="h-52 w-full rounded-none! sm:h-72"
		/>
		<div class="space-y-5 p-5 sm:p-6">
			<dl class="grid gap-5 text-primary-950 sm:grid-cols-3">
				<div>
					<dt class="mb-1 flex items-center gap-2 text-sm font-bold">
						<CalendarMonthOutline
							aria-hidden="true"
							class="size-5 shrink-0 text-brand-purple"
						/>Data de início
					</dt>
					<dd>
						<time datetime={event.startsAt.toISOString()}>{eventDate.format(event.startsAt)}</time>
					</dd>
				</div>
				<div>
					<dt class="mb-1 flex items-center gap-2 text-sm font-bold">
						<ClockOutline aria-hidden="true" class="size-5 shrink-0 text-brand-purple" />Horário
					</dt>
					<dd>
						{eventTime.format(event.startsAt)} a {eventTime.format(event.endsAt)}{eventDate.format(
							event.startsAt
						) !== eventDate.format(event.endsAt)
							? ' (' + eventDate.format(event.endsAt) + ')'
							: ''}
					</dd>
				</div>
				<div>
					<dt class="mb-1 flex items-center gap-2 text-sm font-bold">
						<MapPinOutline aria-hidden="true" class="size-5 shrink-0 text-brand-purple" />Local
					</dt>
					<dd class="wrap-break-word">{event.location}</dd>
				</div>
			</dl>
			{#if registration === 'open'}
				<Button
					href={resolve('/eventos/[slug]/inscricao', { slug: event.slug })}
					class="w-full sm:w-auto">Inscrever-se</Button
				>
			{:else}
				<Badge color="gray">{registrationLabels[registration]}</Badge>
			{/if}
		</div>
	</Card>
	<section aria-label="Descrição do evento">
		<Card size="xl" shadow="sm" class="gap-2 rounded-2xl border-primary-200 p-5 sm:p-6">
			<Heading tag="h2" class="text-2xl">Descrição</Heading>
			<P class="wrap-break-word whitespace-pre-wrap text-primary-900"
				>{event.description || 'Evento sem descrição.'}</P
			>
		</Card>
	</section>
</main>
