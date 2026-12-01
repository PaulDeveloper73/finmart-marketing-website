(() => {
  const DEMO_URL = 'https://pauldeveloper73.github.io/finmart-supermarket/';
  const cfg = window.FINMART_CONFIG || {};
  const page = document.body.dataset.page || location.pathname.split('/').pop() || 'index';
  const icon = name => `<i data-lucide="${name}" aria-hidden="true"></i>`;
  const logo = `<a class="brand" href="index.html" aria-label="FinMart home"><span class="brand-symbol"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M7 12h8l6 31h30l7-23H19M25 24h23M29 31h15M32 16l8-7 8 7" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="26" cy="52" r="4" fill="currentColor"/><circle cx="49" cy="52" r="4" fill="currentColor"/></svg></span><span class="brand-copy"><strong>FinMart</strong><span>Supermarket</span><small>Shop Smart. Live Better.</small></span></a>`;
  const nav = [
    ['Home','index.html','index'], ['Pricing','pricing.html','pricing'], ['About','about.html','about'],
    ['Testimonials','testimonials.html','testimonials'], ['FAQ','faq.html','faq'], ['Contact','contact.html','contact']
  ];
  const navHtml = nav.map(([label, href, key]) => `<a href="${href}" class="${page===key?'active':''}">${label}</a>`).join('');
  const header = `<header class="site-header"><div class="nav-shell"><a class="brand" href="index.html" aria-label="FinMart home"><span class="brand-symbol"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M7 12h8l6 31h30l7-23H19M25 24h23M29 31h15M32 16l8-7 8 7" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="26" cy="52" r="4" fill="currentColor"/><circle cx="49" cy="52" r="4" fill="currentColor"/></svg></span><span class="brand-copy"><strong>FinMart</strong><span>Supermarket</span><small>Shop Smart. Live Better.</small></span></a><button class="nav-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="primary-nav" type="button"><span></span><span></span><span></span></button><nav class="primary-nav" id="primary-nav" aria-label="Main navigation"><a href="index.html" class="${page==='index'?'active':''}">Home</a><div class="nav-dropdown"><button type="button" aria-expanded="false" class="${page==='features'||page==='how-it-works'?'active':''}">Features ${icon('chevron-down')}</button><div class="dropdown-menu"><a href="features.html">All Features</a><a href="features.html#pos">POS &amp; Sales</a><a href="features.html#inventory">Inventory</a><a href="features.html#purchasing">Purchasing</a><a href="features.html#reports">Reports &amp; Analytics</a><a href="how-it-works.html">How It Works</a></div></div><a href="pricing.html" class="${page==='pricing'?'active':''}">Pricing</a><a href="about.html" class="${page==='about'?'active':''}">About</a><a href="testimonials.html" class="${page==='testimonials'?'active':''}">Testimonials</a><a href="faq.html" class="${page==='faq'?'active':''}">FAQ</a><a href="contact.html" class="${page==='contact'?'active':''}">Contact</a><div class="mobile-nav-actions"><a class="btn btn-outline light-outline" href="login.html">Login</a><a class="btn btn-outline light-outline" href="${DEMO_URL}" target="_blank" rel="noopener">Live Demo ${icon('external-link')}</a><a class="btn btn-yellow" href="get-started.html">Get Started ${icon('arrow-right')}</a></div></nav><div class="nav-actions"><a class="login-link" href="login.html">Login</a><a class="btn btn-outline light-outline" href="${DEMO_URL}" target="_blank" rel="noopener">${icon('headset')} Live Demo</a><a class="btn btn-yellow" href="get-started.html">Get Started ${icon('arrow-right')}</a></div></div></header>`;
  const footer = `<footer class="site-footer"><div class="footer-main"><div class="footer-brand-col">${logo}<p>Manage smarter, sell faster and grow with a connected supermarket management experience designed around everyday retail operations.</p><a class="btn btn-yellow" href="get-started.html">Get Started ${icon('arrow-right')}</a></div><div class="footer-col"><h3>Product</h3><a href="features.html">All Features</a><a href="features.html#pos">POS &amp; Sales</a><a href="features.html#inventory">Inventory Management</a><a href="features.html#purchasing">Purchasing</a><a href="features.html#reports">Reports &amp; Analytics</a><a href="pricing.html">Pricing Plans</a></div><div class="footer-col"><h3>Explore</h3><a href="how-it-works.html">How It Works</a><a href="about.html">About FinMart</a><a href="testimonials.html">Testimonials</a><a href="faq.html">Frequently Asked Questions</a><a href="support.html">Help &amp; Support</a><a href="contact.html">Contact Us</a></div><div class="footer-col"><h3>Get in touch</h3><a href="mailto:${cfg.contactEmail || 'kisakyepaul73@gmail.com'}">${cfg.contactEmail || 'kisakyepaul73@gmail.com'}</a><a href="https://wa.me/${cfg.whatsappNumber || '256774185964'}" target="_blank" rel="noopener">WhatsApp: +256 774 185 964</a><a href="${DEMO_URL}" target="_blank" rel="noopener">Live Demo Dashboard ${icon('external-link')}</a><a href="login.html">Customer Login</a><a href="privacy.html">Privacy Notice</a><a href="terms.html">Terms &amp; Conditions</a></div></div><div class="footer-bottom"><span>© <span id="year"></span> FinMart Supermarket Management System. All rights reserved.</span><span>Developed by <a href="${cfg.portfolioUrl || 'https://pauldeveloper73.github.io/Kisakye-Paul-Elite-Portifolio/'}" target="_blank" rel="noopener">Kisakye Paul</a> · Built for a better retail experience.</span></div></footer><a class="whatsapp-float" href="https://wa.me/${cfg.whatsappNumber || '256774185964'}?text=${encodeURIComponent('Hello, I would like to learn more about FinMart Supermarket Management System.')}" target="_blank" rel="noopener" aria-label="Chat with FinMart on WhatsApp">${icon('message-circle')}</a><button class="back-top" type="button" aria-label="Back to top">${icon('arrow-up')}</button>`;
  document.getElementById('site-header')?.insertAdjacentHTML('afterbegin', header);
  document.getElementById('site-footer')?.insertAdjacentHTML('afterbegin', footer);
  document.getElementById('year')?.append(String(new Date().getFullYear()));
  const toggle = document.querySelector('.nav-toggle');
  const navEl = document.querySelector('.primary-nav');
  toggle?.addEventListener('click', () => {
    const open = navEl.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    toggle.classList.toggle('open', open);
  });
  document.querySelectorAll('.nav-dropdown > button').forEach(button => button.addEventListener('click', () => {
    const parent = button.closest('.nav-dropdown');
    const open = parent.classList.toggle('open');
    button.setAttribute('aria-expanded', String(open));
  }));
  document.querySelectorAll('.primary-nav a').forEach(link => link.addEventListener('click', () => {
    navEl?.classList.remove('open'); toggle?.classList.remove('open'); toggle?.setAttribute('aria-expanded','false');
  }));
  const topButton = document.querySelector('.back-top');
  window.addEventListener('scroll', () => topButton?.classList.toggle('show', window.scrollY > 500), {passive:true});
  topButton?.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));
  window.lucide?.createIcons();
})();
