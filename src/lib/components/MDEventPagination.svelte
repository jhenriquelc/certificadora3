<script lang="ts">
	import { Button } from 'flowbite-svelte';

	let { page, previous, next }: { page: number; previous?: string; next?: string } = $props();
</script>

{#if previous || next}
	<nav aria-label="Paginação dos eventos" class="flex flex-wrap items-center justify-between gap-3">
		{#if previous}
			<Button href={previous} color="alternative" size="sm">Página anterior</Button>
		{/if}
		<span class="text-sm text-primary-900">Página {page}</span>
		{#if next}
			<Button href={next} color="alternative" size="sm">Próxima página</Button>
		{/if}
	</nav>
{/if}
