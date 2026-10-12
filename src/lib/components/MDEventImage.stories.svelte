<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import MDEventImage from './MDEventImage.svelte';

	const { Story } = defineMeta({
		title: 'Meninas Digitais/Ilustração de evento',
		component: MDEventImage
	});
</script>

<Story name="Padrão" args={{ class: 'h-32 w-32' }} />
