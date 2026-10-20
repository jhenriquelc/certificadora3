<script lang="ts">
	import { Navbar, NavBrand, NavUl, NavLi, NavHamburger } from 'flowbite-svelte';
	import { resolve, asset } from '$app/paths';

	let { signedIn = false }: { signedIn?: boolean } = $props();

	const linksClass = 'text-brand-purple font-bold underline-offset-4 hover:underline';
</script>

<Navbar class="border-b border-primary-200 bg-primary-100">
	<NavBrand href={resolve('/')}>
		<img
			class="h-12 w-auto max-w-[60vw] object-contain sm:h-15"
			alt="Meninas Digitais UTFPR-CP"
			src={asset('/img/logo-colorido-horizontal.png')}
		/>
	</NavBrand>
	<NavHamburger />
	<NavUl classes={{ active: linksClass, nonActive: linksClass }}>
		<NavLi href={resolve('/')}>Início</NavLi>
		<NavLi href={resolve('/arquivo') + '?anteriores=1'}>Eventos passados</NavLi>
		<NavLi href={resolve(signedIn ? '/admin' : '/admin/login')}>
			{signedIn ? 'Painel' : 'Entrar'}
		</NavLi>
	</NavUl>
</Navbar>
