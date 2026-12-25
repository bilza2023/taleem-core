
<script>
  import { createEventDispatcher } from 'svelte';
  import { ContentTypes } from '../../../../core/contentTypes.js';

  const dispatch = createEventDispatcher();
  export let slide = {};

  $: data = Array.isArray(slide?.data) ? slide.data : [];
  $: leftIndex = data.findIndex(item => item?.name === ContentTypes.LEFT);
  $: rightIndex = data.findIndex(item => item?.name === ContentTypes.RIGHT);
  $: leftItem = data[leftIndex];
  $: rightItem = data[rightIndex];

  function updateContent(index, value) {
    if (!slide) return;

    let updatedData = [...data];

    if (index < 0) {
      const name = index === -1 && leftIndex < 0 ? ContentTypes.LEFT : ContentTypes.RIGHT;
      updatedData.push({ name, content: value, showAt: slide.start ?? 0 });
    } else {
      updatedData = updatedData.map((item, i) =>
        i === index ? { ...item, content: value } : item
      );
    }

    dispatch('update', { ...slide, data: updatedData });
  }
</script>

<div class="columns">
  <div class="column">
    <h4>Left</h4>
    <textarea
      value={leftItem?.content ?? ''}
      placeholder="Enter left column text..."
      on:input={event => updateContent(leftIndex, event.currentTarget.value)}
    ></textarea>
  </div>

  <div class="column">
    <h4>Right</h4>
    <textarea
      value={rightItem?.content ?? ''}
      placeholder="Enter right column text..."
      on:input={event => updateContent(rightIndex, event.currentTarget.value)}
    ></textarea>
  </div>
</div>

<style>
  .columns{display:flex;gap:20px}
  .column{flex:1;min-width:0}
  .column h4{margin:0 0 10px;color:var(--theme-text)}
  textarea{width:100%;min-height:180px;box-sizing:border-box;padding:12px;background:var(--theme-panel);border:1px solid var(--theme-border);border-radius:4px;color:var(--theme-text);font:inherit;resize:vertical;outline:none}
  textarea:focus{border-color:var(--theme-accent)}
</style>
