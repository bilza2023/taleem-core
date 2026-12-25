
<script>
  import { createEventDispatcher } from 'svelte';
  import { ContentTypes } from '../../../../core/contentTypes.js';

  const dispatch = createEventDispatcher();
  export let slide = {};

  $: data = Array.isArray(slide?.data) ? slide.data : [];
  $: progressIndex = data.findIndex(item => item?.name === ContentTypes.PROGRESS);
  $: item = progressIndex >= 0 ? data[progressIndex] : {
    name: ContentTypes.PROGRESS,
    content: { label: '', value: 0 },
    showAt: slide?.start ?? 0
  };
  $: content = item.content && typeof item.content === 'object' ? item.content : {};

  function update(patch) {
    emitUpdate({ ...item, content: { ...content, ...patch } });
  }

  function updateShowAt(value) {
    emitUpdate({ ...item, showAt: Number(value) || 0 });
  }

  function emitUpdate(nextItem) {
    if (!slide) return;
    const updatedData = progressIndex >= 0
      ? data.map((entry, i) => i === progressIndex ? nextItem : entry)
      : [...data, nextItem];

    dispatch('update', { ...slide, data: updatedData });
  }
</script>

<div class="editor">
  <label>
    Label
    <input
      type="text"
      value={content.label ?? ''}
      on:input={e => update({ label: e.currentTarget.value })}
      placeholder="e.g. Lesson Coverage"
    />
  </label>

  <label>
    Progress value
    <input
      type="number"
      min="0"
      max="100"
      value={content.value ?? 0}
      on:input={e => update({ value: Math.min(100, Math.max(0, Number(e.currentTarget.value) || 0)) })}
    />
  </label>

  <label>
    Show at (seconds)
    <input
      type="number"
      min="0"
      value={item.showAt ?? slide?.start ?? 0}
      on:input={e => updateShowAt(e.currentTarget.value)}
    />
  </label>
</div>

<style>
  .editor{display:flex;flex-direction:column;gap:10px}
  .editor label{display:flex;flex-direction:column;gap:4px;color:var(--theme-text);font-size:13px}
  .editor input{width:100%;box-sizing:border-box;padding:7px;background:#0d192e;color:#e2e8f0;border:1px solid #2b4264;border-radius:4px}
  .editor input:focus{outline:none;border-color:#4776ad}
</style>
