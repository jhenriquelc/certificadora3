<script lang="ts">
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';
	import {
		A,
		Alert,
		Button,
		Checkbox,
		Fileupload,
		Input,
		Label,
		P,
		Textarea
	} from 'flowbite-svelte';
	import { CalendarEditOutline } from 'flowbite-svelte-icons';
	import MDFormCard from '$lib/components/MDFormCard.svelte';
	import MDHeader from '$lib/components/MDHeader.svelte';
	import MDEventImage from '$lib/components/MDEventImage.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
	const values = $derived(form?.values ?? data.values);
	const title = $derived(data.event ? 'Editar evento' : 'Adicionar evento');
	const back = $derived(
		data.event ? resolve('/admin/eventos/[slug]', { slug: data.event.slug }) : resolve('/admin')
	);
</script>

<svelte:head><title>{title} | Meninas Digitais UTFPR-CP</title></svelte:head>
<MDHeader signedIn />

<main class="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6 sm:py-12">
	<A href={back} class="text-brand-purple underline">Voltar</A>
	<MDFormCard {title}>
		{#snippet icon()}<CalendarEditOutline class="size-6" />{/snippet}
		{#if form?.message}<Alert color="red" class="mb-5">{form.message}</Alert>{/if}
		<form method="post" action="?/save" enctype="multipart/form-data" use:enhance class="space-y-5">
			<div>
				<Label for="event-title" class="mb-1">Nome do evento</Label>
				<Input id="event-title" name="title" value={values?.title ?? ''} required maxlength={120} />
			</div>
			<div>
				<Label for="event-description" class="mb-1">Descrição</Label>
				<Textarea
					id="event-description"
					name="description"
					value={values?.description ?? ''}
					rows={4}
					maxlength={5000}
				/>
			</div>
			<div
				class="grid gap-4 rounded-xl border border-primary-200 bg-primary-50 p-4 sm:grid-cols-[1fr_auto]"
			>
				<div class="min-w-0 space-y-2">
					<Label for="event-image">Imagem do evento (opcional)</Label>
					<Fileupload
						id="event-image"
						name="image"
						accept="image/png,image/jpeg"
						aria-describedby="event-image-help"
					/>
					<P id="event-image-help" class="text-sm text-primary-900">PNG ou JPEG de até 400 KB.</P>
					{#if data.event?.hasImage}
						<Checkbox name="removeImage">Remover imagem atual</Checkbox>
					{/if}
				</div>
				<MDEventImage
					src={data.event?.hasImage
						? resolve('/eventos/[slug]/imagem', { slug: data.event.slug })
						: undefined}
					alt="Imagem atual do evento"
					class="h-24 w-24"
				/>
			</div>
			<fieldset class="grid gap-4 rounded-xl border border-primary-200 p-4 sm:grid-cols-2">
				<legend class="px-2 font-bold text-primary-950">Data e horário</legend>
				<div>
					<Label for="event-start-date" class="mb-1">Data de início</Label>
					<Input
						id="event-start-date"
						name="startDate"
						type="date"
						value={values?.startDate ?? ''}
						required
					/>
				</div>
				<div>
					<Label for="event-start-time" class="mb-1">Horário de início</Label>
					<Input
						id="event-start-time"
						name="startTime"
						type="time"
						value={values?.startTime ?? ''}
						required
					/>
				</div>
				<div>
					<Label for="event-end-date" class="mb-1">Data de término</Label>
					<Input
						id="event-end-date"
						name="endDate"
						type="date"
						value={values?.endDate ?? ''}
						required
					/>
				</div>
				<div>
					<Label for="event-end-time" class="mb-1">Horário de término</Label>
					<Input
						id="event-end-time"
						name="endTime"
						type="time"
						value={values?.endTime ?? ''}
						required
					/>
				</div>
			</fieldset>
			<div>
				<Label for="event-location" class="mb-1">Local do evento</Label>
				<Input
					id="event-location"
					name="location"
					value={values?.location ?? ''}
					required
					maxlength={200}
				/>
			</div>
			<div>
				<Label for="event-capacity" class="mb-1">Limite de vagas (opcional)</Label>
				<Input
					id="event-capacity"
					name="capacity"
					type="number"
					min={0}
					max={2147483647}
					value={values?.capacity ?? ''}
				/>
			</div>
			<div
				class="flex flex-wrap items-center justify-between gap-4 border-t border-primary-100 pt-5"
			>
				<Checkbox name="registrationOpen" checked={values?.registrationOpen ?? true}
					>Inscrições abertas</Checkbox
				>
				<div class="flex flex-wrap gap-3">
					<Button href={back} color="alternative">Cancelar</Button>
					<Button type="submit">Salvar evento</Button>
				</div>
			</div>
		</form>
		{#if data.event && data.event.status !== 'cancelled'}
			<details class="mt-5 space-y-3 border-t border-primary-200 pt-4">
				<summary class="cursor-pointer font-bold text-brand-purple">Cancelar evento</summary>
				<P class="text-sm text-primary-900"
					>O evento sai da lista pública e os dados dos inscritos continuam no painel.</P
				>
				<form method="post" action="?/cancel" use:enhance>
					<Button type="submit" color="red">Confirmar cancelamento do evento</Button>
				</form>
			</details>
		{/if}
	</MDFormCard>
</main>
