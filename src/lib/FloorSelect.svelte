<script lang="ts">
  import { floors } from './installation'
  let { floor = $bindable() }: { floor: number } = $props()
</script>

<label class="floor-select">
  <select aria-label="Select floor" bind:value={floor}>
    {#each floors as level}
      <option value={level}>Floor {level}</option>
    {/each}
  </select>
  <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
    <path d="m4 6 4 4 4-4" stroke="currentColor" stroke-width="1.6" fill="none" />
  </svg>
</label>

<style>
  .floor-select { display: inline-flex; position: relative; align-items: center; }
  select {
    appearance: none;
    background: white;
    border: 1px solid #d7dce1;
    border-radius: var(--r-sm);
    color: var(--ink);
    cursor: pointer;
    font: 500 14px var(--font-text);
    padding: 0 32px 0 12px;
    height: 44px;
  }
  select:hover { border-color: var(--ink); }
  svg { position: absolute; right: 10px; pointer-events: none; }
</style>
