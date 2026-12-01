(() => {
  const qs = (s, root=document) => root.querySelector(s);
  const qsa = (s, root=document) => [...root.querySelectorAll(s)];
  document.addEventListener('DOMContentLoaded', () => {
    window.lucide?.createIcons();
    qsa('.comparison-table').forEach(table => {
      const labels = qsa('thead th', table).map(cell => cell.textContent.trim());
      qsa('tbody tr', table).forEach(row => qsa('td', row).forEach((cell, index) => {
        if (labels[index]) cell.dataset.label = labels[index];
      }));
    });
    qsa('[data-accordion] .faq-question').forEach(button => button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      const open = item.classList.toggle('open');
      button.setAttribute('aria-expanded', String(open));
      const icon = button.querySelector('[data-lucide]');
      if (icon) icon.setAttribute('data-lucide', open ? 'minus' : 'plus');
      window.lucide?.createIcons();
    }));
    qsa('[data-image-modal]').forEach(trigger => trigger.addEventListener('click', () => {
      const modal = qs('.image-modal'); const image = qs('img', modal || document);
      if (!modal || !image) return;
      image.src = trigger.dataset.imageModal;
      modal.classList.add('open'); modal.setAttribute('aria-hidden','false'); document.body.classList.add('modal-open');
    }));
    const modal = qs('.image-modal');
    const closeModal = () => { modal?.classList.remove('open'); modal?.setAttribute('aria-hidden','true'); document.body.classList.remove('modal-open'); };
    qs('.modal-close', modal || document)?.addEventListener('click', closeModal);
    modal?.addEventListener('click', event => { if (event.target === modal) closeModal(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeModal(); });
    const loginForm = qs('[data-login-form]');
    loginForm?.addEventListener('submit', event => {
      event.preventDefault();
      const status = qs('[data-login-status]');
      status.textContent = 'Website sign-in is not connected to the FinMart application yet. Use the Live Demo Dashboard link below to open the running application.';
      status.className = 'form-status show info';
    });
    const featureFilters = qsa('[data-filter]');
    featureFilters.forEach(button => button.addEventListener('click', () => {
      featureFilters.forEach(item => item.classList.toggle('active', item === button));
      const filter = button.dataset.filter;
      qsa('[data-feature-category]').forEach(card => card.hidden = !(filter === 'all' || card.dataset.featureCategory === filter));
    }));
    qsa('[data-demo-tab]').forEach(button => button.addEventListener('click', () => {
      qsa('[data-demo-tab]').forEach(tab => { const active = tab === button; tab.classList.toggle('active', active); tab.setAttribute('aria-pressed', String(active)); });
      const caption = qs('[data-demo-caption]'); if (caption) caption.textContent = button.dataset.label || 'Product overview';
      const description = qs('[data-demo-note]'); if (description) description.textContent = button.dataset.detail || 'Request a guided demonstration to review this workflow in the running application.';
    }));
    qsa('[data-enquiry-form]').forEach(form => form.addEventListener('submit', async event => {
      event.preventDefault();
      const status = qs('.form-status', form.parentElement) || qs('.form-status');
      const button = qs('[type="submit"]', form);
      const config = window.FINMART_CONFIG || {};
      const values = Object.fromEntries(new FormData(form).entries());
      if (!form.reportValidity()) return;
      if (button) { button.disabled = true; button.textContent = 'Preparing enquiry…'; }
      try {
        if (config.enquiryEndpoint) {
          const response = await fetch(config.enquiryEndpoint, {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(values)});
          if (!response.ok) throw new Error('The enquiry service could not accept your request. Please try WhatsApp or email.');
          if (status) { status.textContent = 'Thank you. Your enquiry has been submitted.'; status.className='form-status show success'; }
        } else {
          const email = config.contactEmail || 'kisakyepaul73@gmail.com';
          const subject = encodeURIComponent(values.intent === 'subscription' ? `FinMart subscription enquiry – ${values.plan || 'Plan to discuss'}` : 'FinMart website enquiry');
          const body = encodeURIComponent(Object.entries(values).map(([key,value]) => `${key}: ${value}`).join('\n'));
          if (status) { status.textContent = 'Your email application will open with the enquiry details filled in. Review the message and press Send to complete your enquiry. This website has not stored or sent the form automatically.'; status.className='form-status show info'; }
          window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
        }
      } catch (error) {
        if (status) { status.textContent = error.message || 'Unable to submit the enquiry. Please contact us directly.'; status.className='form-status show error'; }
      } finally { if (button) { button.disabled = false; button.textContent = button.dataset.label || 'Send Enquiry'; } }
    }));
    const params = new URLSearchParams(location.search);
    const plan = params.get('plan'); const billing = params.get('billing'); const intent = params.get('intent');
    if (plan && qs('[name="plan"]')) qs('[name="plan"]').value = plan;
    if (billing && qs('[name="billing"]')) qs('[name="billing"]').value = billing;
    if (intent && qs('[name="intent"]')) qs('[name="intent"]').value = intent;
    if (plan && qs('[data-selected-plan]')) qs('[data-selected-plan]').textContent = `${plan} plan${billing ? ` · ${billing}` : ''}`;
    qsa('[data-current-year]').forEach(node => node.textContent = new Date().getFullYear());
  });
})();
