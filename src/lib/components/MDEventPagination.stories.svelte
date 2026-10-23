<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import MDEventPagination from './MDEventPagination.svelte';

	const { Story } = defineMeta({
		title: 'Meninas Digitais/Paginação de eventos',
		component: MDEventPagination
	});
</script>

<Story name="Página intermediária" args={{ page: 2, previous: '?pagina=1', next: '?pagina=3' }} />
