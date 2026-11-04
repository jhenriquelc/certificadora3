<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { Button, Input, Label } from 'flowbite-svelte';
	import { UserAddOutline } from 'flowbite-svelte-icons';
	import MDFormCard from './MDFormCard.svelte';

	const { Story } = defineMeta({
		title: 'Meninas Digitais/Cartão de formulário'
	});
</script>

<Story name="Cadastro de usuário">
	<div class="mx-auto max-w-lg">
		<MDFormCard title="Adicionar usuário" description="Defina o e-mail e a senha inicial da conta.">
			{#snippet icon()}<UserAddOutline class="size-6" />{/snippet}
			<div class="space-y-4">
				<div>
					<Label for="story-email" class="mb-1">E-mail do usuário</Label>
					<Input id="story-email" type="email" />
				</div>
				<Button type="button">Criar usuário</Button>
			</div>
		</MDFormCard>
	</div>
</Story>
