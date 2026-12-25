

<script>
  import { createEventDispatcher } from 'svelte';
  import { ContentTypes } from '../../../../core/index.js';

  const dispatch = createEventDispatcher();
  export let slide = {};
  export let runningTime = 0;

  const icons = ['💡','📘','📚','🧠','🔬','🧪','⚙️','🔭','🌍','🌱','☀️','⚡','💧','🔥','❤️','⭐','🎯','📝','✏️','📊','📈','🔢','➕','➖','✖️','➗','🧮','✅','❌','⚠️','❓','❗','🔍','💻','📱','🏠','🚀','🎨','🎵','🔒','🔑','🧲','🧬','🦠','🌡️','⏳','📐','📏','📦','🔄'];

  const itemTypes = [
    { value: ContentTypes.TITLE, label: 'Title' },
    { value: ContentTypes.HEADING, label: 'Heading' },
    { value: ContentTypes.PARA, label: 'Paragraph' },
    { value: ContentTypes.IMAGE, label: 'Image' },
    { value: ContentTypes.ICON, label: 'Icon + Caption' }
  ];

  let activePicker = -1;
  let search = '';
  let customIcon = '';

  $: data = Array.isArray(slide?.data) ? slide.data : [];
  $: filteredIcons = icons.filter(icon => icon.includes(search));

  function emitUpdate(updatedData) {
    if (!slide) return;
    dispatch('update', { ...slide, data: updatedData });
  }

  function addItem(type) {
    const content = type === ContentTypes.ICON ? { icon: '💡', caption: '' } : '';
    emitUpdate([...data, { name: type, content, showAt: runningTime ?? 0 }]);
  }

  function deleteItem(index) {
    emitUpdate(data.filter((_, i) => i !== index));
    if (activePicker === index) activePicker = -1;
    else if (activePicker > index) activePicker--;
  }

  function updateItem(index, patch) {
    emitUpdate(data.map((item, i) => i === index ? { ...item, ...patch } : item));
  }

  function updateContent(index, content) {
    updateItem(index, { content });
  }

  function updateShowAt(index, value) {
    updateItem(index, { showAt: Number(value) || 0 });
  }

  function updateIconContent(index, patch) {
    const item = data[index];
    if (!item) return;
    updateContent(index, { ...(item.content ?? {}), ...patch });
  }

  function openPicker(index, item) {
    activePicker = activePicker === index ? -1 : index;
    search = '';
    customIcon = item.content?.icon ?? '';
  }

  function selectIcon(index, value) {
    updateIconContent(index, { icon: value });
    activePicker = -1;
  }

  function setCustomIcon(index, value) {
    customIcon = value;
    updateIconContent(index, { icon: value });
  }
</script>

<div class="narration-editor">
  <div class="toolbar">
    <strong>Narration Sequence</strong>
    <span>{data.length} items</span>
  </div>

  {#each data as item, i (i)}
    <section class="item">
      <header class="item-header">
        <strong>{item.name} {i + 1}</strong>
        <div class="timing">
          <span>Show</span>
          <input type="number" min="0" step="0.1" value={item.showAt ?? 0} on:input={e => updateShowAt(i, e.currentTarget.value)}/>
          <button type="button" title="Use Current Time" on:click={() => updateShowAt(i, runningTime)}>⏱</button>
          <button type="button" title="Delete item" on:click={() => deleteItem(i)}>✖</button>
        </div>
      </header>

      {#if item.name === ContentTypes.IMAGE}
        <label class="text-field">
          Image slug
          <input value={item.content ?? ''} placeholder="image-name.webp" on:input={e => updateContent(i, e.currentTarget.value)}/>
        </label>

      {:else if item.name === ContentTypes.ICON}
        <div class="icon-editor">
          <button type="button" class="icon-preview" title="Choose icon" on:click={() => openPicker(i, item)}>
            <span>{item.content?.icon || '＋'}</span>
            <small>Change</small>
          </button>
          <div class="caption-field">
            <label>Caption</label>
            <textarea rows="2" value={item.content?.caption ?? ''} placeholder="Describe this visual concept..." on:input={e => updateIconContent(i, { caption: e.currentTarget.value })}></textarea>
          </div>
        </div>

        {#if activePicker === i}
          <div class="picker">
            <div class="picker-header">
              <strong>Choose an icon</strong>
              <button type="button" on:click={() => activePicker = -1}>✖</button>
            </div>
            <input class="search" type="search" bind:value={search} placeholder="Search Unicode icons..."/>
            <div class="icon-grid">
              {#each filteredIcons as icon}
                <button type="button" class="icon-option" on:click={() => selectIcon(i, icon)}><span>{icon}</span></button>
              {/each}
            </div>
            <div class="custom">
              <strong>Custom UTF-8 icon</strong>
              <div class="custom-row">
                <input value={customIcon} placeholder="Paste emoji or Unicode character" on:input={e => setCustomIcon(i, e.currentTarget.value)}/>
                <span>{customIcon}</span>
              </div>
              <button type="button" on:click={() => activePicker = -1}>Done</button>
            </div>
          </div>
        {/if}

      {:else}
        <label class="text-field">
          {item.name}
          <textarea rows="3" value={typeof item.content === 'string' ? item.content : ''} placeholder="Enter content..." on:input={e => updateContent(i, e.currentTarget.value)}></textarea>
        </label>
      {/if}
    </section>
  {/each}

  <div class="add-item">
    {#each itemTypes as type}
      <button type="button" on:click={() => addItem(type.value)}>+ {type.label}</button>
    {/each}
  </div>
</div>

<style>
  .narration-editor{display:flex;flex-direction:column;gap:9px}
  .toolbar,.item-header,.picker-header{display:flex;align-items:center;justify-content:space-between;gap:8px}
  .toolbar{color:var(--theme-text)}
  .toolbar span{font-size:12px;opacity:.65}
  .item{padding:9px;border:1px solid var(--theme-border);border-radius:5px;display:grid;gap:8px}
  .item-header{color:var(--theme-text);text-transform:capitalize}
  .timing{display:flex;align-items:center;gap:5px;font-size:12px}
  .timing input{width:70px;padding:4px}
  button{padding:5px 8px;cursor:pointer;background:var(--theme-panel);border:1px solid var(--theme-border);border-radius:3px;color:var(--theme-text)}
  .icon-editor{display:flex;align-items:center;gap:10px}
  .icon-preview{width:58px;min-width:58px;height:58px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}
  .icon-preview span{font-size:28px}
  .icon-preview small{font-size:9px}
  .caption-field,.text-field{flex:1;min-width:0;display:grid;gap:5px;color:var(--theme-text);font-size:12px}
  textarea,input{box-sizing:border-box;background:#0d192e;color:#e2e8f0;border:1px solid #2b4264;border-radius:4px;padding:7px;font:inherit}
  textarea{width:100%;resize:vertical}
  .picker{padding:10px;background:var(--theme-panel);border:1px solid var(--theme-border);border-radius:6px;display:grid;gap:9px}
  .picker-header{color:var(--theme-text)}
  .search{width:100%}
  .icon-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(42px,1fr));gap:5px;max-height:200px;overflow-y:auto}
  .icon-option{min-height:42px;font-size:23px}
  .custom{display:grid;gap:6px;padding-top:9px;border-top:1px solid var(--theme-border);color:var(--theme-text);font-size:12px}
  .custom-row{display:flex;align-items:center;gap:10px}
  .custom-row input{flex:1;min-width:0}
  .custom-row span{font-size:28px;min-width:35px;text-align:center}
  .custom button{justify-self:end}
  .add-item{display:flex;flex-wrap:wrap;gap:7px}
  @media(max-width:500px){.icon-grid{grid-template-columns:repeat(5,minmax(0,1fr))}.item-header{align-items:flex-start;flex-direction:column}.icon-editor{align-items:flex-start}}
</style>
