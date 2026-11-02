<script lang="ts">
	import { A, Badge, Card, Heading, P } from 'flowbite-svelte';
	import {
		ArrowRightOutline,
		CalendarMonthOutline,
		ClockOutline,
		MapPinOutline
	} from 'flowbite-svelte-icons';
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

<Card
	size="xl"
	shadow="sm"
	class="gap-5 rounded-2xl border-primary-200 p-4 transition-shadow hover:shadow-md sm:flex-row sm:items-start sm:p-5"
>
	<MDEventImage
		src={imageSrc}
		alt={'Imagem de divulgação de ' + event.title}
		class="h-32 w-full shrink-0 sm:h-28 sm:w-36"
	/>
	<div class="min-w-0 flex-1 space-y-3">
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
		<ul
			aria-label="Data, horário e local"
			class="flex flex-wrap gap-x-4 gap-y-2 text-sm text-primary-900"
		>
			<li class="flex items-center gap-2">
				<CalendarMonthOutline aria-hidden="true" class="size-4 shrink-0 text-brand-purple" />
				<time datetime={event.startsAt.toISOString()}>{eventDate.format(event.startsAt)}</time>
			</li>
			<li class="flex items-center gap-2">
				<ClockOutline aria-hidden="true" class="size-4 shrink-0 text-brand-purple" />
				<span>{eventTime.format(event.startsAt)}</span>
			</li>
			<li class="flex min-w-0 items-start gap-2">
				<MapPinOutline aria-hidden="true" class="mt-1 size-4 shrink-0 text-brand-purple" />
				<span class="wrap-break-word">{event.location}</span>
			</li>
		</ul>
		<div class="flex flex-wrap items-center gap-x-4 gap-y-2">
			<Badge color={registration === 'open' ? 'green' : 'gray'}>
				{event.status === 'draft' ? 'Rascunho' : registrationLabels[registration]}
			</Badge>
			{#if registrationHref && registration === 'open'}
				<A
					href={registrationHref}
					class="inline-flex max-w-full items-center gap-2 font-bold text-brand-purple underline-offset-4 hover:underline"
				>
					<span class="min-w-0 wrap-break-word">Inscreva-se em {event.title}</span>
					<ArrowRightOutline aria-hidden="true" class="size-4 shrink-0" />
				</A>
			{/if}
		</div>
	</div>
</Card>
