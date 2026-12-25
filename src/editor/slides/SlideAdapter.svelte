
<script>
	import QuoteEditor from './templates/QuoteEditor.svelte';
	import QuotePlayer from './players/QuotePlayer.svelte';

	export let slide;
	export let viewMode = 'editor';
	export let runningTime;
	export let currentTime = 0;
	export let width = 0;
	export let height = 0;
	export let theme;

	$: component = slide?.type === 'quoteSlide'
		? (viewMode === 'editor' ? QuoteEditor : QuotePlayer)
		: null;
</script>

{#if component}
	<svelte:component
		this={component}
		{slide}
		{runningTime}
		{currentTime}
		{width}
		{height}
		{theme}
	/>
{:else}
	<div class="unsupported">
		Unsupported slide type: {slide?.type}
	</div>
{/if}

<style>
	.unsupported {
		padding:20px;
		color:#999;
		text-align:center;
	}
</style>
