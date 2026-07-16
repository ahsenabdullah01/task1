// main.js — mounts every component once the DOM is ready.
// Each component owns its own root element and renders itself independently,
// so sections can be reordered, removed, or reused without touching this file's logic.
document.addEventListener('DOMContentLoaded', () => {
  renderNavbar();
  renderHero();
  renderLogos();
  renderFeatures();
  renderPricing();
  renderTestimonials();
  renderCta();
  renderFooter();
});
