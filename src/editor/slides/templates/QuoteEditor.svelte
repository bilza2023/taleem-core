
<script>
	import { createEventDispatcher } from 'svelte';
	import EditableField from '../components/EditableField.svelte';
	import { ContentTypes } from '../../../../core/contentTypes.js';

	const dispatch = createEventDispatcher();

	export let slide;
	export let runningTime;

	$: quoteItem = slide.data.find(item => item.name === ContentTypes.QUOTE);
	$: authorItem = slide.data.find(item => item.name === ContentTypes.AUTHOR);

	function handleUpdate(event) {
		dispatch('update', event.detail);
	}
</script>

<div class="quote-editor">
	<div class="field-group">
		{#if quoteItem}
			<EditableField label="Quote" object={quoteItem} property="content" multiline={true} {runningTime} on:update={handleUpdate}/>
		{/if}
	</div>

	<div class="field-group">
		{#if authorItem}
			<EditableField label="Author" object={authorItem} property="content" multiline={false} {runningTime} on:update={handleUpdate}/>
		{/if}
	</div>
</div>

<style>
	.quote-editor { width:100%; max-width:900px; margin:0 auto; padding:28px; display:flex; flex-direction:column; gap:24px; box-sizing:border-box; background:#202938; border:1px solid #35445b; border-radius:10px; }
	.field-group { width:100%; min-width:0; }
	.field-group :global(label) { display:block; margin-bottom:9px; color:#cbd5e1; font-size:14px; font-weight:600; }
</style>
