<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import MDEventCard from './MDEventCard.svelte';

	const now = new Date('2026-11-25T12:00:00Z');
	const event = {
		id: '1',
		slug: 'oficina-de-programacao',
		title: 'Oficina de programação',
		description: 'Primeiros passos com programação em uma oficina prática.',
		location: 'UTFPR, Cornélio Procópio',
		startsAt: new Date('2026-12-05T16:00:00Z'),
		endsAt: new Date('2026-12-05T18:00:00Z'),
		status: 'published' as const,
		capacity: 25,
		registrationClosed: false,
		registrationCount: 0
	};

	const { Story } = defineMeta({
		title: 'Meninas Digitais/Cartão de evento',
		component: MDEventCard
	});
</script>

<Story name="Inscrições abertas" args={{ event, now, registrationHref: '#inscricao' }} />
<Story name="Vagas esgotadas" args={{ event: { ...event, registrationCount: 25 }, now }} />
