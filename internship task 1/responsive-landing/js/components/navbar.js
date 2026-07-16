// Navbar component — sticky nav with a mobile hamburger toggle.
function renderNavbar() {
  const root = document.getElementById('navbar-root');

  root.innerHTML = `
    <header class="navbar">
      <div class="navbar-inner">
        <a href="#" class="logo">
          <span class="logo-mark">N</span>
          Nexora
        </a>

        <nav class="nav-links">
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#testimonials">Reviews</a>
        </nav>

        <div class="nav-actions">
          <a href="#" class="btn btn-secondary">Log in</a>
          <a href="#" class="btn btn-primary">Get started</a>
        </div>

        <button class="nav-toggle" id="navToggle" aria-label="Toggle menu">
          <span></span><span></span><span></span>
        </button>
      </div>

      <div class="mobile-menu" id="mobileMenu">
        <a href="#features">Features</a>
        <a href="#pricing">Pricing</a>
        <a href="#testimonials">Reviews</a>
        <a href="#" class="btn btn-secondary btn-block">Log in</a>
        <a href="#" class="btn btn-primary btn-block">Get started</a>
      </div>
    </header>
  `;

  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('mobileMenu');
  toggle.addEventListener('click', () => {
    menu.classList.toggle('open');
  });
}
