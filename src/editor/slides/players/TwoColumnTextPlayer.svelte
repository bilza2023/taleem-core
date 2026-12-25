
<script>
  import { getBaseFont } from '../utils/layout.js';
  import { ContentTypes } from '../../../../core/contentTypes.js';

  export let slide;
  export let width = 0;
  export let height = 0;
  export let currentTime = 0;
  export let theme;
  export let background = {};
  export let backgroundImageUrl = '';
  export let displayMode = 'normal';

  $: left = slide?.data?.find(x => x.name === ContentTypes.LEFT);
  $: right = slide?.data?.find(x => x.name === ContentTypes.RIGHT);
  $: baseFont = getBaseFont(width, height, displayMode);
  $: backgroundColor = background?.backgroundColor ?? '#0c0f18';
  $: backgroundOpacity = background?.backgroundImageOpacity ?? 0.4;
  $: showLeft = currentTime >= (left?.showAt ?? 0);
  $: showRight = currentTime >= (right?.showAt ?? 0);
</script>

<section class="slide" style={`--base-font:${baseFont}px;--text:${theme?.text};--panel:${theme?.panel};--border:${theme?.border};--accent:${theme?.accent};--background-color:${backgroundColor};`}>
  {#if backgroundImageUrl}
    <div class="background-image" style={`background-image:url("${backgroundImageUrl}");opacity:${backgroundOpacity};`}></div>
  {/if}

  <div class="columns">
    <div class="column" class:visible={showLeft}>{left?.content ?? ''}</div>
    <div class="column" class:visible={showRight}>{right?.content ?? ''}</div>
  </div>
</section>

<style>
  .slide{position:relative;width:100%;height:100%;display:flex;align-items:center;justify-content:center;box-sizing:border-box;color:var(--text);background:var(--background-color);overflow:hidden}
  .background-image{position:absolute;inset:0;background-size:cover;background-position:center;background-repeat:no-repeat;pointer-events:none}
  .columns{position:relative;z-index:1;width:min(92%,1200px);display:flex;align-items:center;justify-content:center;gap:var(--base-font)}
  .column{flex:1;min-width:0;padding:var(--base-font);box-sizing:border-box;background:rgba(15,23,42,.48);border:1.5px solid var(--border);border-radius:calc(var(--base-font)*.45);text-align:left;font-size:calc(var(--base-font)*1.4);line-height:1.4;color:var(--text);opacity:.15;transition:opacity .25s ease,border-color .25s ease}
  .column.visible{opacity:1;border-color:var(--accent)}
  @media(max-width:700px){.columns{flex-direction:column}.column{width:100%;font-size:calc(var(--base-font)*1.5)}}
</style>
