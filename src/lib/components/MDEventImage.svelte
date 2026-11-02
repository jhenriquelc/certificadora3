<script lang="ts">
	import { ImageOutline } from 'flowbite-svelte-icons';

	let {
		class: className = '',
		src,
		alt = ''
	}: { class?: string; src?: string; alt?: string } = $props();
</script>

<div
	aria-hidden={src ? undefined : true}
	class={[
		'grid place-items-center overflow-hidden rounded-xl bg-primary-100 text-brand-purple',
		className
	]}
>
	{#if src}
		<img {src} {alt} class="h-full w-full object-cover" />
	{:else}
		<ImageOutline aria-hidden="true" class="size-10 text-primary-700 sm:size-12" />
	{/if}
</div>
