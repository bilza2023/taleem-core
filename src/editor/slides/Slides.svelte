
<script>
	export let deck = { slides: [] };
	export let currentSlideIndex = -1;
</script>

<div class="slides">
	{#each deck.slides ?? [] as slide, i}
		<button
			class:active={currentSlideIndex === i}
			on:click={() => currentSlideIndex = i}
		>
			<span>#{i + 1}</span>
			<span>{slide.type}</span>
		</button>
	{/each}
</div>

<style>
	.slides {
		display: flex;
		flex-direction: column;
		gap: 8px;
		padding: 12px;
	}

	button {
		display: flex;
		align-items: center;
		gap: 16px;
		width: 100%;
		padding: 14px;
		text-align: left;
		background: #202938;
		color: #e5e5e5;
		border: 1px solid #35445b;
		border-radius: 7px;
		cursor: pointer;
	}

	button:hover { background: #2b3952; }
	button.active { border: 1px solid #60a5fa; background: #263b56; }
</style>

