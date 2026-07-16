// Hero component — main above-the-fold pitch and primary CTAs.
function renderHero() {
  const root = document.getElementById('hero-root');

  root.innerHTML = `
    <section class="hero container">
      <div class="hero-inner">
        <span class="eyebrow">New · Workflow Automation</span>
        <h1>Automate the busywork. <span>Focus on what matters.</span></h1>
        <p>
          Nexora connects your tools and automates repetitive tasks across your team —
          so you can ship faster without adding headcount.
        </p>
        <div class="hero-actions">
          <a href="#pricing" class="btn btn-primary">Start free trial</a>
          <a href="#features" class="btn btn-secondary">See how it works</a>
        </div>
        <p class="hero-note">No credit card required · Free 14-day trial</p>
      </div>

      <div class="hero-visual">
        <div class="hero-visual-inner">Product preview / dashboard screenshot</div>
      </div>
    </section>
  `;
}
