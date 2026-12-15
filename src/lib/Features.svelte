<script lang="ts">
  const steps = [
    {
      title: 'Track hours on site',
      body: 'Installers use mobile GPS to record hours. Contractors can track labor costs across projects.',
      screen: 'Time log',
      rows: [['Project', 'North Tower'], ['Clock in', '8:15 am'], ['Clock out', '3:45 pm']],
      result: '7 hr 30 min',
      label: 'Time on site'
    },
    {
      title: 'Attach photos to a blocker',
      body: 'An installer adds a photo and a note. The contractor and distributor both see the update.',
      screen: 'Blocker report',
      rows: [['Unit', '1202'], ['Appliance', 'Dishwasher'], ['Installer note', 'Water supply line missing.']],
      result: 'Blocked',
      label: 'Status'
    },
    {
      title: 'Invoice completed installations',
      body: 'ZipBuilder calculates totals and prepares invoices and billing statements for completed installations.',
      screen: 'Billing statement',
      rows: [['Project', 'North Tower'], ['Unit 1201', '5 appliances'], ['Unit 1203', '5 appliances']],
      result: '10 appliances',
      label: 'Ready to bill'
    }
  ]
</script>

<section class="section" id="workflow" data-moment="pinned-chapters" aria-labelledby="workflow-title">
  <div class="wrap mo-pc__grid">
    <div class="mo-pc__text">
      <h2 id="workflow-title">Installation workflow</h2>
      <ol class="mo-pc__steps">
        {#each steps as step}
          <li class="mo-pc__step">
            <h3>{step.title}</h3>
            <p>{step.body}</p>
            <figure class="mo-pc__visual mo-pc__visual--lit">
              <div class="ticket ui">
                <div class="heading"><img loading="lazy" src="/ZB.png" alt="" width="28" height="28">{step.screen}</div>
                {#each step.rows as [label, value]}
                  <div class="entry"><span>{label}</span><strong>{value}</strong></div>
                {/each}
                <div class="ticket-total"><span>{step.label}</span><strong>{step.result}</strong></div>
              </div>
            </figure>
          </li>
        {/each}
      </ol>
    </div>
    <div class="mo-pc__visuals frame"></div>
  </div>
</section>

<style>
  .ticket {
    width: min(100%, 420px);
    background: #fff;
    color: #181b21;
    padding: clamp(16px, 2vw, 32px);
    border-radius: var(--r-md);
    box-shadow: 0 8px 24px #213d5714, 0 1px 3px #213d5720;
    font: 400 16px/1.4 var(--font-text);
    font-variant-numeric: tabular-nums;
  }
  .entry, .ticket-total, .heading {
    display: flex;
    align-items: center;
    gap: 12px;
    padding-block: 14px;
  }
  .heading {
    padding-top: 0;
    font-weight: 500;
    font-size: 20px;
    letter-spacing: -.03em;
  }
  .entry, .ticket-total { justify-content: space-between; border-top: 1px solid var(--line); }
  .entry span { color: #556270; flex-shrink: 0; }
  strong { font-weight: 500; text-align: right; }
  .ticket-total { padding-bottom: 0; }
  .ticket-total strong { color: #8e310e; }
  @media (max-width: 1199px), (max-height: 720px) {
    .ticket { padding: 16px; font-size: 14px; }
    .entry, .ticket-total { padding-block: 8px; }
    .heading { padding-bottom: 8px; font-size: 16px; }
  }
  @media (min-width: 640px) and (max-width: 1023px) {
    #workflow .mo-pc__text { gap: 20px; }
    #workflow .mo-pc__steps { gap: 16px; }
    #workflow .mo-pc__step { padding-top: 12px; }
    .entry { padding-block: 5px; }
  }
  @media (max-width: 639px) {
    #workflow.section { min-height: min(200svh, 1740px); }
    #workflow .mo-pc__step { border-left: 0; padding-left: 0; }
    #workflow .mo-pc__steps { gap: 56px; }
    .ticket { padding: 20px 16px; }
    .entry { padding-block: 16px; }
  }
  @media (max-width: 1023px) {
    .mo-pc__visual.mo-pc__visual--lit { aspect-ratio: auto; padding: 16px; }
  }
  @media (min-width: 1024px) and (max-height: 820px) {
    .mo-pc__visual.mo-pc__visual--lit { padding: 16px; }
  }
</style>
