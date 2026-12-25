
<script>
  import { createEventDispatcher } from 'svelte';
  import ImagePicker from '../../components/ImagePicker.svelte';
  import EqJsonPaste from '../../components/EqJsonPaste.svelte';
  import { ContentTypes } from '../../../../core/index.js';

  const dispatch = createEventDispatcher();
  export let slide = {};

  const lineTypes = ['heading', 'text', 'math'];
  const sidePanelTypes = [ContentTypes.TEXT, ContentTypes.MATH, ContentTypes.IMAGE];

  let spOpen = new Set();

  $: data = Array.isArray(slide?.data) ? slide.data : [];

  function emitUpdate(updatedData) {
    dispatch('update', { ...slide, data: updatedData });
  }

  function addLine(name, index = data.length) {
    const lines = [...data];
    lines.splice(index, 0, {
      name, content: '', showAt: slide?.start ?? 0, spItems: []
    });
    emitUpdate(lines);
  }

  function updateLine(index, patch) {
    emitUpdate(data.map((line, i) => i === index ? { ...line, ...patch } : line));
  }

  function moveLine(index, direction) {
    const target = index + direction;
    if (target < 0 || target >= data.length) return;
    const lines = [...data];
    [lines[index], lines[target]] = [lines[target], lines[index]];
    emitUpdate(lines);
  }

  function deleteLine(index) {
    if (data.length <= 1) return;
    emitUpdate(data.filter((_, i) => i !== index));
    const next = new Set([...spOpen].filter(i => i !== index).map(i => i > index ? i - 1 : i));
    spOpen = next;
  }

  function toggleSp(index) {
    const next = new Set(spOpen);
    next.has(index) ? next.delete(index) : next.add(index);
    spOpen = next;
  }

  function updateSpItem(lineIndex, itemIndex, patch) {
    updateLine(lineIndex, {
      spItems: (data[lineIndex]?.spItems ?? []).map((item, i) =>
        i === itemIndex ? { ...item, ...patch } : item
      )
    });
  }

  function addSpItem(lineIndex, name) {
    const items = data[lineIndex]?.spItems ?? [];
    updateLine(lineIndex, { spItems: [...items, { name, content: '' }] });
  }

  function deleteSpItem(lineIndex, itemIndex) {
    const items = data[lineIndex]?.spItems ?? [];
    updateLine(lineIndex, { spItems: items.filter((_, i) => i !== itemIndex) });
  }

  function pasteUpdate(event) {
    if (event.detail) dispatch('update', event.detail);
  }
</script>

<div class="eq-editor">
  <EqJsonPaste {slide} on:update={pasteUpdate}/>

  {#each data as line, i (i)}
    <section class="eq-line">
      <div class="line-header">
        <div class="line-title">
          <span class="line-number">{String(i + 1).padStart(2, '0')}</span>
          <select value={line.name} on:change={e => updateLine(i, { name: e.currentTarget.value })}>
            {#each lineTypes as type}
              <option value={type}>{type}</option>
            {/each}
          </select>
        </div>

        <div class="line-actions">
          <button title="Move up" disabled={i === 0} on:click={() => moveLine(i, -1)}>↑</button>
          <button title="Move down" disabled={i === data.length - 1} on:click={() => moveLine(i, 1)}>↓</button>
          <button on:click={() => addLine(line.name, i)}>+ Before</button>
          <button on:click={() => addLine(line.name, i + 1)}>+ After</button>
          <button class="remove" title="Delete line" disabled={data.length <= 1} on:click={() => deleteLine(i)}>✕</button>
        </div>
      </div>

      <textarea rows="2" value={line.content ?? ''} placeholder="Enter equation or line content..."
        on:input={e => updateLine(i, { content: e.currentTarget.value })}></textarea>

      <div class="line-footer">
        <button class="side-label" on:click={() => toggleSp(i)}>
          {spOpen.has(i) ? '▾' : '▸'} Side Panel ({line.spItems?.length ?? 0})
        </button>
        <label class="show-at">
          Show at
          <input type="number" min="0" step="0.1" value={line.showAt ?? 0}
            on:input={e => updateLine(i, { showAt: Number(e.currentTarget.value) || 0 })}/>
        </label>
      </div>

      {#if spOpen.has(i)}
        <div class="side-panel">
          {#each line.spItems ?? [] as item, j (j)}
            <div class="side-item">
              <select value={item.name} on:change={e => updateSpItem(i, j, { name: e.currentTarget.value })}>
                {#each sidePanelTypes as type}
                  <option value={type}>{type}</option>
                {/each}
              </select>

              {#if item.name === ContentTypes.IMAGE}
                <div class="side-image">
                  <ImagePicker value={item.content ?? ''} onUse={slug => updateSpItem(i, j, { content: slug })}/>
                </div>
              {:else}
                <input class="side-content" value={item.content ?? ''}
                  placeholder="Enter content..."
                  on:input={e => updateSpItem(i, j, { content: e.currentTarget.value })}/>
              {/if}

              <button class="remove" title="Remove item" on:click={() => deleteSpItem(i, j)}>✕</button>
            </div>
          {/each}

          <div class="side-actions">
            {#each sidePanelTypes as type}
              <button on:click={() => addSpItem(i, type)}>+ {type}</button>
            {/each}
          </div>
        </div>
      {/if}
    </section>
  {/each}

  <div class="add-lines">
    <strong>Add line:</strong>
    {#each lineTypes as type}
      <button on:click={() => addLine(type)}>+ {type}</button>
    {/each}
  </div>
</div>

<style>
  .eq-editor{display:flex;flex-direction:column;gap:5px;font-size:12px}
  .eq-line{padding:7px 8px;border:1px solid var(--theme-border);border-radius:4px;display:flex;flex-direction:column;gap:5px;background:var(--theme-panel)}
  .line-header,.line-title,.line-actions,.line-footer,.side-item,.side-actions,.add-lines{display:flex;align-items:center;gap:5px;flex-wrap:wrap}
  .line-header,.line-footer{justify-content:space-between}
  .line-number{font-weight:700;color:var(--theme-text);opacity:.7}
  .line-actions button{padding:3px 6px}
  .line-content{width:100%}
  textarea{width:100%;min-height:36px;resize:vertical;font-family:monospace;line-height:1.4}
  .side-label{border:0;background:transparent;text-align:left}
  .show-at{display:flex;align-items:center;gap:5px}
  .show-at input{width:65px}
  .side-panel{display:flex;flex-direction:column;gap:5px;padding:6px;background:var(--theme-panel);border:1px solid var(--theme-border);border-radius:4px}
  .side-item{padding:4px;border:1px solid var(--theme-border);border-radius:3px}
  .side-item select{width:85px}
  .side-content,.side-image{flex:1;min-width:100px}
  .side-actions{padding-top:3px}
  .add-lines{padding:7px;border:1px dashed var(--theme-border);border-radius:4px}
  select,input,textarea{box-sizing:border-box;min-width:0;padding:5px 7px;color:var(--theme-text);background:var(--theme-background);border:1px solid var(--theme-border);border-radius:3px;font:inherit}
  button{padding:4px 7px;cursor:pointer;border:1px solid var(--theme-border);border-radius:3px;background:var(--theme-panel);color:var(--theme-text);font-size:11px}
  button:disabled{opacity:.3;cursor:not-allowed}
  .remove{color:#fca5a5}
</style>
