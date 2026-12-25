
<script>
	import { getBaseFont } from '../utils/layout.js';
	import { ContentTypes } from '../../../../core/contentTypes.js';

	export let slide;
	export let width = 0;
	export let height = 0;
	export let currentTime = 0;
	export let theme;

	const DELAY = 2;

	$: quote = slide.data.find(x => x.name === ContentTypes.QUOTE);
	$: author = slide.data.find(x => x.name === ContentTypes.AUTHOR);

	$: baseFont = getBaseFont(width, height);

	$: showQuote = currentTime >= 0;
	$: showAuthor = currentTime >= DELAY;
</script>

<section
	class="slide"
	style={`
		--base-font:${baseFont}px;
		--text:${theme.text};
		--panel:${theme.panel};
		--border:${theme.border};
		--accent:${theme.accent};
	`}
>
	<div class="panel">
		{#if quote}
			<blockquote class:visible={showQuote}>
				“{quote.content}”
			</blockquote>
		{/if}

		{#if author}
			<div class="author" class:visible={showAuthor}>
				{author.content}
			</div>
		{/if}
	</div>
</section>

<style>
	.slide {
		width:100%;
		height:100%;
		display:flex;
		justify-content:center;
		align-items:center;
		padding:var(--base-font);
		box-sizing:border-box;
		color:var(--text);
	}

	.panel {
		width:min(90%,1000px);
		display:flex;
		flex-direction:column;
		gap:var(--base-font);
		padding:calc(var(--base-font)*1.5);
		background:var(--panel);
		border:2px solid var(--border);
		border-radius:calc(var(--base-font)*.45);
		box-sizing:border-box;
	}

	blockquote {
		margin:0;
		text-align:center;
		font-size:calc(var(--base-font)*1.8);
		line-height:1.4;
		font-style:italic;
		opacity:.15;
		transition:opacity .25s ease;
	}

	blockquote.visible {
		opacity:1;
	}

	.author {
		text-align:right;
		font-size:var(--base-font);
		opacity:.15;
		transition:opacity .25s ease;
	}

	.author.visible {
		opacity:1;
		color:var(--accent);
	}

	@media(max-width:700px) {
		blockquote { font-size:calc(var(--base-font)*3.5); }
		.author { font-size:calc(var(--base-font)*2.5); }
	}
</style>
