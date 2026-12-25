
<script>
	export let deck = { slides: [] };
	export let currentSlideIndex = -1;

	function selectSlide(index) {
		currentSlideIndex = index;
	}

	function getSlideName(slide) {
		return slide.name || slide.title || slide.type || 'Untitled Slide';
	}
</script>

<div class="sidebar">
	<div class="header">
		<span>Slides</span>
		<span class="count">{deck.slides?.length ?? 0}</span>
	</div>

	<div class="slide-list">
		{#each deck.slides ?? [] as slide, i}
			<button
				class:active={currentSlideIndex === i}
				on:click={() => selectSlide(i)}
			>
				<span class="number">#{i + 1}</span>
				<span class="name">{getSlideName(slide)}</span>
			</button>
		{/each}

		{#if !deck.slides?.length}
			<div class="empty">No slides yet</div>
		{/if}
	</div>
</div>

<style>
	.sidebar {
		width:100%;
		height:100%;
		display:flex;
		flex-direction:column;
		background:#171717;
		color:#e5e5e5;
		box-sizing:border-box;
	}

	.header {
		display:flex;
		justify-content:space-between;
		align-items:center;
		padding:14px;
		font-size:14px;
		font-weight:600;
		border-bottom:1px solid #333;
	}

	.count {
		color:#999;
		font-size:12px;
	}

	.slide-list {
		display:flex;
		flex-direction:column;
		gap:6px;
		padding:10px;
		overflow-y:auto;
	}

	button {
		display:flex;
		align-items:center;
		gap:10px;
		width:100%;
		padding:11px;
		text-align:left;
		background:#202938;
		color:#ccc;
		border:1px solid #35445b;
		border-radius:6px;
		cursor:pointer;
	}

	button:hover {
		background:#2b3952;
	}

	button.active {
		background:#263b56;
		border-color:#60a5fa;
		color:white;
	}

	.number {
		color:#60a5fa;
		font-size:12px;
		min-width:24px;
	}

	.name {
		font-size:13px;
		overflow:hidden;
		text-overflow:ellipsis;
		white-space:nowrap;
	}

	.empty {
		padding:20px 10px;
		text-align:center;
		color:#777;
		font-size:12px;
	}
</style>
