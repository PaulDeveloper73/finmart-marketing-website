(() => {
  const plans = {
    starter:{monthly:59000,annual:590000},
    growth:{monthly:119000,annual:1190000},
    business:{monthly:249000,annual:2490000},
    enterprise:{monthly:null,annual:null}
  };
  const fmt = value => value == null ? 'Custom' : `UGX ${new Intl.NumberFormat('en-UG').format(value)}`;
  function setPeriod(period) {
    document.querySelectorAll('[data-billing]').forEach(button => {
      const active = button.dataset.billing === period;
      button.classList.toggle('active', active); button.setAttribute('aria-pressed', String(active));
    });
    document.querySelectorAll('[data-price-plan]').forEach(node => {
      const plan = plans[node.dataset.pricePlan]; if (plan) node.textContent = fmt(plan[period]);
    });
    document.querySelectorAll('[data-period]').forEach(node => node.textContent = period === 'annual' ? 'per year' : 'per month');
    document.querySelectorAll('[data-price-savings]').forEach(node => node.textContent = period === 'annual' ? 'Annual billing · 10 monthly payments' : 'Flexible monthly billing');
    document.querySelectorAll('[data-plan-link]').forEach(link => {
      const url = new URL(link.getAttribute('href'), location.href);
      url.searchParams.set('plan', link.dataset.planLink); url.searchParams.set('billing', period);
      link.href = `${url.pathname.split('/').pop()}${url.search}${url.hash}`;
    });
    document.querySelectorAll('[data-plan-billing]').forEach(select => select.value = period);
  }
  document.querySelectorAll('[data-billing]').forEach(button => button.addEventListener('click', () => setPeriod(button.dataset.billing)));
  setPeriod('monthly');
})();
