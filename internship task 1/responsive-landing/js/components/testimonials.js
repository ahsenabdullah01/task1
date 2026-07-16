// Testimonials component — social proof cards.
function renderTestimonials() {
  const root = document.getElementById('testimonials-root');

  const reviews = [
    { name: 'Sara Khan', role: 'Ops Lead, Vertex', text: 'Nexora cut our manual reporting time by 80%. It just works.', initials: 'SK' },
    { name: 'Daniyal Raza', role: 'Founder, Fluxora', text: 'We replaced four different tools with one Nexora workflow.', initials: 'DR' },
    { name: 'Emily Chen', role: 'PM, Northwind', text: 'The no-code builder means our whole team can ship automations, not just engineers.', initials: 'EC' },
  ];

  root.innerHTML = `
    <section class="section container" id="testimonials">
      <div class="section-header">
        <span class="eyebrow">Testimonials</span>
        <h2>Loved by teams everywhere</h2>
        <p>Don't just take our word for it.</p>
      </div>

      <div class="testimonials-grid">
        ${reviews.map(r => `
          <div class="testimonial-card">
            <p>"${r.text}"</p>
            <div class="testimonial-author">
              <div class="avatar">${r.initials}</div>
              <div>
                <div class="author-name">${r.name}</div>
                <div class="author-role">${r.role}</div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </section>
  `;
}
