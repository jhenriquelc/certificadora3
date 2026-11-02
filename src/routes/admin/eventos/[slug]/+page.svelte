<script lang="ts">
	import { resolve } from '$app/paths';
	import {
		A,
		Button,
		Card,
		Heading,
		P,
		Table,
		TableBody,
		TableBodyCell,
		TableBodyRow,
		TableHead,
		TableHeadCell
	} from 'flowbite-svelte';
	import { DownloadOutline, EditOutline, UsersOutline } from 'flowbite-svelte-icons';
	import MDHeader from '$lib/components/MDHeader.svelte';
	import MDEventCard from '$lib/components/MDEventCard.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const slug = $derived(data.event.slug);
</script>

<svelte:head><title>Inscritos em {data.event.title} | Meninas Digitais UTFPR-CP</title></svelte:head
>
<MDHeader signedIn />

<main class="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6 sm:py-12">
	<A href={resolve('/admin')} class="text-brand-purple underline">Voltar para o painel</A>
	<Heading tag="h1" class="text-3xl">Inscritos no evento</Heading>
	<MDEventCard
		event={data.event}
		now={data.now}
		imageSrc={data.event.hasImage ? resolve('/eventos/[slug]/imagem', { slug }) : undefined}
	/>
	<div class="flex flex-wrap gap-3">
		{#if data.event.status !== 'cancelled'}
			<Button href={resolve('/admin/eventos/editar/[[slug]]', { slug })} class="gap-2"
				><EditOutline aria-hidden="true" class="size-4 shrink-0" /> Editar evento</Button
			>
		{/if}
		{#if data.registrations.length}
			<Button
				href={resolve('/admin/eventos/[slug]/relatorio', { slug })}
				color="alternative"
				class="gap-2"
				download
				><DownloadOutline aria-hidden="true" class="size-4 shrink-0" /> Baixar relatório CSV</Button
			>
		{/if}
	</div>

	<section aria-label="Lista de inscritos">
		<Card size="xl" shadow="sm" class="gap-4 rounded-2xl border-primary-200 p-4 sm:p-5">
			<Heading tag="h2" class="flex items-center gap-2 text-xl"
				><UsersOutline aria-hidden="true" class="size-5 shrink-0 text-brand-purple" />Inscrições ({data
					.registrations.length})</Heading
			>
			{#if data.registrations.length}
				<Table
					class="w-full text-sm"
					classes={{ div: 'overflow-x-auto rounded-xl border border-primary-200' }}
				>
					<TableHead>
						<TableHeadCell scope="col">Nome</TableHeadCell>
						<TableHeadCell scope="col">E-mail</TableHeadCell>
						<TableHeadCell scope="col">CPF</TableHeadCell>
						<TableHeadCell scope="col">RA</TableHeadCell>
					</TableHead>
					<TableBody>
						{#each data.registrations as registration (registration.id)}
							<TableBodyRow>
								<TableBodyCell>{registration.name}</TableBodyCell>
								<TableBodyCell>{registration.email}</TableBodyCell>
								<TableBodyCell>{registration.cpf ?? '—'}</TableBodyCell>
								<TableBodyCell>{registration.ra ?? '—'}</TableBodyCell>
							</TableBodyRow>
						{/each}
					</TableBody>
				</Table>
			{:else}
				<P class="text-primary-900">Este evento ainda não tem inscrições.</P>
			{/if}
		</Card>
	</section>
</main>
