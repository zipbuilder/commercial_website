<script lang="ts">
  import Hero from './lib/Hero.svelte'
  import UnitLog from './lib/UnitLog.svelte'
  import Features from './lib/Features.svelte'
  import WaitlistForm from './lib/WaitlistForm.svelte'

  let floor = $state(12)
  const links = [
    ['Overview', '#top'],
    ['Unit tracker', '#units'],
    ['Workflow', '#workflow'],
    ['FAQ', '#questions']
  ]
</script>

{#snippet logo(lazy = false)}
  <a href="#top" class="nav__logo"><img loading={lazy ? "lazy" : "eager"} src="/ZB.png" alt="" width="38" height="38">ZipBuilder</a>
{/snippet}

<header class="nav nav--centre">
  <div class="wrap nav__bar">
    <a class="skip-link" href="#top">Skip to content</a>
    {@render logo()}
    <nav class="nav__links" aria-label="Main">
      {#each links as [label, href]}
        <div class="nav__item"><a class="nav__link" {href}>{label}</a></div>
      {/each}
    </nav>
    <div class="nav__actions">
      <a class="btn btn--primary" href="#waitlist">Join the waitlist</a>
    </div>
    <button class="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
        <path d="M2 5h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
      </svg>
    </button>
  </div>
</header>

<main id="top" tabindex="-1">
  <Hero bind:floor />
  <UnitLog bind:floor />
  <Features />
  <section id="questions" class="section" aria-labelledby="questions-title">
    <div class="wrap grid">
      <div class="span-6 faq-intro">
        <h2 id="questions-title">Common questions</h2>
        <svg width="56" height="56" viewBox="0 0 56 56" fill="none" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.5" aria-hidden="true">
          <path d="M18 30h29a5 5 0 0 1 5 5v15l-8-6H26a8 8 0 0 1-8-8Z" fill="#ff6b35" stroke="#ff6b35"/>
          <path d="M4 15a9 9 0 0 1 9-9h20a9 9 0 0 1 9 9v11a9 9 0 0 1-9 9H15L4 43Z" fill="var(--bg)" stroke="currentColor"/>
          <path d="M18 17a5 5 0 1 1 7 4.6q-2 .9-2 3M23 29v.1" stroke="currentColor"/>
        </svg>
      </div>
      <div class="faq span-6">
        <div class="faq__item">
          <h3>Who is ZipBuilder AIMS for?</h3>
          <p>Appliance installation contractors and commercial distributors working on residential high-rises.</p>
        </div>
        <div class="faq__item">
          <h3>What can installers do on site?</h3>
          <p>Use a phone to track time with GPS, update installation status and attach photos to a blocker.</p>
        </div>
        <div class="faq__item">
          <h3>Who sees installation issues?</h3>
          <p>Both the contractor and distributor see the installer’s notes and status updates as the issue gets resolved.</p>
        </div>
        <div class="faq__item">
          <h3>How does ZipBuilder handle billing?</h3>
          <p>ZipBuilder calculates totals and generates invoices and billing statements for your projects.</p>
        </div>
        <div class="faq__item">
          <h3>When can I use ZipBuilder?</h3>
          <p>ZipBuilder is taking waitlist signups. We’ll email you when it launches.</p>
        </div>
      </div>
    </div>
  </section>
</main>

<footer class="footer closing" id="waitlist">
  <div class="wrap">
    <div class="closing__cta close--type">
      <div class="grid">
        <div class="span-6">
          <h2>Join the ZipBuilder waitlist</h2>
          <p class="signup-copy">We’ll email you once, when ZipBuilder AIMS launches.</p>
        </div>
        <div class="span-6"><WaitlistForm /></div>
      </div>
    </div>
    <div class="closing__links">
      <div class="footer__legal">
        {@render logo(true)}
        <nav aria-label="Footer">
          {#each links as [label, href]}
            <a class="link" {href}>{label}</a>
          {/each}
        </nav>
        <span>© {new Date().getFullYear()} ZipBuilder</span>
      </div>
    </div>
  </div>
</footer>
