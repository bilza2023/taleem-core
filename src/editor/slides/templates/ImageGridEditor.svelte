
<script>
  import { createEventDispatcher } from 'svelte';
  import ImagePicker from '../../components/ImagePicker.svelte';
  import { ContentTypes } from '../../../../core/index.js';

  const dispatch = createEventDispatcher();
  export let slide = {};
  export let runningTime = 0;

  $: data = Array.isArray(slide?.data) ? slide.data : [];

  function emitUpdate(patch) {
    dispatch('update', { ...slide, ...patch });
  }

  function addItem() {
    emitUpdate({
      data: [...data, {
        name: ContentTypes.ITEM,
        content: { image: '', caption: '' },
        showAt: runningTime ?? 0
      }]
    });
  }

  function deleteItem(index) {
    if (data.length <= 1) return;
    emitUpdate({ data: data.filter((_, i) => i !== index) });
  }

  function updateItem(index, patch) {
    emitUpdate({
      data: data.map((item, i) => i === index
        ? { ...item, ...patch, content: { ...(item.content ?? {}), ...(patch.content ?? {}) } }
        : item
      )
    });
  }

  function updateCaption(index, value) {
    updateItem(index, { content: { caption: value } });
  }

  function updateShowAt(index, value) {
    updateItem(index, { showAt: Number(value) || 0 });
  }

  function setShowAt(index) {
    updateShowAt(index, runningTime);
  }

  function useImage(index, slug) {
    updateItem(index, { content: { image: slug } });
  }

  function updateColumns(event) {
    emitUpdate({ columns: Math.min(8, Math.max(1, Number(event.currentTarget.value) || 1)) });
  }
</script>

<div class="image-grid-editor">
  <div class="settings">
    <label>
      Columns
      <input type="number" min="1" max="8" step="1" value={slide?.columns ?? 3} on:input={updateColumns}/>
    </label>
    <span>{data.length} images</span>
  </div>

  {#each data as item, i (i)}
    <div class="item">
      <div class="item-header">
        <strong>Image {i + 1}</strong>
        <div class="timing">
          <span>Show</span>
          <input type="number" min="0" step="0.1" value={item.showAt ?? 0} on:input={e => updateShowAt(i, e.currentTarget.value)}/>
          <button type="button" title="Use Current Time" on:click={() => setShowAt(i)}>⏱</button>
          <button type="button" title="Delete image" disabled={data.length <= 1} on:click={() => deleteItem(i)}>✖</button>
        </div>
      </div>

      <ImagePicker value={item.content?.image ?? ''} onUse={slug => useImage(i, slug)}/>

      <label class="caption">
        Caption
        <input value={item.content?.caption ?? ''} on:input={e => updateCaption(i, e.currentTarget.value)}/>
      </label>
    </div>
  {/each}

  <button type="button" class="add-button" on:click={addItem}>+ Add Image</button>
</div>

<style>
  .image-grid-editor{display:flex;flex-direction:column;gap:12px}
  .settings,.item-header{display:flex;align-items:center;justify-content:space-between;gap:10px}
  .settings{color:var(--theme-text);font-size:13px}
  .settings label,.caption{display:flex;align-items:center;gap:8px}
  .settings input{width:60px;padding:5px;background:var(--theme-panel);border:1px solid var(--theme-border);border-radius:3px;color:var(--theme-text)}
  .settings span{opacity:.65}
  .item{padding:10px;border:1px solid var(--theme-border);border-radius:4px}
  .item-header{margin-bottom:10px;color:var(--theme-text)}
  .timing{display:flex;align-items:center;gap:5px;font-size:12px}
  .timing input{width:65px;padding:4px;background:var(--theme-panel);border:1px solid var(--theme-border);border-radius:3px;color:var(--theme-text)}
  .caption{margin-top:10px;color:var(--theme-text);font-size:13px}
  .caption input{flex:1;min-width:0;padding:6px;background:var(--theme-panel);border:1px solid var(--theme-border);border-radius:3px;color:var(--theme-text)}
  button{padding:5px 8px;cursor:pointer;background:var(--theme-panel);border:1px solid var(--theme-border);border-radius:3px;color:var(--theme-text)}
  button:disabled{opacity:.4;cursor:not-allowed}
  .add-button{align-self:flex-start}
</style>
