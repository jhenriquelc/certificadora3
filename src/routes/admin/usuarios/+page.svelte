<script lang="ts">
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';
	import { A, Alert, Badge, Button, Card, Heading, Input, Label, P } from 'flowbite-svelte';
	import { EnvelopeOutline, SearchOutline, UserAddOutline } from 'flowbite-svelte-icons';
	import MDHeader from '$lib/components/MDHeader.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<svelte:head><title>Gerenciar usuários | Meninas Digitais UTFPR-CP</title></svelte:head>
<MDHeader signedIn />

<main class="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6 sm:py-12">
	<A href={resolve('/admin')} class="text-brand-purple underline">Voltar para o painel</A>
	<Heading tag="h1" class="text-3xl">Gerenciar usuários</Heading>
	<Card size="xl" shadow="sm" class="rounded-2xl border-primary-200 bg-primary-50 p-4 sm:p-5">
		<form method="get" class="flex flex-wrap items-end gap-3">
			<div class="min-w-0 grow basis-64">
				<Label for="user-search" class="mb-1">E-mail do usuário</Label>
				<Input id="user-search" name="email" type="search" value={data.email} maxlength={254} />
			</div>
			<Button type="submit" class="gap-2"
				><SearchOutline aria-hidden="true" class="size-4 shrink-0" /> Buscar</Button
			>
		</form>
	</Card>
	<div class="flex justify-center">
		<Button href={resolve('/admin/usuarios/adicionar')} class="gap-2"
			><UserAddOutline aria-hidden="true" class="size-4 shrink-0" /> Adicionar usuário</Button
		>
	</div>
	{#if form?.message}<Alert color="gray">{form.message}</Alert>{/if}
	<ul aria-label="Usuários cadastrados" class="space-y-3">
		{#each data.members as member (member.id)}
			<li>
				<Card
					size="xl"
					shadow="sm"
					class="gap-3 rounded-xl border-primary-200 p-4 sm:flex-row sm:items-center sm:justify-between"
				>
					<div class="min-w-0">
						<P class="flex min-w-0 items-start gap-2 text-primary-950"
							><EnvelopeOutline
								aria-hidden="true"
								class="mt-1 size-4 shrink-0 text-brand-purple"
							/><span class="min-w-0 wrap-break-word">{member.email}</span></P
						>
						<Badge color={member.deactivatedAt ? 'gray' : 'green'}
							>{member.deactivatedAt ? 'Inativo' : 'Ativo'}</Badge
						>
					</div>
					<form method="post" action="?/changeStatus" use:enhance>
						<input type="hidden" name="id" value={member.id} />
						<input
							type="hidden"
							name="operation"
							value={member.deactivatedAt ? 'reactivate' : 'deactivate'}
						/>
						<Button
							type="submit"
							color="alternative"
							aria-label={(member.deactivatedAt ? 'Reativar ' : 'Inativar ') + member.email}
						>
							{member.deactivatedAt ? 'Reativar' : 'Inativar'}
						</Button>
					</form>
				</Card>
			</li>
		{:else}
			<li>
				<P class="rounded-xl border border-primary-200 p-5 text-primary-900"
					>Nenhum usuário encontrado.</P
				>
			</li>
		{/each}
	</ul>
</main>
