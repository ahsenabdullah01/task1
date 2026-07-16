// CTA component — final conversion push before the footer.
function renderCta() {
  const root = document.getElementById('cta-root');

  root.innerHTML = `
    <section class="cta container">
      <h2>Ready to automate your workflow?</h2>
      <p>Join thousands of teams saving hours every week with Nexora.</p>
      <div class="cta-actions">
        <a href="#" class="btn btn-primary">Start free trial</a>
        <a href="#" class="btn btn-secondary">Talk to sales</a>
      </div>
    </section>
  `;
}
