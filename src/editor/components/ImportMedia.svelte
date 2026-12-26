
<script>
  import { createEventDispatcher } from 'svelte';

  const dispatch = createEventDispatcher();
  export let label = 'Select Image';
</script>

<button type="button" class="import-media" on:click={() => dispatch('setMode', 'media')}>
  🖼 {label}
</button>

<style>
  .import-media {
    padding:10px 16px;
    border:1px solid #50627d;
    border-radius:7px;
    background:#192537;
    color:#93c5fd;
    font-size:14px;
    font-weight:600;
    cursor:pointer;
  }
  .import-media:hover {
    background:#263b56;
    border-color:#60a5fa;
  }
</style>
