
<script>
  import { createEventDispatcher } from 'svelte';

  export let slide = {};
  export let assets = [];

  const dispatch = createEventDispatcher();
  let selectedAsset = null;

  function selectAsset(asset) {
    selectedAsset = asset;
  }

  function addToSlide() {
    if (!selectedAsset) return;
    dispatch('select', selectedAsset);
  }

  function close() {
    dispatch('close');
  }
</script>

<div class="asset-assignment">
  <header>
    <div>
      <h2>Select Media</h2>
      <p>Slide: {slide?.type ?? 'Unknown'}</p>
    </div>
    <button on:click={close}>← Back to Editor</button>
  </header>

  <section class="library">
    <h3>Available Assets ({assets.length})</h3>

    {#if assets.length}
      <div class="asset-grid">
        {#each assets as asset (asset.slug)}
          <button
            type="button"
            class="asset"
            class:selected={selectedAsset?.slug === asset.slug}
            on:click={() => selectAsset(asset)}
          >
            {#if asset.url}
              <img src={asset.url} alt={asset.slug}/>
            {:else}
              <div class="preview">{asset.slug}</div>
            {/if}
            <span>{asset.slug}</span>
          </button>
        {/each}
      </div>
    {:else}
      <p class="empty">No assets available.</p>
    {/if}
  </section>

  <footer>
    <span>{selectedAsset ? `Selected: ${selectedAsset.slug}` : 'Select one image'}</span>
    <button class="add-button" disabled={!selectedAsset} on:click={addToSlide}>
      Add to Slide →
    </button>
  </footer>
</div>

<style>
  .asset-assignment{height:100%;display:flex;flex-direction:column;gap:18px;padding:20px;box-sizing:border-box;color:var(--theme-text)}
  header{display:flex;align-items:center;justify-content:space-between;gap:12px;border-bottom:1px solid var(--theme-border);padding-bottom:14px}
  h2,h3,p{margin:0}
  h2{font-size:20px}
  h3{font-size:15px;margin-bottom:12px}
  header p{font-size:12px;opacity:.65;margin-top:4px}
  .library{flex:1;min-height:0;overflow:auto}
  .asset-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:12px}
  .asset{min-width:0;padding:0;overflow:hidden;text-align:left;border:1px solid var(--theme-border);border-radius:5px;background:var(--theme-panel);color:var(--theme-text);cursor:pointer}
  .asset img{width:100%;height:115px;object-fit:contain;display:block}
  .asset span{display:block;padding:8px;font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .asset.selected{border:2px solid #60a5fa;background:rgba(96,165,250,.1)}
  .preview{height:115px;display:flex;align-items:center;justify-content:center;padding:8px;overflow-wrap:anywhere;font-size:12px;opacity:.7}
  footer{display:flex;align-items:center;justify-content:space-between;gap:12px;border-top:1px solid var(--theme-border);padding-top:14px;font-size:12px}
  button{padding:7px 11px;border:1px solid var(--theme-border);border-radius:4px;background:var(--theme-panel);color:var(--theme-text);cursor:pointer}
  button:disabled{opacity:.35;cursor:not-allowed}
  .add-button{background:#2563eb;color:white;border-color:#2563eb}
  .empty{font-size:13px;opacity:.6;padding:15px 0}
</style>
