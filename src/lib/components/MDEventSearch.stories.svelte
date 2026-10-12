<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import MDEventSearch from './MDEventSearch.svelte';

	const { Story } = defineMeta({
		title: 'Meninas Digitais/Busca de eventos',
		component: MDEventSearch
	});
</script>

<Story name="Padrão" args={{ title: 'Oficina' }} />
