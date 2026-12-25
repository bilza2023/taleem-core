
<script>
	import Editor from './editor/Editor.svelte';

	const ASSET_BASE = '/content/images/';

	const images = [
		{ slug: 'banner.webp', url: `${ASSET_BASE}banner.webp` },
		{ slug: 'space.webp', url: `${ASSET_BASE}space.webp` }
	];

	async function imagesList() {
		return images;
	}

	const deck = {
		version: 'deck-v3',
		name: 'Editor Development Deck',
		theme: 'blue',
		audio: null,
		background: {
			backgroundColor: '#010214',
			backgroundImage: 'banner.webp',
			backgroundImageOpacity: 0.4
		},
		slides: [
			{
				start: 0, end: 8, type: 'quoteSlide',
				data: [
					{ name: 'quote', content: 'Knowledge opens doors, curiosity finds new paths, and courage takes us where we never imagined.', showAt: 0 },
					{ name: 'author', content: 'Bilal Tariq', showAt: 2 }
				]
			},
			{
				start: 8, end: 16, type: 'quoteSlide',
				data: [
					{ name: 'quote', content: 'The best way forward is to keep learning.', showAt: 8 },
					{ name: 'author', content: 'Bilal Tariq', showAt: 10 }
				]
			},
			{
				start: 16, end: 24, type: 'quoteSlide',
				data: [
					{ name: 'quote', content: 'Curiosity turns ordinary questions into extraordinary discoveries.', showAt: 16 },
					{ name: 'author', content: 'Bilal Tariq', showAt: 18 }
				]
			},
			{
				start: 24, end: 32, type: 'quoteSlide',
				data: [
					{ name: 'quote', content: 'Small ideas, shaped by effort, can become things that change the world.', showAt: 24 },
					{ name: 'author', content: 'Bilal Tariq', showAt: 26 }
				]
			},
			{
				start: 32, end: 40, type: 'quoteSlide',
				data: [
					{ name: 'quote', content: 'The future belongs to those who keep questioning, adapting, experimenting, and learning.', showAt: 32 },
					{ name: 'author', content: 'Bilal Tariq', showAt: 34 }
				]
			}
		]
	};
</script>

<Editor {deck} {imagesList}/>

<style>
	:global(*) { box-sizing:border-box; }
	:global(html,body) { margin:0; min-height:100%; background:#171717; color:#e5e5e5; font-family:Arial,sans-serif; }
	:global(body) { min-height:100vh; }
</style>
