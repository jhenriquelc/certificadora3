<script lang="ts">
	import { A, Badge, Card, Heading, P } from 'flowbite-svelte';
	import {
		eventDate,
		eventTime,
		getRegistrationState,
		registrationLabels,
		type EventSummary
	} from '$lib/events';
	import MDEventImage from './MDEventImage.svelte';

	let {
		event,
		now,
		href,
		imageSrc,
		registrationHref
	}: {
		event: EventSummary;
		now: Date;
		href?: string;
		imageSrc?: string;
		registrationHref?: string;
	} = $props();

	const registration = $derived(getRegistrationState(event, now));
</script>

<Card class="max-w-none gap-4 border-primary-200 shadow-none sm:flex-row sm:items-start">
	<MDEventImage
		src={imageSrc}
		alt={'Imagem de divulgação de ' + event.title}
		class="h-24 w-24 shrink-0 sm:h-28 sm:w-28"
	/>
	<div class="min-w-0 flex-1 space-y-2">
		<Heading tag="h2" class="text-xl wrap-break-word text-primary-950">
			{#if href}
				<A {href} class="text-brand-purple underline-offset-4 hover:underline">{event.title}</A>
			{:else}
				{event.title}
			{/if}
		</Heading>
		{#if event.description}
			<P class="line-clamp-3 text-sm wrap-break-word text-primary-900">{event.description}</P>
		{/if}
		<div class="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-primary-900">
			<time datetime={event.startsAt.toISOString()}
				>{eventDate.format(event.startsAt)}, {eventTime.format(event.startsAt)}</time
			>
			<span>{event.location}</span>
			<Badge color={registration === 'open' ? 'green' : 'gray'}>
				{event.status === 'draft' ? 'Rascunho' : registrationLabels[registration]}
			</Badge>
		</div>
		{#if registrationHref && registration === 'open'}
			<A href={registrationHref} class="font-bold text-brand-purple underline">
				Inscreva-se em {event.title}
			</A>
		{/if}
	</div>
</Card>
