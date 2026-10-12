<script lang="ts">
	import { Button, Input, Label } from 'flowbite-svelte';

	let {
		title = '',
		from = '',
		to = '',
		maxDate,
		minDate
	}: {
		title?: string;
		from?: string;
		to?: string;
		maxDate?: string;
		minDate?: string;
	} = $props();

	const id = $props.id();
</script>

<form method="get" class="space-y-4 rounded-xl border border-primary-200 bg-primary-50 p-4">
	<div>
		<Label for={id + '-title'} class="mb-1">Nome do evento</Label>
		<Input id={id + '-title'} name="nome" type="search" value={title} maxlength={120} />
	</div>
	<div class="flex flex-wrap items-end gap-4">
		<div>
			<Label for={id + '-from'} class="mb-1">Data mínima</Label>
			<Input id={id + '-from'} name="inicio" type="date" value={from} min={minDate} max={maxDate} />
		</div>
		<div>
			<Label for={id + '-to'} class="mb-1">Data máxima</Label>
			<Input id={id + '-to'} name="fim" type="date" value={to} min={minDate} max={maxDate} />
		</div>
		<Button type="submit" class="sm:ml-auto">Buscar</Button>
	</div>
</form>
