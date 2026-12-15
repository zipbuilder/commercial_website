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

{#snippet logo()}
  <a href="#top" class="nav__logo"><img src="/ZB.png" alt="" width="38" height="38">ZipBuilder</a>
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
      <h2 class="span-6" id="questions-title">Common questions</h2>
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
          <h3>Who sees a blocker?</h3>
          <p>Both the contractor and distributor see the installer’s notes and status updates as the issue gets resolved.</p>
        </div>
        <div class="faq__item">
          <h3>How does billing work?</h3>
          <p>ZipBuilder calculates totals and generates invoices and billing statements for your projects.</p>
        </div>
        <div class="faq__item">
          <h3>When can I get access?</h3>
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
        {@render logo()}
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
