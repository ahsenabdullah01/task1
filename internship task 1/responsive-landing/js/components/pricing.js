// Pricing component — 3-tier plan grid with a featured/highlighted plan.
function renderPricing() {
  const root = document.getElementById('pricing-root');

  const plans = [
    {
      name: 'Starter',
      price: '$0',
      period: '/mo',
      desc: 'For individuals trying Nexora out.',
      features: ['Up to 3 workflows', '1 team member', 'Community support'],
      featured: false,
    },
    {
      name: 'Pro',
      price: '$29',
      period: '/mo',
      desc: 'For growing teams that need more power.',
      features: ['Unlimited workflows', 'Up to 10 team members', 'Priority support', 'Advanced analytics'],
      featured: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      desc: 'For organizations with custom needs.',
      features: ['Unlimited everything', 'SSO & audit logs', 'Dedicated account manager'],
      featured: false,
    },
  ];

  root.innerHTML = `
    <section class="section container" id="pricing">
      <div class="section-header">
        <span class="eyebrow">Pricing</span>
        <h2>Simple, transparent pricing</h2>
        <p>Start free. Upgrade when your team is ready to scale.</p>
      </div>

      <div class="pricing-grid">
        ${plans.map(p => `
          <div class="price-card ${p.featured ? 'featured' : ''}">
            ${p.featured ? '<span class="price-badge">Most popular</span>' : ''}
            <h3>${p.name}</h3>
            <div class="price-amount">${p.price}<span>${p.period}</span></div>
            <p>${p.desc}</p>
            <ul class="price-features">
              ${p.features.map(f => `<li>${f}</li>`).join('')}
            </ul>
            <a href="#" class="btn ${p.featured ? 'btn-primary' : 'btn-secondary'} btn-block">
              ${p.name === 'Enterprise' ? 'Contact sales' : 'Get started'}
            </a>
          </div>
        `).join('')}
      </div>
    </section>
  `;
}
