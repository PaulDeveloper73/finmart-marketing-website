(() => {
  const fmt = value => `UGX ${new Intl.NumberFormat('en-UG',{maximumFractionDigits:0}).format(Math.max(0,Math.round(value||0)))}`;
  const get = id => Number(document.getElementById(id)?.value || 0);
  function calculate() {
    const daily = get('daily-sales');
    const days = Math.min(31, Math.max(1, get('days-month')));
    const losses = get('losses');
    const monthly = daily * days;
    const yearly = monthly * 12;
    const annualLoss = losses * 12;
    const el = id => document.getElementById(id);
    if (el('roi-monthly')) el('roi-monthly').textContent = fmt(monthly);
    if (el('roi-annual')) el('roi-annual').textContent = fmt(yearly);
    if (el('roi-loss')) el('roi-loss').textContent = fmt(losses);
    if (el('roi-loss-year')) el('roi-loss-year').textContent = fmt(annualLoss);
    if (el('roi-context')) el('roi-context').textContent = `Based on ${days} operating days per month and the values you entered. These are planning figures, not a profit or savings forecast.`;
  }
  document.querySelectorAll('#daily-sales,#days-month,#losses').forEach(input => input.addEventListener('input',calculate));
  calculate();
})();
