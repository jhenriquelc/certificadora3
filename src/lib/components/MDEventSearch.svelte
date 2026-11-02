<script lang="ts">
	import { Button, Card, Input, Label } from 'flowbite-svelte';
	import { SearchOutline } from 'flowbite-svelte-icons';

	let {
		title = '',
		from = '',
		to = '',
		past = false
	}: {
		title?: string;
		from?: string;
		to?: string;
		past?: boolean;
	} = $props();

	const id = $props.id();
</script>

<Card size="xl" shadow="sm" class="rounded-2xl border-primary-200 bg-primary-50 p-4 sm:p-5">
	<form method="get" class="space-y-4">
		{#if past}<input type="hidden" name="anteriores" value="1" />{/if}
		<div>
			<Label for={id + '-title'} class="mb-1">Nome do evento</Label>
			<Input id={id + '-title'} name="nome" type="search" value={title} maxlength={120} />
		</div>
		<div class="flex flex-wrap items-end gap-4">
			<div>
				<Label for={id + '-from'} class="mb-1">Data mínima</Label>
				<Input id={id + '-from'} name="inicio" type="date" value={from} />
			</div>
			<div>
				<Label for={id + '-to'} class="mb-1">Data máxima</Label>
				<Input id={id + '-to'} name="fim" type="date" value={to} />
			</div>
			<Button type="submit" class="gap-2 sm:ml-auto">
				<SearchOutline aria-hidden="true" class="size-4 shrink-0" /> Buscar
			</Button>
		</div>
	</form>
</Card>
