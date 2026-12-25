
<script>
  import { createEventDispatcher } from 'svelte';
  import { ContentTypes } from '../../../../core/index.js';

  const dispatch = createEventDispatcher();
  export let slide = {};

  $: data = Array.isArray(slide?.data) ? slide.data : [];
  $: chartIndex = data.findIndex(item => item?.name === ContentTypes.CHART);
  $: chartItem = data[chartIndex];
  $: bars = Array.isArray(chartItem?.content) ? chartItem.content : [];

  function updateBars(next) {
    if (!slide || chartIndex < 0) return;

    const updatedData = data.map((item, i) =>
      i === chartIndex ? { ...item, content: next } : item
    );

    dispatch('update', { ...slide, data: updatedData });
  }

  function updateBar(index, patch) {
    updateBars(bars.map((bar, i) =>
      i === index ? { ...bar, ...patch } : bar
    ));
  }

  function addBar() {
    updateBars([...bars, { label: '', value: 0 }]);
  }

  function deleteBar(index) {
    if (bars.length <= 1) return;
    updateBars(bars.filter((_, i) => i !== index));
  }
</script>

{#if chartItem}
  {#each bars as bar, i (i)}
    <div class="bar-row">
      <div class="bar-label">
        <label>Bar {i + 1}</label>
        <input
          type="text"
          value={bar.label ?? ''}
          placeholder="Bar label"
          on:input={e => updateBar(i, { label: e.currentTarget.value })}
        />
      </div>

      <div class="bar-value">
        <label>Value</label>
        <input
          type="number"
          min="0"
          step="1"
          value={bar.value ?? 0}
          on:input={e => updateBar(i, { value: Math.max(0, Number(e.currentTarget.value) || 0) })}
        />
      </div>

      <button type="button" on:click={() => deleteBar(i)} disabled={bars.length <= 1}>✖</button>
    </div>
  {/each}

  <button type="button" on:click={addBar}>+ Add Bar</button>
{:else}
  <p>Chart data is missing from this slide.</p>
{/if}

<style>
  .bar-row{display:flex;gap:12px;align-items:flex-start;margin-bottom:12px}
  .bar-label{flex:1;min-width:0}
  .bar-value{width:110px}
  label{display:block;margin-bottom:5px;color:var(--theme-text);font-size:12px}
  input{width:100%;box-sizing:border-box;padding:7px;background:var(--theme-panel);border:1px solid var(--theme-border);border-radius:4px;color:var(--theme-text)}
  button{cursor:pointer;padding:5px 8px}
  button:disabled{opacity:.35;cursor:not-allowed}
</style>
