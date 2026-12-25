<script>
	import BackgroundPanels from './BackgroundPanels.svelte';
	export let deck;
	export let imagesList;
</script>

<div class="right-bar">
	<BackgroundPanels bind:deck {imagesList} />
</div>

<style>
	.right-bar { width:100%; height:100%; min-height:0; overflow-y:auto; background:#111827; }
</style>
