
<script>
  import { createEventDispatcher } from 'svelte';

  export let slide = {};
  export let assets = [];
  export let onSetMode = null;

  const dispatch = createEventDispatcher();

  $: slideAssets = Array.isArray(slide?.assets) ? slide.assets : [];

  function emitAssets(updatedAssets) {
    dispatch('update', { ...slide, assets: updatedAssets });
  }

  function addAsset(asset) {
    if (slideAssets.some(item => item === asset.slug)) return;
    emitAssets([...slideAssets, asset.slug]);
  }

  function removeAsset(slug) {
    emitAssets(slideAssets.filter(item => item !== slug));
  }

  function moveAsset(index, direction) {
    const next = [...slideAssets];
    const target = index + direction;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    emitAssets(next);
  }

  function close() {
    if (onSetMode) onSetMode('edit');
    else dispatch('close');
  }
</script>

<div class="asset-assignment">
  <header>
    <div>
      <h2>Media Assignment</h2>
      <p>Slide: {slide?.type ?? 'Unknown'}</p>
    </div>
    <button on:click={close}>← Back to Editor</button>
  </header>

  <div class="workspace">
    <section>
      <h3>Assigned Assets ({slideAssets.length})</h3>

      {#if slideAssets.length}
        <div class="asset-grid">
          {#each slideAssets as slug, i (slug)}
            <div class="asset">
              <div class="preview">{slug}</div>
              <div class="controls">
                <button disabled={i === 0} on:click={() => moveAsset(i, -1)}>↑</button>
                <button disabled={i === slideAssets.length - 1} on:click={() => moveAsset(i, 1)}>↓</button>
                <button on:click={() => removeAsset(slug)}>✕</button>
              </div>
            </div>
          {/each}
        </div>
      {:else}
        <p class="empty">No assets assigned to this slide.</p>
      {/if}
    </section>

    <section>
      <h3>Available Assets ({assets.length})</h3>
      <div class="asset-grid">
        {#each assets as asset (asset.slug)}
          <div class="asset">
            {#if asset.url}
              <img src={asset.url} alt={asset.slug}/>
            {:else}
              <div class="preview">{asset.slug}</div>
            {/if}
            <div class="asset-footer">
              <span>{asset.slug}</span>
              <button disabled={slideAssets.includes(asset.slug)} on:click={() => addAsset(asset)}>
                {slideAssets.includes(asset.slug) ? 'Added' : '+ Add'}
              </button>
            </div>
          </div>
        {/each}
      </div>
    </section>
  </div>
</div>

<style>
  .asset-assignment{height:100%;display:flex;flex-direction:column;gap:18px;padding:20px;box-sizing:border-box;color:var(--theme-text)}
  header{display:flex;align-items:center;justify-content:space-between;gap:12px;border-bottom:1px solid var(--theme-border);padding-bottom:14px}
  h2,h3,p{margin:0}
  h2{font-size:20px}
  h3{font-size:15px;margin-bottom:12px}
  header p{font-size:12px;opacity:.65;margin-top:4px}
  .workspace{display:grid;grid-template-columns:1fr 2fr;gap:24px;min-height:0;overflow:auto}
  .asset-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px}
  .asset{min-width:0;border:1px solid var(--theme-border);border-radius:5px;overflow:hidden;background:var(--theme-panel)}
  .asset img{width:100%;height:105px;object-fit:contain;display:block}
  .preview{height:105px;display:flex;align-items:center;justify-content:center;padding:8px;box-sizing:border-box;overflow-wrap:anywhere;font-size:12px;opacity:.7}
  .asset-footer,.controls{display:flex;align-items:center;justify-content:space-between;gap:5px;padding:7px}
  .asset-footer span{font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .controls{justify-content:flex-end;border-top:1px solid var(--theme-border)}
  button{padding:6px 9px;border:1px solid var(--theme-border);border-radius:4px;background:var(--theme-panel);color:var(--theme-text);cursor:pointer}
  button:disabled{opacity:.35;cursor:not-allowed}
  .empty{font-size:13px;opacity:.6;padding:15px 0}
  @media(max-width:700px){.workspace{grid-template-columns:1fr}header{align-items:flex-start;flex-direction:column}}
</style>
