

<script>
	import { onMount } from 'svelte';

	export let imagesList = async () => [];
	export let value = '';
	export let onUse = () => {};

	let files = [];
	let selected = value;
	let sortMode = 'recent';
	let loading = false;
	let loadError = '';

	onMount(load);

	async function load() {
		loading = true;
		loadError = '';

		try {
			const result = await imagesList();
			files = Array.isArray(result) ? result : [];

			if (!selected && files.length) {
				selected = files[0].slug;
				onUse(selected);
			}
		} catch (err) {
			console.error('ImagePicker:', err);
			loadError = err.message || 'Unable to load images';
		} finally {
			loading = false;
		}
	}

	$: if (value !== selected) selected = value;

	$: sortedFiles = [...files].sort((a, b) => {
		if (sortMode === 'alphabetical') {
			return a.slug.localeCompare(b.slug);
		}
		return 0;
	});

	$: selectedFile = files.find(file => file.slug === selected);

	function handleChange() {
		onUse(selected);
	}

	function toggleSort() {
		sortMode = sortMode === 'recent' ? 'alphabetical' : 'recent';
	}
</script>

<div class="image-picker">
	{#if selectedFile?.url}
		<img class="preview" src={selectedFile.url} alt={selectedFile.slug}/>
	{:else}
		<div class="preview empty">No image</div>
	{/if}

	<label>
		<span>Library</span>
		<select bind:value={selected} on:change={handleChange} disabled={loading}>
			<option value="">None</option>
			{#each sortedFiles as file}
				<option value={file.slug}>{file.slug}</option>
			{/each}
		</select>
	</label>

	<button
		type="button"
		class="sort-toggle"
		on:click={toggleSort}
		title={sortMode === 'recent' ? 'Sort A–Z' : 'Sort by recent'}
	>
		{sortMode === 'recent' ? '🕓' : '🔤'}
	</button>

	{#if loading}
		<span class="status">Loading...</span>
	{/if}

	{#if loadError}
		<span class="error">{loadError}</span>
	{/if}
</div>

<style>
	.image-picker { display:flex; align-items:center; gap:7px; flex-wrap:wrap; }
	.preview { width:72px; height:72px; object-fit:cover; border:1px solid #35445b; border-radius:5px; background:#172033; }
	.empty { display:flex; align-items:center; justify-content:center; color:#94a3b8; font-size:11px; }
	label { display:flex; align-items:center; gap:7px; white-space:nowrap; }
	label > span { color:#94a3b8; font-size:12px; }
	select { height:30px; width:190px; padding:4px 8px; box-sizing:border-box; border:1px solid #35445b; border-radius:5px; background:#172033; color:#e2e8f0; font-size:12px; }
	button { height:30px; width:34px; display:flex; align-items:center; justify-content:center; border:1px solid #35445b; border-radius:5px; background:#172033; color:#e2e8f0; cursor:pointer; }
	.status,.error { font-size:12px; color:#94a3b8; }
	.error { color:#ef7777; }
</style>
