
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
</script>

<Editor {imagesList}/>

<style>
	:global(*) { box-sizing:border-box; }
	:global(html,body) { margin:0; min-height:100%; background:#171717; color:#e5e5e5; font-family:Arial,sans-serif; }
	:global(body) { min-height:100vh; }
</style>
