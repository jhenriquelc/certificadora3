<script lang="ts">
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
		<svg
			class="h-3/5 max-h-24 w-3/5 max-w-24"
			viewBox="0 0 64 64"
			fill="none"
			stroke="currentColor"
			stroke-width="2.5"
			stroke-linejoin="round"
		>
			<rect x="7" y="7" width="50" height="50" rx="4" />
			<circle cx="25" cy="23" r="5" />
			<path d="m7 43 15-14 18 18m-8-8 11-11 14 14" />
		</svg>
	{/if}
</div>
