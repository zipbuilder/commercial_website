<script lang="ts">
  import FloorSelect from './FloorSelect.svelte'
  import { unitsOn } from './installation'

  let { floor = $bindable() }: { floor: number } = $props()
  let selected = $state(1)
  const units = $derived(unitsOn(floor))
  const unit = $derived(units[selected])
</script>

<section class="section ground-surface" id="units" aria-labelledby="units-title">
  <div class="wrap">
    <div class="grid">
      <h2 class="span-6" id="units-title">Appliances by unit</h2>
      <p class="span-6">Choose a floor and a unit to see which appliances are in place and what’s holding up the rest.</p>
    </div>

    <div class="app ui ui-unit-log" role="group" aria-label="Interactive installation log">
      <div class="units app__pane app__pane--list">
        <div class="bar">
          <strong>North Tower</strong>
          <FloorSelect bind:floor />
        </div>
        <label class="unit-select">Unit
          <select bind:value={selected}>
            {#each units as room, i}
              <option value={i}>{room.number}</option>
            {/each}
          </select>
        </label>
        <div class="unit-list">
          {#each units as room, i}
            <button type="button" aria-pressed={selected === i} onclick={() => selected = i}>
              <span>Unit {room.number}</span>
              <span class="status" data-status={room.status}>{room.status}</span>
            </button>
          {/each}
        </div>
      </div>
      <div class="detail app__pane app__pane--open" aria-live="polite" aria-atomic="true">
        <div class="bar">
          <strong>Unit {unit.number}</strong>
          <span>{unit.installed} of {unit.items.length} installed</span>
        </div>
        {#each unit.items as item}
          <div class="item">
            <img loading="lazy" width="26" height="26" src={item.icon} alt="">
            <span>{item.name}</span>
            <span class="status" data-status={item.status}>{item.status}</span>
          </div>
        {/each}
        <div class="note" data-status={unit.status}>
          {#if unit.note}
            <strong>Installer note</strong> {unit.note}
          {:else if unit.status === 'Installed'}
            All appliances installed. Ready for billing.
          {:else}
            Installation in progress. No blockers reported.
          {/if}
        </div>
      </div>
    </div>
  </div>
</section>

<style>
  .app {
    display: grid;
    grid-template-columns: 2fr 3fr;
    margin-top: var(--head-gap);
    border: 1px solid var(--line);
    border-radius: var(--r-md);
    overflow: hidden;
    background: #fff;
    font-size: 16px;
  }
  .units { background: #f9fafb; border-right: 1px solid var(--line); }
  .bar, .unit-list button, .item, .unit-select {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: clamp(52px, 8svh, 80px);
    padding: 4px 32px;
    border-bottom: 1px solid var(--line);
  }
  .bar { justify-content: space-between; min-height: 80px; }
  .bar strong { font-size: 20px; font-weight: 500; letter-spacing: -.03em; }
  .bar span { font-size: 14px; color: #536071; }
  .unit-select { display: none; }
  .unit-list button {
    color: var(--ink);
    width: 100%;
    background: transparent;
    font: inherit;
    cursor: pointer;
    justify-content: space-between;
    outline-offset: -4px;
    transition: background .2s;
  }
  .unit-list button:hover { background: #e8eff6; }
  .unit-list button[aria-pressed="true"] {
    background: #ffede4;
    box-shadow: inset 4px 0 var(--accent);
    font-weight: 500;
  }
  .unit-list button:last-child { border-bottom: 0; }
  .status { margin-left: auto; }
  .note { padding: 16px 32px; font-size: 14px; }
  .note strong { color: var(--state-text); margin-right: 8px; }
  @media (max-width: 1023px) {
    .app { grid-template-columns: minmax(0, 1fr); }
    .unit-list { display: none; }
    .unit-select { display: flex; justify-content: space-between; }
    .unit-select select {
      min-width: 100px;
      min-height: 44px;
      background: white;
      border: 1px solid var(--line);
      border-radius: var(--r-sm);
      font: inherit;
      padding: 4px 12px;
    }
    .bar, .item, .unit-select { min-height: 56px; padding-inline: 16px; }
    .note { padding: 16px; }
  }
  @media (min-width: 640px) and (max-width: 1023px) and (min-height: 1080px) {
    .bar, .item, .unit-select { min-height: min(6svh, 72px); }
  }
  @media (max-width: 639px) {
    .app { font-size: 14px; }
    .bar strong { font-size: 16px; }
    .bar, .item, .unit-select { padding-inline: 12px; gap: 8px; }
    .item img { width: 20px; height: 20px; }
  }
  @media (max-width: 360px) { .item img { display: none; } }
</style>
