
<script>
  import { createEventDispatcher } from 'svelte';
  import ImagePicker from '../../components/ImagePicker.svelte';
  import { ContentTypes } from '../../../../core/index.js';

  const dispatch = createEventDispatcher();
  export let slide = {};
  export let runningTime = 0;

  const C = ContentTypes;
  const layouts = ['image-left', 'image-right'];

  $: data = Array.isArray(slide?.data)
    ? slide.data.filter(item => item?.name !== C.TITLE)
    : [];
  $: bulletCount = data.filter(item => item?.name === C.BULLET).length;

  function emitUpdate(patch) {
    if (!slide) return;
    dispatch('update', {
      ...slide,
      ...patch,
      data: patch.data ?? data
    });
  }

  function updateItem(index, patch) {
    emitUpdate({
      data: data.map((item, i) =>
        i === index ? { ...item, ...patch } : item
      )
    });
  }

  function addBullet() {
    emitUpdate({
      data: [...data, {
        name: C.BULLET,
        content: '',
        showAt: slide?.start ?? runningTime ?? 0
      }]
    });
  }

  function removeBullet(index) {
    if (bulletCount <= 1) return;
    emitUpdate({ data: data.filter((_, i) => i !== index) });
  }

  function useImage(index, slug) {
    updateItem(index, { content: slug });
  }

  function setShowAt(index) {
    updateItem(index, { showAt: runningTime ?? 0 });
  }
</script>

<div class="editor">
  <div class="toolbar">
    <label>Layout</label>
    <select value={slide?.layout ?? 'image-left'}
      on:change={e => emitUpdate({ layout: e.currentTarget.value })}>
      {#each layouts as layout}
        <option value={layout}>{layout}</option>
      {/each}
    </select>
  </div>

  {#each data as item, i (i)}
    {#if item.name === C.IMAGE}
      <section class="item">
        <header>
          <strong>Image</strong>
          <div class="timing">
            <span>Show</span>
            <input class="time" type="number" min="0" step="0.1"
              value={item.showAt ?? slide?.start ?? 0}
              on:input={e => updateItem(i, { showAt: Number(e.currentTarget.value) || 0 })}/>
            <button type="button" class="clock" title="Use Current Time"
              on:click={() => setShowAt(i)}>⏱</button>
          </div>
        </header>
        <ImagePicker value={item.content ?? ''} onUse={slug => useImage(i, slug)}/>
      </section>

    {:else if item.name === C.BULLET}
      <section class="item">
        <header>
          <strong>Bullet</strong>
          <div class="timing">
            <span>Show</span>
            <input class="time" type="number" min="0" step="0.1"
              value={item.showAt ?? slide?.start ?? 0}
              on:input={e => updateItem(i, { showAt: Number(e.currentTarget.value) || 0 })}/>
            <button type="button" class="clock" title="Use Current Time"
              on:click={() => setShowAt(i)}>⏱</button>
            <button type="button" class="remove" disabled={bulletCount <= 1}
              on:click={() => removeBullet(i)}>Remove</button>
          </div>
        </header>

        <label>Bullet {data.slice(0, i + 1).filter(x => x.name === C.BULLET).length}</label>
        <textarea rows="2" value={item.content ?? ''}
          on:input={e => updateItem(i, { content: e.currentTarget.value })}></textarea>
      </section>
    {/if}
  {/each}

  <div class="actions">
    <button type="button" on:click={addBullet}>+ Bullet</button>
  </div>
</div>

<style>
  .editor{display:grid;gap:10px}
  .toolbar{display:grid;gap:5px}
  .item{padding:10px 12px;border:1px solid var(--theme-border);border-radius:6px;display:grid;gap:7px}
  header{display:flex;justify-content:space-between;align-items:center;gap:10px}
  header strong{font-size:14px}
  label,.timing{font-size:12px;color:var(--theme-text)}
  .timing{display:flex;align-items:center;gap:5px}
  input,textarea,select{box-sizing:border-box;background:#0d192e;color:#e2e8f0;border:1px solid #2b4264;border-radius:4px;padding:7px}
  textarea,select{width:100%}
  textarea{resize:vertical}
  .time{width:76px;min-width:76px;text-align:right;padding:3px 5px}
  button{padding:4px 8px;cursor:pointer}
  .clock{background:#0d192e;color:#e2e8f0;border:1px solid #2b4264;border-radius:3px}
  .remove{margin-left:5px}
  .remove:disabled{opacity:.35;cursor:not-allowed}
  .actions{display:flex;gap:8px}
  @media(max-width:600px){header{align-items:flex-start;flex-direction:column}.timing{width:100%}}
</style>
