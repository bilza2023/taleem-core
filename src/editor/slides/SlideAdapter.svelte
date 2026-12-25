
<script>
	import { createEventDispatcher } from 'svelte';
	import QuoteEditor from './templates/QuoteEditor.svelte';
	import QuotePlayer from './players/QuotePlayer.svelte';

	const dispatch = createEventDispatcher();

	export let slide;
	export let viewMode = 'editor';
	export let runningTime;
	export let currentTime = 0;
	export let width = 0;
	export let height = 0;
	export let theme;
	export let background = {};
	export let backgroundImageUrl = '';

	$: component = slide?.type === 'quoteSlide'
		? (viewMode === 'editor' ? QuoteEditor : QuotePlayer)
		: null;

	function handleUpdate(event) {
		dispatch('update', event.detail);
	}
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
		{background}
		{backgroundImageUrl}
		on:update={handleUpdate}
	/>
{:else}
	<div class="unsupported">
		Unsupported slide type: {slide?.type}
	</div>
{/if}

<style>
	.unsupported { padding:20px; color:#999; text-align:center; }
</style>
