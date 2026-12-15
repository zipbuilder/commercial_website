<script lang="ts">
  import FloorSelect from './FloorSelect.svelte'
  import Tower from './Tower.svelte'
  import { statuses, unitsOn } from './installation'

  let { floor = $bindable() }: { floor: number } = $props()
  const units = $derived(unitsOn(floor))
  const items = $derived(units.flatMap(unit => unit.items))
  const totals = $derived(statuses.map(status => items.filter(item => item.status === status).length))
</script>

<section class="hero hero--centred" data-enter aria-labelledby="hero-title">
  <div class="wrap">
    <div class="hero-text">
      <div class="hero__c">
        <span class="pill"><span class="signal"></span><span class="product-name">ZipBuilder AIMS</span>Waitlist open</span>
        <h1 id="hero-title">Software for appliance installers</h1>
        <p class="hero__lead">Track installations across high-rise projects, share blockers with distributors and bill for completed work.</p>
        <div class="btn-row">
          <a class="btn btn--primary" href="#waitlist">Join the waitlist</a>
          <a class="btn btn--secondary" href="#units">Try the 30-unit demo</a>
        </div>
      </div>
      <div class="hero__window" data-fx="gradient-mesh" data-fx-seed="12"
        data-fx-palette={JSON.stringify({ bg: '#c6d7e7', surface: '#f4f6f9', ink: '#233c56', accent: '#789bbc' })}>
        <div class="ly-piece summary ui" role="group" aria-label="North Tower installation preview">
          <div class="project-bar">
            <div class="project">
              <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.6" fill="none" aria-hidden="true">
                <path d="M2 21h20M4 21V4l10-2v19m0-14 6 2v12M8 7h2m-2 4h2m-2 4h2m-2 6v-2h2v2m7-9v1m0 3v1"/>
              </svg>
              North Tower <span class="project-label">Installation overview</span>
            </div>
            <FloorSelect bind:floor />
          </div>
          <div class="overview">
            <div class="progress">
              <div class="counts" aria-live="polite" aria-atomic="true">
                {#each statuses as status, i}
                  <div data-status={status}>
                    <span><i class="dot"></i>{status}</span>
                    <strong>{totals[i]}</strong>
                  </div>
                {/each}
              </div>
              <div class="segments" aria-hidden="true">
                {#each statuses as status, i}
                  {#each Array(totals[i]) as _}
                    <i data-status={status}></i>
                  {/each}
                {/each}
              </div>
              <div class="project-rows">
                {#each units as unit}
                  <div class="project-line">
                    <span>Unit {unit.number}</span>
                    <span>{unit.installed} of {unit.items.length} installed</span>
                    <span class="status" data-status={unit.status}>{unit.status}</span>
                  </div>
                {/each}
              </div>
            </div>
            <div class="model"><Tower {floor} /></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<style>
  .signal {
    width: 7px;
    height: 7px;
    background: #e5531a;
    border-radius: 50%;
    box-shadow: 0 0 0 3px #ffe3d8;
    margin-right: 4px;
  }
  .pill .product-name { padding-right: 8px; border-right: 1px solid var(--line); }
  .summary {
    background: #fff;
    border-radius: var(--r-md);
    border: 1px solid #fff;
    box-shadow: 0 16px 48px #152d4a26, 0 0 0 5px #ffffff40;
    overflow: hidden;
  }
  .project-bar, .project {
    display: flex;
    align-items: center;
    gap: 8px;
    font-weight: 500;
    font-size: 16px;
    letter-spacing: -.02em;
  }
  .project-bar {
    padding: 10px 24px;
    justify-content: space-between;
    border-bottom: 1px solid var(--line);
  }
  .project svg { color: #c43e10; }
  .project-label {
    margin-left: 8px;
    padding-left: 16px;
    font-size: 14px;
    color: #576474;
    border-left: 1px solid var(--line);
  }
  .overview { display: grid; grid-template-columns: 60% 40%; }
  .model {
    position: relative;
    background-color: #f2f6fa;
    background-image: radial-gradient(#c8d3df .8px, transparent .9px);
    background-size: 12px 12px;
    border-left: 1px solid var(--line);
  }
  .progress { padding: 24px 32px; }
  .counts { display: grid; grid-template-columns: 1fr 1.25fr 1fr; }
  .counts span {
    display: flex;
    align-items: center;
    gap: 7px;
    color: #485363;
    font-size: 14px;
  }
  .counts strong { font: 500 36px/1.4 var(--font-text); letter-spacing: -.04em; }
  .segments { display: flex; gap: 3px; margin: 8px 0 20px; }
  .segments i { flex: 1; height: 16px; border-radius: 3px; background: var(--state); }
  .project-line {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-block: 12px;
    font-size: 14px;
    border-top: 1px solid var(--line);
  }
  .project-line span:nth-child(2) { color: #586574; }
  @media (max-width: 900px) {
    .project-label { display: none; }
    .overview { grid-template-columns: 62% 38%; }
    .progress { padding: 20px 16px; }
    .counts span { font-size: 13px; gap: 4px; }
    .project-line { padding-block: 7px; }
    .project-line span:nth-child(2) { display: none; }
  }
  @media (max-width: 730px) {
    .product-name { display: none; }
    .overview { grid-template-columns: 1fr; }
    .project-rows { display: none; }
    .model { height: 300px; border: 0; }
    .progress { padding: 12px; }
    .counts strong { font-size: 23px; }
    .segments { margin: 4px 0; gap: 2px; }
    .segments i { height: 10px; }
    .project-bar { padding: 6px 12px; }
    .project { font-size: 14px; }
    .counts span { font-size: 12px; }
  }
  @media (max-width: 370px) {
    .project svg, .counts .dot { display: none; }
    .project-bar { padding-inline: 6px; }
    .progress { padding-inline: 6px; }
  }
</style>
