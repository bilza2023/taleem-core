<script>
  import { onMount } from "svelte";
  import QuotePlayer from "../slides/players/QuotePlayer.svelte";

  export let deck = { slides: [] };
  export let currentSlideIndex = -1;
  export let imagesList = async () => [];

  let images = [];

  $: background = deck?.background ?? {};
  $: backgroundImageUrl =
    images.find((image) => image.slug === background.backgroundImage)?.url ??
    "";

  const theme = {
    text: "#e5e5e5",
    panel: "#202938",
    border: "#35445b",
    accent: "#60a5fa",
  };

  onMount(async () => {
    try {
      images = await imagesList();
    } catch (error) {
      console.error("SlideSideBar:", error);
    }
  });

  function selectSlide(index) {
    currentSlideIndex = index;
  }

  function getSlideName(slide) {
    return slide.name || slide.title || slide.type || "Untitled Slide";
  }
</script>

<div class="sidebar">
  <div class="header">
    <span>Slides</span>
    <span class="count">{deck.slides?.length ?? 0}</span>
  </div>

  <div class="slide-list">
    {#each deck.slides ?? [] as slide, i}
      <button
        type="button"
        class:active={currentSlideIndex === i}
        on:click={() => selectSlide(i)}
      >
        <div class="thumbnail">
          {#if slide.type === "quoteSlide"}
            <QuotePlayer
              {slide}
              width={320}
              height={180}
              currentTime={999999}
              {theme}
              {background}
              {backgroundImageUrl}
            />
          {:else}
            <div class="unsupported">{getSlideName(slide)}</div>
          {/if}
        </div>

        <div class="card-footer">
          <span class="number">#{i + 1}</span>
          <span class="name">{getSlideName(slide)}</span>
        </div>
      </button>
    {/each}

    {#if !deck.slides?.length}
      <div class="empty">No slides yet</div>
    {/if}
  </div>
</div>

<style>
  .sidebar {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    background: #171717;
    color: #e5e5e5;
  }

  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 14px;
    font-size: 14px;
    font-weight: 600;
    border-bottom: 1px solid #333;
  }

  .count {
    color: #999;
    font-size: 12px;
  }

  .slide-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 10px;
    overflow-y: auto;
  }

  button {
    width: 100%;
    padding: 5px;
    display: flex;
    flex-direction: column;
    gap: 5px;
    text-align: left;
    background: #20242c;
    border: 1px solid #475569;
    border-radius: 9px;
    overflow: hidden;
    cursor: pointer;
  }

  button:hover {
    border-color: #94a3b8;
  }

  button.active {
    border: 2px solid #ef6464;
    padding: 4px;
    box-shadow: 0 0 7px rgba(239, 100, 100, 0.25);
  }

  .thumbnail {
    width: 100%;
    aspect-ratio: 16 / 9;
    overflow: hidden;
    position: relative;
    background: #0c0f18;
    pointer-events: none;
  }

  .thumbnail :global(.slide) {
    width: 100%;
    height: 100%;
  }

  .card-footer {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 3px 5px;
  }

  .number {
    color: #93c5fd;
    font-size: 11px;
    font-weight: 700;
  }

  .name {
    color: #ddd;
    font-size: 11px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .unsupported {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #aaa;
    font-size: 12px;
  }

  .empty {
    padding: 20px;
    text-align: center;
    color: #777;
    font-size: 12px;
  }
</style>
