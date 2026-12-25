
<script>
	import Editor from './editor/Editor.svelte';

	const images = [
		{ slug: 'banner.webp', url: '/content/images/banner.webp' },
		{ slug: 'space.webp', url: '/content/images/space.webp' }
	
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
