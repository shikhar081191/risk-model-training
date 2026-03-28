// ================================================================
// charts.js — interactive charts for Modules 1 and 2
// Called from app.js loadModule() after DOM is ready
// ================================================================


/* ==========================================================================
   MODULE 1 — Compound Growth Explorer
   ========================================================================== */

function initModule1Chart() {
  const ctx = document.getElementById('m1-chart');
  if (!ctx) return;

  const chart = new Chart(ctx.getContext('2d'), {
    type: 'line',
    data: {
      labels: [],
      datasets: [
        {
          label: 'Compound growth',
          data: [],
          borderColor: '#2563eb',
          backgroundColor: 'rgba(37,99,235,0.07)',
          borderWidth: 2.5,
          fill: true,
          tension: 0.3,
          pointRadius: 0,
          pointHoverRadius: 5,
        },
        {
          label: 'Simple interest',
          data: [],
          borderColor: '#94a3b8',
          borderWidth: 1.5,
          borderDash: [5, 4],
          fill: false,
          tension: 0,
          pointRadius: 0,
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            title: ctx => 'Year ' + ctx[0].label,
            label: ctx => ctx.dataset.label + ': £' + Math.round(ctx.parsed.y).toLocaleString()
          }
        }
      },
      scales: {
        x: {
          title: { display: true, text: 'Year' },
          ticks: { maxTicksLimit: 10 },
          grid: { color: 'rgba(0,0,0,0.04)' }
        },
        y: {
          title: { display: true, text: 'Value (£)' },
          ticks: { callback: v => '£' + v.toLocaleString() },
          grid: { color: 'rgba(0,0,0,0.04)' }
        }
      }
    }
  });

  function update() {
    const principal = parseFloat(document.getElementById('m1-principal')?.value || 1000);
    const rate      = parseFloat(document.getElementById('m1-rate')?.value || 5) / 100;
    const years     = parseInt(document.getElementById('m1-years')?.value || 10);

    const labels       = Array.from({ length: years + 1 }, (_, i) => i);
    const compoundData = labels.map(y => parseFloat((principal * Math.pow(1 + rate, y)).toFixed(2)));
    const simpleData   = labels.map(y => parseFloat((principal * (1 + rate * y)).toFixed(2)));

    const fv              = compoundData[years];
    const compoundInterest = fv - principal;
    const simpleInterest   = principal * rate * years;
    const interestOnInterest = compoundInterest - simpleInterest;

    chart.data.labels           = labels;
    chart.data.datasets[0].data = compoundData;
    chart.data.datasets[1].data = simpleData;
    chart.update('none');

    const setEl = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setEl('m1-principal-val', '£' + principal.toLocaleString());
    setEl('m1-rate-val',      (rate * 100).toFixed(1) + '%');
    setEl('m1-years-val',     years + (years === 1 ? ' yr' : ' yrs'));
    setEl('m1-fv',            '£' + Math.round(fv).toLocaleString());
    setEl('m1-total-interest','£' + Math.round(compoundInterest).toLocaleString());
    setEl('m1-ioi',           '£' + Math.round(interestOnInterest).toLocaleString());

    const insight = document.getElementById('m1-insight');
    if (insight) {
      const ratio = (fv / principal).toFixed(2);
      insight.textContent = `£${principal.toLocaleString()} invested at ${(rate*100).toFixed(1)}% for ${years} years grows to £${Math.round(fv).toLocaleString()} — a ${ratio}× multiple. `
        + (interestOnInterest > 1
          ? `£${Math.round(interestOnInterest).toLocaleString()} of that is "interest on interest" — the compound effect that simple interest misses.`
          : `At this horizon the compound effect is small, but it accelerates significantly over longer periods.`);
    }
  }

  ['m1-principal', 'm1-rate', 'm1-years'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', update);
  });

  update();
}


/* ==========================================================================
   MODULE 2 — Bond Pricing Calculator
   ========================================================================== */

function initModule2Chart() {
  const ctx = document.getElementById('m2-chart');
  if (!ctx) return;

  function calcBondPrice(couponPct, yieldPct, maturity) {
    const c = couponPct / 100 * 1000;
    const r = yieldPct / 100;
    let pv = 0;
    for (let t = 1; t <= maturity; t++) pv += c / Math.pow(1 + r, t);
    pv += 1000 / Math.pow(1 + r, maturity);
    return pv;
  }

  const chart = new Chart(ctx.getContext('2d'), {
    type: 'bar',
    data: {
      labels: ['Par value (£1,000)', 'Bond price'],
      datasets: [{
        data: [1000, 1000],
        backgroundColor: ['rgba(100,116,139,0.15)', 'rgba(37,99,235,0.7)'],
        borderColor:     ['#94a3b8', '#2563eb'],
        borderWidth: 1.5,
        borderRadius: 6,
        barThickness: 44,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: 'y',
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: ctx => '£' + ctx.parsed.x.toFixed(2) } }
      },
      scales: {
        x: {
          title: { display: true, text: 'Price (£)' },
          ticks: { callback: v => '£' + v.toFixed(0) },
          grid: { color: 'rgba(0,0,0,0.04)' }
        },
        y: { grid: { display: false } }
      }
    }
  });

  function update() {
    const coupon   = parseFloat(document.getElementById('m2-coupon')?.value   || 5);
    const yield_   = parseFloat(document.getElementById('m2-yield')?.value    || 5);
    const maturity = parseInt(document.getElementById('m2-maturity')?.value   || 5);

    const price = calcBondPrice(coupon, yield_, maturity);
    const diff  = price - 1000;
    const diffPct = (diff / 1000 * 100);

    const setEl = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setEl('m2-coupon-val',   coupon.toFixed(1) + '%');
    setEl('m2-yield-val',    yield_.toFixed(1) + '%');
    setEl('m2-maturity-val', maturity + (maturity === 1 ? ' yr' : ' yrs'));
    setEl('m2-price',        '£' + price.toFixed(2));

    // status line
    const statusEl = document.getElementById('m2-status');
    if (statusEl) {
      if (Math.abs(diff) < 0.05) {
        statusEl.textContent = 'At par — coupon equals yield';
        statusEl.style.color = '#64748b';
      } else if (diff > 0) {
        statusEl.textContent = `+£${diff.toFixed(2)} premium  (${diffPct.toFixed(1)}%) — coupon exceeds yield`;
        statusEl.style.color = '#16a34a';
      } else {
        statusEl.textContent = `−£${Math.abs(diff).toFixed(2)} discount  (${Math.abs(diffPct).toFixed(1)}%) — yield exceeds coupon`;
        statusEl.style.color = '#dc2626';
      }
    }

    // chart colour
    let barColour, barBorder;
    if (Math.abs(diff) < 0.05) {
      barColour = 'rgba(100,116,139,0.55)'; barBorder = '#64748b';
    } else if (diff > 0) {
      barColour = 'rgba(22,163,74,0.65)';   barBorder = '#16a34a';
    } else {
      barColour = 'rgba(220,38,38,0.65)';   barBorder = '#dc2626';
    }
    chart.data.datasets[0].data             = [1000, price];
    chart.data.datasets[0].backgroundColor  = ['rgba(100,116,139,0.12)', barColour];
    chart.data.datasets[0].borderColor      = ['#94a3b8', barBorder];
    chart.update('none');

    // insight
    const insight = document.getElementById('m2-insight');
    if (insight) {
      if (Math.abs(diff) < 0.05) {
        insight.textContent = `Coupon rate equals yield — the bond prices exactly at par (£1,000). This is the break-even point of the price/yield relationship.`;
      } else if (diff > 0) {
        insight.textContent = `The coupon rate (${coupon}%) exceeds the market yield (${yield_}%), so this bond pays above-market cash flows. Investors pay a premium to own it. `
          + `Try increasing the yield above the coupon to see the price fall below par.`;
      } else {
        insight.textContent = `The market yield (${yield_}%) exceeds the coupon rate (${coupon}%), so investors only buy at a discount. The extra return comes from price appreciation as the bond converges to par at maturity. `
          + `Try lowering the yield below the coupon to see the premium.`;
      }
    }
  }

  ['m2-coupon', 'm2-yield', 'm2-maturity'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', update);
  });

  update();
}
