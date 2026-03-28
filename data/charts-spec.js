/*
 * CHARTS SPECIFICATION FILE
 * Risk Model Training Website
 *
 * This file contains:
 * 1. Complete chart implementations for all 8 interactive modules
 * 2. Demo mode toggle (bypasses quiz gates)
 * 3. Skip quiz option on every module
 *
 * HOW TO USE THIS FILE:
 * - Add this file to /data/charts-spec.js
 * - Load Chart.js from CDN in course.html: <script src="https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.js"></script>
 * - Call initModuleChart(moduleId) after each module's HTML is loaded into the DOM
 * - Call initDemoMode() on page load
 * - Call initQuizSkip() after each quiz is rendered
 */


/* ==========================================================================
   DEMO MODE — bypasses all quiz gates
   ========================================================================== */

/*
Add this HTML to the sidebar or top navigation in course.html:

<div class="demo-mode-toggle" style="padding: 12px 16px; border-top: 1px solid rgba(255,255,255,0.1); margin-top: auto;">
  <label style="display:flex; align-items:center; gap:10px; cursor:pointer; font-size:13px; color:rgba(255,255,255,0.7);">
    <div class="toggle-track" id="demo-toggle-track" style="position:relative; width:36px; height:20px; background:rgba(255,255,255,0.2); border-radius:10px; transition:background 0.2s; flex-shrink:0;">
      <input type="checkbox" id="demo-mode-checkbox" style="position:absolute; opacity:0; width:100%; height:100%; cursor:pointer; margin:0; z-index:1;">
      <span id="demo-thumb" style="position:absolute; top:2px; left:2px; width:16px; height:16px; background:#fff; border-radius:50%; transition:transform 0.2s; pointer-events:none;"></span>
    </div>
    Demo mode
  </label>
  <div style="font-size:11px; color:rgba(255,255,255,0.4); margin-top:4px;">Skip quizzes to browse freely</div>
</div>
*/

function initDemoMode() {
  const checkbox = document.getElementById('demo-mode-checkbox');
  const track = document.getElementById('demo-toggle-track');
  const thumb = document.getElementById('demo-thumb');
  if (!checkbox) return;

  // Restore state from localStorage
  const isDemoMode = localStorage.getItem('demoMode') === 'true';
  checkbox.checked = isDemoMode;
  if (isDemoMode) {
    track.style.background = '#2563eb';
    thumb.style.transform = 'translateX(16px)';
    unlockAllModules();
  }

  checkbox.addEventListener('change', function() {
    const enabled = this.checked;
    localStorage.setItem('demoMode', enabled);
    track.style.background = enabled ? '#2563eb' : 'rgba(255,255,255,0.2)';
    thumb.style.transform = enabled ? 'translateX(16px)' : 'translateX(0)';
    if (enabled) {
      unlockAllModules();
      showDemoModeToast();
    } else {
      hideDemoModeToast();
    }
  });
}

function unlockAllModules() {
  for (let i = 1; i <= 10; i++) {
    localStorage.setItem(`module_${i}_complete`, 'true');
  }
  // Refresh sidebar completion indicators if function exists
  if (typeof refreshSidebarStatus === 'function') refreshSidebarStatus();
}

function showDemoModeToast() {
  let toast = document.getElementById('demo-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'demo-toast';
    toast.style.cssText = 'position:fixed; bottom:20px; left:50%; transform:translateX(-50%); background:#1e40af; color:#fff; padding:10px 20px; border-radius:8px; font-size:13px; z-index:9999;';
    toast.textContent = 'Demo mode on — all modules unlocked';
    document.body.appendChild(toast);
  }
  toast.style.display = 'block';
  setTimeout(() => { if (toast) toast.style.display = 'none'; }, 3000);
}

function hideDemoModeToast() {
  const toast = document.getElementById('demo-toast');
  if (toast) toast.style.display = 'none';
}

function isDemoMode() {
  return localStorage.getItem('demoMode') === 'true';
}


/* ==========================================================================
   SKIP QUIZ BUTTON — add to every module quiz section
   ========================================================================== */

/*
After rendering each module's quiz, call addSkipButton(moduleId).
This adds a "Skip & continue" link below the quiz that marks the module
complete without requiring a passing score.

The quiz container in each module HTML should have id="quiz-container-{moduleId}"
e.g. id="quiz-container-1" for module 1.
*/

function addSkipButton(moduleId) {
  const container = document.getElementById(`quiz-container-${moduleId}`);
  if (!container) return;

  // Don't add duplicate
  if (document.getElementById(`skip-btn-${moduleId}`)) return;

  const skipWrap = document.createElement('div');
  skipWrap.style.cssText = 'text-align:center; margin-top:12px; padding-top:12px; border-top:1px solid #e5e7eb;';
  skipWrap.innerHTML = `
    <button id="skip-btn-${moduleId}"
      onclick="skipQuiz(${moduleId})"
      style="background:none; border:none; color:#9ca3af; font-size:13px; cursor:pointer; text-decoration:underline; padding:4px 8px;">
      Skip quiz and continue to next module
    </button>`;
  container.appendChild(skipWrap);
}

function skipQuiz(moduleId) {
  localStorage.setItem(`module_${moduleId}_complete`, 'true');
  if (typeof refreshSidebarStatus === 'function') refreshSidebarStatus();
  // Navigate to next module
  const nextId = moduleId + 1;
  if (nextId <= 10) {
    if (typeof loadModule === 'function') loadModule(nextId);
  } else {
    if (typeof loadEvaluation === 'function') loadEvaluation();
  }
}


/* ==========================================================================
   CHART INITIALISATION ROUTER
   Call this after each module loads: initModuleChart(moduleId)
   ========================================================================== */

function initModuleChart(moduleId) {
  // Destroy any existing Chart.js instances to avoid canvas reuse errors
  Object.keys(Chart.instances || {}).forEach(key => {
    try { Chart.instances[key].destroy(); } catch(e) {}
  });

  switch(parseInt(moduleId)) {
    case 3:  initModule3Charts(); break;
    case 4:  initModule4Diagram(); break;
    case 5:  initModule5Diagram(); break;
    case 6:  initModule6Chart(); break;
    case 7:  initModule7Chart(); break;
    case 8:  initModule8Chart(); break;
    case 9:  initModule9Calculator(); break;
    case 10: initModule10StressTool(); break;
  }
}


/* ==========================================================================
   MODULE 3 — Price/Yield Curve + Cash Flow Chart
   ========================================================================== */

/*
Add this HTML to modules/module3.html where the charts should appear:

<div class="chart-section">
  <h3 class="chart-title">Price vs yield: the curve and duration approximation</h3>
  <div class="chart-controls">
    <label class="ctrl-label">Yield</label>
    <input type="range" id="m3-yield-slider" min="1" max="10" step="0.1" value="4">
    <span id="m3-yield-val">4.0%</span>
  </div>
  <div class="chart-metrics">
    <div class="metric-card"><div class="metric-label">Current yield</div><div class="metric-value" id="m3-yield-display">4.0%</div></div>
    <div class="metric-card"><div class="metric-label">Bond price</div><div class="metric-value" id="m3-price-display">£1,000</div></div>
    <div class="metric-card"><div class="metric-label">Duration error</div><div class="metric-value" id="m3-error-display">£0</div></div>
  </div>
  <div style="position:relative; height:280px;"><canvas id="m3-price-chart"></canvas></div>
  <div class="chart-legend">
    <span class="legend-item"><span class="legend-dot" style="background:#2563eb"></span>Actual price (convex curve)</span>
    <span class="legend-item"><span class="legend-dot" style="background:#dc2626; opacity:0.7;"></span>Duration approximation (tangent line)</span>
    <span class="legend-item"><span class="legend-dot" style="background:#16a34a"></span>Current position</span>
  </div>
</div>

<div class="chart-section" style="margin-top:2rem;">
  <h3 class="chart-title">Cash flow timeline: present value weights (5-year 4% bond)</h3>
  <div style="position:relative; height:240px;"><canvas id="m3-cashflow-chart"></canvas></div>
  <div class="chart-legend">
    <span class="legend-item"><span class="legend-dot" style="background:#2563eb"></span>Coupon PV</span>
    <span class="legend-item"><span class="legend-dot" style="background:#dc2626"></span>Principal PV</span>
  </div>
</div>
*/

function initModule3Charts() {
  const COUPON = 40, FACE = 1000, N = 5;

  function bondPrice(r) {
    let pv = 0;
    for (let t = 1; t <= N; t++) pv += COUPON / Math.pow(1 + r, t);
    pv += FACE / Math.pow(1 + r, N);
    return pv;
  }

  function macDuration(r) {
    const price = bondPrice(r);
    let num = 0;
    for (let t = 1; t <= N; t++) num += t * (COUPON / Math.pow(1 + r, t));
    num += N * (FACE / Math.pow(1 + r, N));
    return num / price;
  }

  // Build data arrays
  const yields = [], prices = [];
  for (let y = 1; y <= 10; y += 0.1) {
    yields.push(parseFloat(y.toFixed(1)));
    prices.push(parseFloat(bondPrice(y / 100).toFixed(2)));
  }

  function tangentLine(r0) {
    const p0 = bondPrice(r0);
    const d = macDuration(r0) / (1 + r0);
    return yields.map(y => parseFloat((p0 - d * p0 * (y / 100 - r0)).toFixed(2)));
  }

  // Price/yield chart
  const ctx1 = document.getElementById('m3-price-chart');
  if (!ctx1) return;

  const chart1 = new Chart(ctx1.getContext('2d'), {
    type: 'line',
    data: {
      labels: yields,
      datasets: [
        { label: 'Actual price', data: prices, borderColor: '#2563eb', borderWidth: 2, pointRadius: 0, tension: 0.4 },
        { label: 'Duration approx', data: tangentLine(0.04), borderColor: '#dc2626', borderWidth: 1.5, borderDash: [6, 4], pointRadius: 0, tension: 0 },
        { label: 'Current', data: yields.map(y => Math.abs(y - 4.0) < 0.06 ? bondPrice(0.04) : null), borderColor: '#16a34a', backgroundColor: '#16a34a', pointRadius: yields.map(y => Math.abs(y - 4.0) < 0.06 ? 6 : 0), showLine: false }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false }, tooltip: { callbacks: { title: ctx => 'Yield: ' + ctx[0].label + '%', label: ctx => ctx.dataset.label + ': £' + ctx.parsed.y.toFixed(0) }}},
      scales: {
        x: { title: { display: true, text: 'Yield (%)' }, ticks: { autoSkip: true, maxTicksLimit: 10 }, grid: { color: 'rgba(0,0,0,0.05)' }},
        y: { title: { display: true, text: 'Price (£)' }, ticks: { callback: v => '£' + v.toFixed(0) }, grid: { color: 'rgba(0,0,0,0.05)' }}
      }
    }
  });

  // Slider interaction
  const slider = document.getElementById('m3-yield-slider');
  if (slider) {
    slider.addEventListener('input', function() {
      const r = parseFloat(this.value) / 100;
      const p = bondPrice(r);
      const tl = tangentLine(r);
      const yIdx = yields.findIndex(y => Math.abs(y - r * 100) < 0.06);
      const durApprox = tl[yIdx] || p;
      chart1.data.datasets[1].data = tl;
      chart1.data.datasets[2].data = yields.map(y => Math.abs(y - r * 100) < 0.06 ? p : null);
      chart1.update('none');
      const yieldVal = document.getElementById('m3-yield-val');
      const yieldDisplay = document.getElementById('m3-yield-display');
      const priceDisplay = document.getElementById('m3-price-display');
      const errorDisplay = document.getElementById('m3-error-display');
      if (yieldVal) yieldVal.textContent = (r * 100).toFixed(1) + '%';
      if (yieldDisplay) yieldDisplay.textContent = (r * 100).toFixed(1) + '%';
      if (priceDisplay) priceDisplay.textContent = '£' + p.toFixed(0);
      if (errorDisplay) errorDisplay.textContent = '£' + Math.abs(p - durApprox).toFixed(1);
    });
  }

  // Cash flow chart
  const ctx2 = document.getElementById('m3-cashflow-chart');
  if (!ctx2) return;
  const r0 = 0.04;
  const pvCoupons = [1,2,3,4].map(t => parseFloat((COUPON / Math.pow(1 + r0, t)).toFixed(2)));
  const pvFinalCoupon = parseFloat((COUPON / Math.pow(1 + r0, 5)).toFixed(2));
  const pvPrincipal = parseFloat((FACE / Math.pow(1 + r0, 5)).toFixed(2));

  new Chart(ctx2.getContext('2d'), {
    type: 'bar',
    data: {
      labels: ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
      datasets: [
        { label: 'Coupon PV', data: [...pvCoupons, pvFinalCoupon], backgroundColor: '#2563eb99', borderColor: '#2563eb', borderWidth: 1, borderRadius: 3 },
        { label: 'Principal PV', data: [0, 0, 0, 0, pvPrincipal], backgroundColor: '#dc262699', borderColor: '#dc2626', borderWidth: 1, borderRadius: 3 }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => ctx.dataset.label + ': £' + ctx.parsed.y.toFixed(2) }}},
      scales: {
        x: { stacked: true, grid: { display: false }},
        y: { stacked: true, title: { display: true, text: 'Present value (£)' }, ticks: { callback: v => '£' + v.toFixed(0) }, grid: { color: 'rgba(0,0,0,0.05)' }}
      }
    }
  });
}


/* ==========================================================================
   MODULE 4 — Pricing Model as Risk Engine (SVG Diagram)
   ========================================================================== */

/*
Add this HTML to modules/module4.html:

<div class="chart-section" id="m4-diagram-container">
  <!-- SVG injected by initModule4Diagram() -->
</div>
*/

function initModule4Diagram() {
  const container = document.getElementById('m4-diagram-container');
  if (!container) return;
  container.innerHTML = `
    <svg width="100%" viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" style="font-family:system-ui,sans-serif;">
      <defs>
        <marker id="m4-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M2 1L8 5L2 9" fill="none" stroke="#6b7280" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </marker>
      </defs>
      <!-- Column headers -->
      <text x="120" y="28" text-anchor="middle" font-size="12" fill="#6b7280">Inputs</text>
      <text x="340" y="28" text-anchor="middle" font-size="12" fill="#6b7280">Engine</text>
      <text x="560" y="28" text-anchor="middle" font-size="12" fill="#6b7280">Outputs</text>
      <!-- Input: Yield curve -->
      <rect x="40" y="44" width="160" height="56" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="0.5"/>
      <text x="120" y="68" text-anchor="middle" font-size="13" font-weight="500" fill="#1e40af">Yield curve</text>
      <text x="120" y="86" text-anchor="middle" font-size="11" fill="#3b82f6">Rate at each maturity</text>
      <!-- Input: Bond terms -->
      <rect x="40" y="120" width="160" height="56" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="0.5"/>
      <text x="120" y="144" text-anchor="middle" font-size="13" font-weight="500" fill="#1e40af">Bond terms</text>
      <text x="120" y="162" text-anchor="middle" font-size="11" fill="#3b82f6">Coupon, maturity, face</text>
      <!-- Arrows to engine -->
      <line x1="200" y1="84" x2="258" y2="144" stroke="#6b7280" stroke-width="1" marker-end="url(#m4-arrow)"/>
      <line x1="200" y1="152" x2="258" y2="162" stroke="#6b7280" stroke-width="1" marker-end="url(#m4-arrow)"/>
      <!-- Engine -->
      <rect x="260" y="112" width="160" height="64" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="0.5"/>
      <text x="340" y="138" text-anchor="middle" font-size="13" font-weight="500" fill="#5b21b6">Pricing model</text>
      <text x="340" y="158" text-anchor="middle" font-size="11" fill="#7c3aed">Discount cash flows</text>
      <!-- Output: Bond price -->
      <rect x="480" y="44" width="160" height="56" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="0.5"/>
      <text x="560" y="68" text-anchor="middle" font-size="13" font-weight="500" fill="#14532d">Bond price</text>
      <text x="560" y="86" text-anchor="middle" font-size="11" fill="#16a34a">PV of cash flows today</text>
      <!-- Output: Sensitivities -->
      <rect x="480" y="120" width="160" height="56" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="0.5"/>
      <text x="560" y="144" text-anchor="middle" font-size="13" font-weight="500" fill="#14532d">Sensitivities</text>
      <text x="560" y="162" text-anchor="middle" font-size="11" fill="#16a34a">DV01, duration, KRDs</text>
      <!-- Output: Scenario P&L -->
      <rect x="480" y="196" width="160" height="56" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="0.5"/>
      <text x="560" y="220" text-anchor="middle" font-size="13" font-weight="500" fill="#14532d">Scenario P&amp;L</text>
      <text x="560" y="238" text-anchor="middle" font-size="11" fill="#16a34a">Price under shocked curve</text>
      <!-- Arrows from engine -->
      <line x1="420" y1="138" x2="478" y2="84" stroke="#6b7280" stroke-width="1" marker-end="url(#m4-arrow)"/>
      <line x1="420" y1="148" x2="478" y2="152" stroke="#6b7280" stroke-width="1" marker-end="url(#m4-arrow)"/>
      <line x1="420" y1="158" x2="478" y2="218" stroke="#6b7280" stroke-width="1" marker-end="url(#m4-arrow)"/>
    </svg>`;
}


/* ==========================================================================
   MODULE 5 — Risk Model Roadmap (SVG Diagram)
   ========================================================================== */

/*
Add this HTML to modules/module5.html:

<div class="chart-section" id="m5-diagram-container">
  <!-- SVG injected by initModule5Diagram() -->
</div>
*/

function initModule5Diagram() {
  const container = document.getElementById('m5-diagram-container');
  if (!container) return;
  container.innerHTML = `
    <svg width="100%" viewBox="0 0 680 360" xmlns="http://www.w3.org/2000/svg" style="font-family:system-ui,sans-serif;">
      <defs>
        <marker id="m5-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M2 1L8 5L2 9" fill="none" stroke="#6b7280" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </marker>
      </defs>
      <!-- Headers -->
      <text x="120" y="28" text-anchor="middle" font-size="12" fill="#6b7280">Piece 1 — Exposures</text>
      <text x="340" y="28" text-anchor="middle" font-size="12" fill="#6b7280">Piece 2 — Factor risk</text>
      <text x="560" y="28" text-anchor="middle" font-size="12" fill="#6b7280">Piece 3 — Portfolio risk</text>
      <!-- Piece 1 -->
      <rect x="40" y="44" width="160" height="56" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="0.5"/>
      <text x="120" y="68" text-anchor="middle" font-size="13" font-weight="500" fill="#1e40af">Factor exposures</text>
      <text x="120" y="86" text-anchor="middle" font-size="11" fill="#3b82f6">KRDs per instrument</text>
      <rect x="40" y="116" width="160" height="40" rx="6" fill="#f9fafb" stroke="#d1d5db" stroke-width="0.5"/>
      <text x="120" y="141" text-anchor="middle" font-size="11" fill="#6b7280">Module 6 — Factor model</text>
      <rect x="40" y="168" width="160" height="40" rx="6" fill="#f9fafb" stroke="#d1d5db" stroke-width="0.5"/>
      <text x="120" y="193" text-anchor="middle" font-size="11" fill="#6b7280">Module 7 — KRDs</text>
      <!-- Piece 2 -->
      <rect x="260" y="44" width="160" height="56" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="0.5"/>
      <text x="340" y="68" text-anchor="middle" font-size="13" font-weight="500" fill="#5b21b6">Covariance matrix</text>
      <text x="340" y="86" text-anchor="middle" font-size="11" fill="#7c3aed">Volatilities + correlations</text>
      <rect x="260" y="116" width="160" height="40" rx="6" fill="#f9fafb" stroke="#d1d5db" stroke-width="0.5"/>
      <text x="340" y="141" text-anchor="middle" font-size="11" fill="#6b7280">Module 8 — VaR derivation</text>
      <!-- Arrows into VaR -->
      <line x1="120" y1="100" x2="460" y2="230" stroke="#2563eb" stroke-width="1" stroke-opacity="0.5" marker-end="url(#m5-arrow)"/>
      <line x1="340" y1="100" x2="480" y2="230" stroke="#7c3aed" stroke-width="1" stroke-opacity="0.5" marker-end="url(#m5-arrow)"/>
      <!-- Piece 3 -->
      <rect x="480" y="218" width="160" height="56" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="0.5"/>
      <text x="560" y="242" text-anchor="middle" font-size="13" font-weight="500" fill="#14532d">Portfolio VaR</text>
      <text x="560" y="260" text-anchor="middle" font-size="11" fill="#16a34a">One number, full picture</text>
      <rect x="480" y="288" width="160" height="40" rx="6" fill="#f9fafb" stroke="#d1d5db" stroke-width="0.5"/>
      <text x="560" y="313" text-anchor="middle" font-size="11" fill="#6b7280">Module 9 — Full linkage</text>
      <!-- Formula row -->
      <rect x="40" y="230" width="380" height="44" rx="6" fill="none" stroke="#d1d5db" stroke-width="0.5" stroke-dasharray="4 3"/>
      <text x="230" y="250" text-anchor="middle" font-size="12" fill="#6b7280">VaR = f( exposures , covariance matrix )</text>
      <text x="230" y="266" text-anchor="middle" font-size="11" fill="#9ca3af">Modules 6 + 7 feed Module 8</text>
    </svg>`;
}


/* ==========================================================================
   MODULE 6 — Correlation and Diversification Explorer
   ========================================================================== */

/*
Add this HTML to modules/module6.html:

<div class="chart-section">
  <div class="chart-controls-grid">
    <div class="ctrl-row"><label class="ctrl-label">2yr exposure (£/bp)</label><input type="range" id="m6-e1" min="100" max="2000" step="50" value="500"><span class="ctrl-val" id="m6-e1-out">-£500</span></div>
    <div class="ctrl-row"><label class="ctrl-label">10yr exposure (£/bp)</label><input type="range" id="m6-e2" min="100" max="2000" step="50" value="1200"><span class="ctrl-val" id="m6-e2-out">-£1,200</span></div>
    <div class="ctrl-row"><label class="ctrl-label">2yr daily vol (bp)</label><input type="range" id="m6-v1" min="0.5" max="5" step="0.1" value="2"><span class="ctrl-val" id="m6-v1-out">2.0 bp</span></div>
    <div class="ctrl-row"><label class="ctrl-label">10yr daily vol (bp)</label><input type="range" id="m6-v2" min="0.5" max="5" step="0.1" value="1.9"><span class="ctrl-val" id="m6-v2-out">1.9 bp</span></div>
    <div class="ctrl-row"><label class="ctrl-label">Correlation</label><input type="range" id="m6-rho" min="-100" max="100" step="1" value="74"><span class="ctrl-val" id="m6-rho-out">0.74</span></div>
  </div>
  <div class="chart-metrics-4">
    <div class="metric-card"><div class="metric-label">Factor 1 risk</div><div class="metric-value" id="m6-r1">£1,000</div></div>
    <div class="metric-card"><div class="metric-label">Factor 2 risk</div><div class="metric-value" id="m6-r2">£2,280</div></div>
    <div class="metric-card"><div class="metric-label">Portfolio vol</div><div class="metric-value" id="m6-pvol" style="color:#dc2626">£3,089</div></div>
    <div class="metric-card"><div class="metric-label">Cross term</div><div class="metric-value" id="m6-cross">+£3,360,000</div></div>
  </div>
  <div style="position:relative; height:200px; margin-top:1rem;"><canvas id="m6-chart"></canvas></div>
  <div class="chart-insight" id="m6-insight"></div>
</div>
*/

function initModule6Chart() {
  const ctx = document.getElementById('m6-chart');
  if (!ctx) return;

  const chart = new Chart(ctx.getContext('2d'), {
    type: 'bar',
    data: {
      labels: ['Factor 1 variance', 'Factor 2 variance', 'Cross term'],
      datasets: [{ data: [1000000, 5184000, 3360000], backgroundColor: ['#2563eb99', '#7c3aed99', '#16a34a99'], borderColor: ['#2563eb', '#7c3aed', '#16a34a'], borderWidth: 1.5, borderRadius: 4 }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => ctx.parsed.y.toLocaleString() }}},
      scales: { x: { grid: { display: false }}, y: { ticks: { callback: v => (v/1000000).toFixed(1) + 'M' }, grid: { color: 'rgba(0,0,0,0.05)' }}}
    }
  });

  function update() {
    const e1 = parseFloat(document.getElementById('m6-e1')?.value || 500);
    const e2 = parseFloat(document.getElementById('m6-e2')?.value || 1200);
    const v1 = parseFloat(document.getElementById('m6-v1')?.value || 2);
    const v2 = parseFloat(document.getElementById('m6-v2')?.value || 1.9);
    const rho = parseFloat(document.getElementById('m6-rho')?.value || 74) / 100;

    const var1 = e1 * e1 * v1 * v1;
    const var2 = e2 * e2 * v2 * v2;
    const cov = rho * v1 * v2;
    const cross = 2 * e1 * e2 * cov;
    const totalVar = var1 + var2 + cross;
    const pvol = totalVar > 0 ? Math.sqrt(totalVar) : 0;

    const setEl = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setEl('m6-e1-out', '-£' + e1.toLocaleString());
    setEl('m6-e2-out', '-£' + e2.toLocaleString());
    setEl('m6-v1-out', v1.toFixed(1) + ' bp');
    setEl('m6-v2-out', v2.toFixed(1) + ' bp');
    setEl('m6-rho-out', rho.toFixed(2));
    setEl('m6-r1', '£' + Math.round(e1 * v1).toLocaleString());
    setEl('m6-r2', '£' + Math.round(e2 * v2).toLocaleString());
    setEl('m6-pvol', '£' + Math.round(pvol).toLocaleString());
    setEl('m6-cross', (cross >= 0 ? '+' : '') + '£' + Math.round(cross).toLocaleString());

    const crossEl = document.getElementById('m6-cross');
    if (crossEl) crossEl.style.color = cross < 0 ? '#16a34a' : '#dc2626';

    chart.data.datasets[0].data = [var1, var2, Math.abs(cross)];
    chart.data.datasets[0].backgroundColor = ['#2563eb99', '#7c3aed99', cross < 0 ? '#16a34a99' : '#f59e0b99'];
    chart.data.datasets[0].borderColor = ['#2563eb', '#7c3aed', cross < 0 ? '#16a34a' : '#f59e0b'];
    chart.update('none');

    const insight = document.getElementById('m6-insight');
    if (insight) {
      if (rho > 0.7) insight.textContent = 'High positive correlation — factors amplify each other. The cross term adds significantly to portfolio risk.';
      else if (rho > 0.2) insight.textContent = 'Moderate positive correlation — some diversification benefit, but factors still tend to move together.';
      else if (rho >= -0.2) insight.textContent = 'Near-zero correlation — factors are largely independent. Risk is close to the sum of individual factor risks.';
      else if (rho >= -0.7) insight.textContent = 'Moderate negative correlation — factors partially offset each other. Portfolio risk is lower than individual risks suggest.';
      else insight.textContent = 'Strong negative correlation — significant diversification benefit. The cross term substantially reduces portfolio risk.';
    }
  }

  ['m6-e1','m6-e2','m6-v1','m6-v2','m6-rho'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', update);
  });
  update();
}


/* ==========================================================================
   MODULE 7 — KRD Explorer
   ========================================================================== */

/*
Add this HTML to modules/module7.html:

<div class="chart-section">
  <div class="btn-group">
    <button class="chart-btn active" onclick="selectBondType('short', this)">2-year bond</button>
    <button class="chart-btn" onclick="selectBondType('medium', this)">5-year bond</button>
    <button class="chart-btn" onclick="selectBondType('long', this)">10-year bond</button>
    <button class="chart-btn" onclick="selectBondType('barbell', this)">Barbell (2yr + 10yr)</button>
  </div>
  <div class="chart-metrics">
    <div class="metric-card"><div class="metric-label">Total DV01</div><div class="metric-value" id="m7-dv01">—</div></div>
    <div class="metric-card"><div class="metric-label">Modified duration</div><div class="metric-value" id="m7-dur">—</div></div>
    <div class="metric-card"><div class="metric-label">Risk concentration</div><div class="metric-value" id="m7-conc">—</div></div>
  </div>
  <div style="position:relative; height:240px;"><canvas id="m7-chart"></canvas></div>
  <div class="chart-insight" id="m7-insight"></div>
</div>
*/

function initModule7Chart() {
  const TENORS = [1,2,3,5,7,10];
  const TENOR_LABELS = ['1yr','2yr','3yr','5yr','7yr','10yr'];
  const CURVE = [4.5,4.7,4.85,5.0,5.15,5.3];

  function df(t) {
    const keys = TENORS.filter(k => k <= t);
    if (!keys.length) return 1 / Math.pow(1 + CURVE[0]/100, t);
    const lo = keys[keys.length-1], hi = TENORS.find(k => k >= t) || lo;
    if (lo === hi) return 1 / Math.pow(1 + CURVE[TENORS.indexOf(lo)]/100, t);
    const w = (t - lo) / (hi - lo);
    const r = CURVE[TENORS.indexOf(lo)] + w * (CURVE[TENORS.indexOf(hi)] - CURVE[TENORS.indexOf(lo)]);
    return 1 / Math.pow(1 + r/100, t);
  }

  function bondPrice(coupon, mat, face) {
    let p = 0;
    for (let t = 1; t <= mat; t++) { p += coupon * face / 100 * df(t); if (t === mat) p += face * df(t); }
    return p;
  }

  function krdVector(coupon, mat, face) {
    const base = bondPrice(coupon, mat, face);
    return TENORS.map((tenor, i) => {
      if (tenor > mat) return 0;
      const bumped = [...CURVE]; bumped[i] += 0.01;
      const bumpedPrice = (() => {
        let p = 0;
        for (let t = 1; t <= mat; t++) {
          const keys = TENORS.filter(k => k <= t);
          if (!keys.length) { const r = bumped[0]; p += coupon * face / 100 / Math.pow(1+r/100,t); if (t===mat) p += face/Math.pow(1+r/100,t); continue; }
          const lo = keys[keys.length-1], hi2 = TENORS.find(k => k >= t) || lo;
          const ilo = TENORS.indexOf(lo), ihi = TENORS.indexOf(hi2);
          const w2 = lo === hi2 ? 0 : (t - lo) / (hi2 - lo);
          const r = bumped[ilo] + w2 * (bumped[ihi] - bumped[ilo]);
          p += coupon * face / 100 / Math.pow(1+r/100, t);
          if (t === mat) p += face / Math.pow(1+r/100, t);
        }
        return p;
      })();
      return Math.max(0, base - bumpedPrice);
    });
  }

  const BOND_TYPES = {
    short:   { label:'2-year bond',        coupon:4, mat:2,  face:1000, color:'#2563eb', insight:'All sensitivity at the short end. Changes in long rates barely affect this bond — its cash flows are all received within 2 years.' },
    medium:  { label:'5-year bond',         coupon:4, mat:5,  face:1000, color:'#7c3aed', insight:'Sensitivity peaks at the 5-year tenor where principal is returned. Earlier tenors capture coupon cash flows. Zero exposure beyond maturity.' },
    long:    { label:'10-year bond',         coupon:4, mat:10, face:1000, color:'#16a34a', insight:'Exposure concentrated at long end. This bond barely responds to short rate moves — it is a pure long-rate instrument.' },
    barbell: { label:'Barbell (2yr + 10yr)', coupon:4, mat:null, face:1000, color:'#dc2626', insight:'Bimodal KRD profile — risk split between short and long end with nothing in the middle. Same total duration as a 5-year bond but completely different curve exposure.' }
  };

  const ctx = document.getElementById('m7-chart');
  if (!ctx) return;

  const chart = new Chart(ctx.getContext('2d'), {
    type: 'bar',
    data: { labels: TENOR_LABELS, datasets: [{ data: Array(6).fill(0), backgroundColor: '#2563eb99', borderColor: '#2563eb', borderWidth: 1.5, borderRadius: 4 }] },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => '£' + ctx.parsed.y.toFixed(4) + ' per bp' }}},
      scales: { x: { grid: { display: false }}, y: { title: { display: true, text: 'DV01 (£/bp)' }, ticks: { callback: v => '£' + v.toFixed(3) }, grid: { color: 'rgba(0,0,0,0.05)' }}}
    }
  });

  window.selectBondType = function(key, btn) {
    document.querySelectorAll('.chart-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    const b = BOND_TYPES[key];
    let dv01s, price;
    if (key === 'barbell') {
      const k1 = krdVector(4, 2, 1000), k2 = krdVector(4, 10, 1000);
      dv01s = k1.map((v, i) => v + k2[i]);
      price = bondPrice(4, 2, 1000) + bondPrice(4, 10, 1000);
    } else {
      dv01s = krdVector(b.coupon, b.mat, b.face);
      price = bondPrice(b.coupon, b.mat, b.face);
    }
    const total = dv01s.reduce((a,c) => a+c, 0);
    const dur = (total / price * 10000).toFixed(2);
    const maxIdx = dv01s.indexOf(Math.max(...dv01s));
    const conc = maxIdx <= 1 ? 'Short end' : maxIdx <= 3 ? 'Mid curve' : 'Long end';
    const setEl = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setEl('m7-dv01', '£' + total.toFixed(3));
    setEl('m7-dur', dur);
    setEl('m7-conc', conc);
    const insight = document.getElementById('m7-insight');
    if (insight) insight.textContent = b.insight;
    chart.data.datasets[0].data = dv01s;
    chart.data.datasets[0].backgroundColor = b.color + '99';
    chart.data.datasets[0].borderColor = b.color;
    chart.update();
  };

  window.selectBondType('short', document.querySelector('.chart-btn'));
}


/* ==========================================================================
   MODULE 8 — VaR Distribution Explorer
   ========================================================================== */

/*
Add this HTML to modules/module8.html:

<div class="chart-section">
  <div class="tab-row">
    <button class="tab-btn active" onclick="setVarMode('parametric', this)">Parametric VaR</button>
    <button class="tab-btn" onclick="setVarMode('historical', this)">Historical VaR</button>
    <button class="tab-btn" onclick="setVarMode('compare', this)">Compare both</button>
  </div>
  <div class="chart-controls-grid">
    <div class="ctrl-row"><label class="ctrl-label">Portfolio daily vol (£)</label><input type="range" id="m8-pvol" min="500" max="10000" step="100" value="3089"><span class="ctrl-val" id="m8-pvol-out">£3,089</span></div>
    <div class="ctrl-row"><label class="ctrl-label">Confidence level</label><input type="range" id="m8-conf" min="90" max="99" step="1" value="99"><span class="ctrl-val" id="m8-conf-out">99%</span></div>
    <div class="ctrl-row"><label class="ctrl-label">Horizon (days)</label><input type="range" id="m8-horiz" min="1" max="10" step="1" value="1"><span class="ctrl-val" id="m8-horiz-out">1 day</span></div>
  </div>
  <div class="chart-metrics-4">
    <div class="metric-card"><div class="metric-label">Parametric VaR</div><div class="metric-value" id="m8-pvar" style="color:#dc2626">£7,185</div></div>
    <div class="metric-card"><div class="metric-label">Historical VaR</div><div class="metric-value" id="m8-hvar">—</div></div>
    <div class="metric-card"><div class="metric-label">Expected shortfall</div><div class="metric-value" id="m8-es" style="color:#dc2626">£8,234</div></div>
    <div class="metric-card"><div class="metric-label">Horizon</div><div class="metric-value" id="m8-horiz-display">1 day</div></div>
  </div>
  <div style="position:relative; height:260px;"><canvas id="m8-chart"></canvas></div>
  <div class="chart-insight" id="m8-insight"></div>
</div>
*/

function initModule8Chart() {
  const ctx = document.getElementById('m8-chart');
  if (!ctx) return;

  let varMode = 'parametric';
  let simReturns = [];

  function normalRandom() {
    let u = 0, v = 0;
    while(u === 0) u = Math.random();
    while(v === 0) v = Math.random();
    return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
  }

  function generateHistorical(sigma, n) {
    const base = Array.from({length: n}, () => normalRandom() * sigma);
    const fat = Array.from({length: Math.floor(n*0.05)}, () => normalRandom() * sigma * 2.8);
    return [...base.slice(0, n - fat.length), ...fat].sort((a,b) => a-b);
  }

  const Z = {90:1.282,91:1.341,92:1.405,93:1.476,94:1.555,95:1.645,96:1.751,97:1.881,98:2.054,99:2.326};
  function phi(x) { return Math.exp(-0.5*x*x) / Math.sqrt(2*Math.PI); }

  const chart = new Chart(ctx.getContext('2d'), {
    type: 'bar',
    data: { labels: [], datasets: [
      { label: 'Normal', data: [], type: 'line', borderColor: '#2563eb', borderWidth: 2, pointRadius: 0, fill: false, tension: 0.4 },
      { label: 'Within VaR', data: [], backgroundColor: '#7c3aed55', borderColor: 'transparent' },
      { label: 'Beyond VaR', data: [], backgroundColor: '#dc262688', borderColor: 'transparent' }
    ]},
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false }, tooltip: { callbacks: { title: ctx => 'P&L: £' + ctx[0].label, label: ctx => 'Scenarios: ' + Math.round(ctx.parsed.y) }}},
      scales: {
        x: { title: { display: true, text: 'Daily P&L (£)' }, ticks: { maxTicksLimit: 10, callback: v => '£' + parseInt(v).toLocaleString() }, grid: { display: false }},
        y: { title: { display: true, text: 'Frequency' }, grid: { color: 'rgba(0,0,0,0.05)' }}
      }
    }
  });

  function update() {
    const sigma = parseFloat(document.getElementById('m8-pvol')?.value || 3089);
    const conf = parseInt(document.getElementById('m8-conf')?.value || 99);
    const horiz = parseInt(document.getElementById('m8-horiz')?.value || 1);
    const sigmaT = sigma * Math.sqrt(horiz);
    const z = Z[conf] || 2.326;
    const alpha = (100 - conf) / 100;
    const pVar = Math.round(z * sigmaT);
    const es = Math.round(sigmaT * phi(z) / alpha);

    if (!simReturns.length) simReturns = generateHistorical(sigma, 500);
    const scaled = simReturns.map(r => r * Math.sqrt(horiz));
    const hVar = Math.round(Math.abs(scaled[Math.floor(500 * alpha) - 1]));

    const setEl = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setEl('m8-pvol-out', '£' + sigma.toLocaleString());
    setEl('m8-conf-out', conf + '%');
    setEl('m8-horiz-out', horiz + (horiz===1?' day':' days'));
    setEl('m8-pvar', '£' + pVar.toLocaleString());
    setEl('m8-hvar', '£' + hVar.toLocaleString());
    setEl('m8-es', '£' + es.toLocaleString());
    setEl('m8-horiz-display', horiz + (horiz===1?' day':' days'));

    const bins = 40, minV = scaled[0], maxV = scaled[scaled.length-1];
    const bw = (maxV - minV) / bins;
    const labels = [], normalData = [], histData = [], tailData = [];
    for (let i = 0; i < bins; i++) {
      const c = minV + (i + 0.5) * bw;
      labels.push(Math.round(c));
      const count = scaled.filter(r => r >= minV+i*bw && r < minV+(i+1)*bw).length;
      const isLoss = c < -pVar;
      histData.push(varMode !== 'parametric' ? (isLoss ? 0 : count) : 0);
      tailData.push(varMode !== 'parametric' ? (isLoss ? count : 0) : 0);
      normalData.push(varMode !== 'historical' ? 500 * bw / sigmaT * phi(c / sigmaT) : null);
    }

    chart.data.labels = labels;
    chart.data.datasets[0].data = normalData;
    chart.data.datasets[1].data = histData;
    chart.data.datasets[2].data = tailData;
    chart.update('none');

    const insight = document.getElementById('m8-insight');
    if (insight) {
      if (varMode === 'parametric') insight.textContent = `Parametric VaR assumes the bell curve. The shaded tail beyond the VaR line contains exactly ${100-conf}% of scenarios. Expected shortfall (£${es.toLocaleString()}) is the average loss in that tail.`;
      else if (varMode === 'historical') insight.textContent = `Historical VaR uses 500 simulated days with fat tails. Red bars show days exceeding VaR. Extreme events appear more often than a normal curve predicts.`;
      else insight.textContent = `Parametric VaR: £${pVar.toLocaleString()}. Historical VaR: £${hVar.toLocaleString()}. The gap reflects fat tails — real data has more extreme moves than the normal assumption predicts.`;
    }
  }

  window.setVarMode = function(mode, btn) {
    varMode = mode;
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    simReturns = generateHistorical(parseFloat(document.getElementById('m8-pvol')?.value || 3089), 500);
    update();
  };

  ['m8-pvol','m8-conf','m8-horiz'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => { simReturns = []; update(); });
  });

  simReturns = generateHistorical(3089, 500);
  update();
}


/* ==========================================================================
   MODULE 9 — Full VaR Calculator
   ========================================================================== */

/*
Add this HTML to modules/module9.html:

<div class="chart-section">
  <div class="var-inputs">
    <div class="input-header-row"><span></span><span>Face value (£m)</span><span>Coupon (%)</span><span>Maturity (yrs)</span></div>
    <div class="input-row"><span>Bond A</span><input type="number" id="m9-fva" value="10" min="1" max="100"><input type="number" id="m9-cpa" value="3" min="1" max="10" step="0.5"><input type="number" id="m9-mta" value="2" min="1" max="10"></div>
    <div class="input-row"><span>Bond B</span><input type="number" id="m9-fvb" value="5" min="1" max="100"><input type="number" id="m9-cpb" value="5" min="1" max="10" step="0.5"><input type="number" id="m9-mtb" value="5" min="1" max="10"></div>
    <div class="input-row"><span>Bond C</span><input type="number" id="m9-fvc" value="8" min="1" max="100"><input type="number" id="m9-cpc" value="4" min="1" max="10" step="0.5"><input type="number" id="m9-mtc" value="10" min="1" max="10"></div>
    <div style="display:flex;gap:12px;margin-top:12px;flex-wrap:wrap;align-items:center;">
      <select id="m9-conf" style="font-size:13px;padding:5px 8px;border:1px solid #d1d5db;border-radius:6px;"><option value="95">95%</option><option value="99" selected>99%</option></select>
      <select id="m9-horiz" style="font-size:13px;padding:5px 8px;border:1px solid #d1d5db;border-radius:6px;"><option value="1" selected>1 day</option><option value="10">10 days</option></select>
      <button onclick="runVarCalc()" style="padding:7px 20px;background:#2563eb;color:#fff;border:none;border-radius:6px;font-size:13px;cursor:pointer;font-weight:500;">Calculate VaR</button>
    </div>
  </div>
  <div id="m9-results" style="display:none; margin-top:1.5rem;"></div>
</div>
*/

function initModule9Calculator() {
  const TENORS = [1,2,3,5,7,10];
  const TENOR_LABELS = ['1yr','2yr','3yr','5yr','7yr','10yr'];
  const CURVE = [4.5,4.7,4.85,5.0,5.15,5.3];
  const SIGMA_VOL = [2.2,2.0,1.9,1.8,1.75,1.7];
  const CORR = [[1,.92,.85,.74,.65,.55],[.92,1,.93,.84,.75,.63],[.85,.93,1,.92,.83,.72],[.74,.84,.92,1,.93,.84],[.65,.75,.83,.93,1,.93],[.55,.63,.72,.84,.93,1]];

  function buildSigma() { return SIGMA_VOL.map((si,i) => SIGMA_VOL.map((sj,j) => si*sj*CORR[i][j])); }
  function dot(a,b) { return a.reduce((s,x,i) => s+x*b[i], 0); }
  function matMul(A,v) { return A.map(row => row.reduce((s,a,j) => s+a*v[j], 0)); }

  function dfAt(t) {
    const keys = TENORS.filter(k => k <= t);
    if (!keys.length) return 1/Math.pow(1+CURVE[0]/100,t);
    const lo = keys[keys.length-1], hi = TENORS.find(k => k >= t)||lo;
    if (lo===hi) return 1/Math.pow(1+CURVE[TENORS.indexOf(lo)]/100,t);
    const w=(t-lo)/(hi-lo), r=CURVE[TENORS.indexOf(lo)]+w*(CURVE[TENORS.indexOf(hi)]-CURVE[TENORS.indexOf(lo)]);
    return 1/Math.pow(1+r/100,t);
  }

  function price(coupon,mat,face) {
    let p=0;
    for(let t=1;t<=mat;t++){p+=coupon*face/100*dfAt(t);if(t===mat)p+=face*dfAt(t);}
    return p;
  }

  function krdVec(coupon,mat,face) {
    const base=price(coupon,mat,face);
    return TENORS.map((tenor,i)=>{
      if(tenor>mat)return 0;
      const bc=[...CURVE];bc[i]+=0.01;
      let bp=0;
      for(let t=1;t<=mat;t++){
        const keys=TENORS.filter(k=>k<=t);
        if(!keys.length){const r=bc[0];bp+=coupon*face/100/Math.pow(1+r/100,t);if(t===mat)bp+=face/Math.pow(1+r/100,t);continue;}
        const lo=keys[keys.length-1],hi2=TENORS.find(k=>k>=t)||lo;
        const ilo=TENORS.indexOf(lo),ihi=TENORS.indexOf(hi2);
        const w2=lo===hi2?0:(t-lo)/(hi2-lo);
        const r=bc[ilo]+w2*(bc[ihi]-bc[ilo]);
        bp+=coupon*face/100/Math.pow(1+r/100,t);
        if(t===mat)bp+=face/Math.pow(1+r/100,t);
      }
      return Math.max(0,base-bp);
    });
  }

  const Z = {95:1.645,99:2.326};

  window.runVarCalc = function() {
    const bonds = [
      {fv:parseFloat(document.getElementById('m9-fva')?.value||10)*1e6, cp:parseFloat(document.getElementById('m9-cpa')?.value||3), mt:Math.min(10,parseInt(document.getElementById('m9-mta')?.value||2))},
      {fv:parseFloat(document.getElementById('m9-fvb')?.value||5)*1e6, cp:parseFloat(document.getElementById('m9-cpb')?.value||5), mt:Math.min(10,parseInt(document.getElementById('m9-mtb')?.value||5))},
      {fv:parseFloat(document.getElementById('m9-fvc')?.value||8)*1e6, cp:parseFloat(document.getElementById('m9-cpc')?.value||4), mt:Math.min(10,parseInt(document.getElementById('m9-mtc')?.value||10))}
    ];
    const conf = parseInt(document.getElementById('m9-conf')?.value||99);
    const horiz = parseInt(document.getElementById('m9-horiz')?.value||1);
    const z = Z[conf]||2.326;
    const Sigma = buildSigma();

    const prices = bonds.map(b => price(b.cp, b.mt, b.fv));
    const krds = bonds.map(b => krdVec(b.cp, b.mt, b.fv));
    const portKRD = TENORS.map((_,i) => krds.reduce((s,k) => s+k[i], 0));
    const Se = matMul(Sigma, portKRD);
    const varP = dot(portKRD, Se) * horiz;
    const sigP = Math.sqrt(varP);
    const varCalc = z * sigP;
    const rcs = portKRD.map((ei,i) => ei*Se[i]);
    const totalRC = rcs.reduce((a,b) => a+Math.abs(b), 0);
    const rcPct = rcs.map(r => totalRC > 0 ? Math.abs(r)/totalRC*100 : 0);
    const standalones = portKRD.map((ei,i) => Math.abs(ei)*SIGMA_VOL[i]*Math.sqrt(horiz)*z);
    const sumStand = standalones.reduce((a,b) => a+b, 0);
    const divBen = sumStand - varCalc;
    const colors = ['#2563eb','#7c3aed','#16a34a','#dc2626','#f59e0b','#ec4899'];

    const res = document.getElementById('m9-results');
    if (!res) return;
    res.style.display = 'block';
    res.innerHTML = `
      <div class="result-step"><strong>Step 1 — Bond prices</strong>
        <div class="metrics-3">${['A','B','C'].map((l,i)=>`<div class="metric-card"><div class="metric-label">Bond ${l}</div><div class="metric-value">£${Math.round(prices[i]/1000).toLocaleString()}k</div></div>`).join('')}</div>
      </div>
      <div class="result-step"><strong>Step 2 — Portfolio KRD vector (£/bp)</strong>
        <div class="krd-grid">${TENOR_LABELS.map((t,i)=>`<div class="krd-cell"><div class="krd-tenor">${t}</div><div class="krd-val">£${portKRD[i].toFixed(0)}</div></div>`).join('')}</div>
      </div>
      <div class="result-step"><strong>Steps 3–5 — Portfolio risk</strong>
        <div class="metrics-4">
          <div class="metric-card"><div class="metric-label">Daily vol</div><div class="metric-value">£${Math.round(sigP).toLocaleString()}</div></div>
          <div class="metric-card"><div class="metric-label">${conf}% ${horiz}-day VaR</div><div class="metric-value" style="color:#dc2626">£${Math.round(varCalc).toLocaleString()}</div></div>
          <div class="metric-card"><div class="metric-label">Portfolio value</div><div class="metric-value">£${(prices.reduce((a,b)=>a+b,0)/1e6).toFixed(1)}m</div></div>
          <div class="metric-card"><div class="metric-label">Diversif. benefit</div><div class="metric-value" style="color:#16a34a">£${Math.round(divBen).toLocaleString()}</div></div>
        </div>
      </div>
      <div class="result-step"><strong>Step 6 — Risk contributions by tenor</strong>
        ${TENOR_LABELS.map((t,i)=>`<div style="display:flex;align-items:center;gap:8px;margin-bottom:5px;">
          <span style="font-size:12px;color:#6b7280;min-width:28px;">${t}</span>
          <div style="flex:1;background:#f3f4f6;border-radius:3px;height:18px;overflow:hidden;">
            <div style="width:${rcPct[i].toFixed(1)}%;background:${colors[i]};height:100%;border-radius:3px;display:flex;align-items:center;padding-left:6px;font-size:11px;color:white;font-weight:500;">${rcPct[i]>8?Math.round(rcPct[i])+'%':''}</div>
          </div>
          <span style="font-size:11px;color:#6b7280;min-width:36px;text-align:right;">${rcPct[i].toFixed(1)}%</span>
        </div>`).join('')}
      </div>`;
  };
}


/* ==========================================================================
   MODULE 10 — Stress Testing Tool
   ========================================================================== */

/*
Add this HTML to modules/module10.html:

<div class="chart-section">
  <div id="m10-dv01-grid" style="display:grid;grid-template-columns:repeat(6,1fr);gap:4px;margin-bottom:1rem;"></div>
  <div style="margin-bottom:0.75rem;font-size:12px;font-weight:500;color:#374151;">Select a scenario</div>
  <div class="scenario-btns" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:1rem;">
    <button class="scen-btn" onclick="applyStressScenario('pu',this)">+100bp parallel</button>
    <button class="scen-btn" onclick="applyStressScenario('pd',this)">-100bp parallel</button>
    <button class="scen-btn" onclick="applyStressScenario('st',this)">Steepening</button>
    <button class="scen-btn" onclick="applyStressScenario('fl',this)">Flattening</button>
    <button class="scen-btn" onclick="applyStressScenario('gfc',this)">2008 crisis</button>
    <button class="scen-btn" onclick="applyStressScenario('tap',this)">2013 taper</button>
    <button class="scen-btn" onclick="applyStressScenario('cov',this)">2020 COVID</button>
    <button class="scen-btn" onclick="applyStressScenario('h22',this)">2022 hikes</button>
  </div>
  <div class="chart-insight" id="m10-scen-desc" style="margin-bottom:1rem;">Select a scenario or adjust sliders manually.</div>
  <div id="m10-sliders" style="margin-bottom:1rem;"></div>
  <div class="chart-metrics">
    <div class="metric-card"><div class="metric-label">Stress P&L</div><div class="metric-value" id="m10-pnl">£0</div></div>
    <div class="metric-card"><div class="metric-label">Worst tenor</div><div class="metric-value" id="m10-worst">—</div></div>
    <div class="metric-card"><div class="metric-label">vs 99% VaR</div><div class="metric-value" id="m10-var-ratio">—</div></div>
  </div>
  <div style="margin-top:1rem;font-size:12px;font-weight:500;color:#374151;margin-bottom:8px;">P&L by tenor</div>
  <div id="m10-bars"></div>
</div>
*/

function initModule10StressTool() {
  const TENOR_LABELS = ['1yr','2yr','3yr','5yr','7yr','10yr'];
  const DV01 = [120, 280, 190, 850, 420, 1240];
  const PORT_VAR = 7200;
  let shocks = [0,0,0,0,0,0];

  const SCENARIOS = {
    pu:  { shocks:[100,100,100,100,100,100], desc:'Entire yield curve shifts up 100bp uniformly. Tests overall duration exposure.' },
    pd:  { shocks:[-100,-100,-100,-100,-100,-100], desc:'Entire yield curve shifts down 100bp. A flight-to-safety or recession scenario.' },
    st:  { shocks:[-30,-20,0,40,70,100], desc:'Short rates fall, long rates rise. Typical of recovery where markets price in future rate hikes.' },
    fl:  { shocks:[80,70,50,20,-10,-30], desc:'Short rates rise sharply, long rates fall. Aggressive central bank tightening — a precursor to recession.' },
    gfc: { shocks:[-80,-120,-140,-160,-150,-130], desc:'October 2008: Flight to safety drove yields sharply lower. Bond portfolios gained significantly.' },
    tap: { shocks:[10,15,30,75,95,110], desc:'May–June 2013: Fed signalled tapering. Long-end yields surged 100bp+ in weeks while short rates barely moved.' },
    cov: { shocks:[-60,-80,-110,-120,-100,-80], desc:'March 2020: Massive flight to safety. Central banks slashed rates across the curve.' },
    h22: { shocks:[420,400,350,280,220,180], desc:'2022: Most aggressive tightening in 40 years. Short rates up 400–500bp, long rates less — historic losses for bond portfolios.' }
  };

  // Build DV01 display
  const dv01Grid = document.getElementById('m10-dv01-grid');
  if (dv01Grid) {
    dv01Grid.innerHTML = TENOR_LABELS.map((t,i) => `
      <div style="background:#f9fafb;border-radius:4px;padding:6px;text-align:center;border:1px solid #e5e7eb;">
        <div style="font-size:10px;color:#9ca3af;">${t}</div>
        <div style="font-size:13px;font-weight:500;color:#1f2937;">£${DV01[i]}</div>
      </div>`).join('');
  }

  // Build sliders
  const slidersEl = document.getElementById('m10-sliders');
  if (slidersEl) {
    slidersEl.innerHTML = TENOR_LABELS.map((t,i) => `
      <div style="display:grid;grid-template-columns:44px 1fr 52px;gap:8px;align-items:center;margin-bottom:6px;">
        <span style="font-size:12px;color:#6b7280;text-align:right;">${t}</span>
        <input type="range" id="m10-s${i}" min="-500" max="500" step="5" value="0" oninput="onStressSlider(${i}, this.value)">
        <span style="font-size:12px;font-weight:500;text-align:right;" id="m10-sv${i}">0 bp</span>
      </div>`).join('');
  }

  function updateResults() {
    const pnls = DV01.map((dv,i) => -dv * shocks[i]);
    const total = pnls.reduce((a,b) => a+b, 0);
    const worstIdx = pnls.indexOf(Math.min(...pnls));
    const ratio = (Math.abs(total) / PORT_VAR).toFixed(1);

    const pnlEl = document.getElementById('m10-pnl');
    if (pnlEl) {
      pnlEl.textContent = (total >= 0 ? '+' : '') + '£' + Math.round(Math.abs(total)).toLocaleString();
      pnlEl.style.color = total >= 0 ? '#16a34a' : '#dc2626';
    }
    const worstEl = document.getElementById('m10-worst');
    if (worstEl) { worstEl.textContent = TENOR_LABELS[worstIdx] + ': -£' + Math.round(Math.abs(pnls[worstIdx])).toLocaleString(); worstEl.style.color = '#dc2626'; }
    const vrEl = document.getElementById('m10-var-ratio');
    if (vrEl) {
      vrEl.textContent = ratio + '× VaR';
      vrEl.style.color = parseFloat(ratio) > 3 ? '#dc2626' : parseFloat(ratio) > 1 ? '#f59e0b' : '#16a34a';
    }

    const maxAbs = Math.max(...pnls.map(Math.abs), 1);
    const bars = document.getElementById('m10-bars');
    if (bars) {
      bars.innerHTML = TENOR_LABELS.map((t,i) => {
        const pct = Math.abs(pnls[i]) / maxAbs * 100;
        const col = pnls[i] < 0 ? '#dc2626' : '#16a34a';
        return `<div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;">
          <span style="font-size:11px;color:#6b7280;min-width:28px;">${t}</span>
          <div style="flex:1;background:#f3f4f6;border-radius:3px;height:18px;overflow:hidden;">
            <div style="width:${pct.toFixed(1)}%;background:${col};opacity:0.8;height:100%;border-radius:3px;"></div>
          </div>
          <span style="font-size:11px;font-weight:500;color:${col};min-width:70px;text-align:right;">${pnls[i]>=0?'+':''}£${Math.round(Math.abs(pnls[i])).toLocaleString()}</span>
        </div>`;
      }).join('');
    }
  }

  window.applyStressScenario = function(key, btn) {
    const s = SCENARIOS[key];
    if (!s) return;
    shocks = [...s.shocks];
    document.querySelectorAll('.scen-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    const desc = document.getElementById('m10-scen-desc');
    if (desc) desc.textContent = s.desc;
    TENOR_LABELS.forEach((_,i) => {
      const sl = document.getElementById(`m10-s${i}`);
      const sv = document.getElementById(`m10-sv${i}`);
      if (sl) sl.value = s.shocks[i];
      if (sv) { sv.textContent = (s.shocks[i]>0?'+':'')+s.shocks[i]+' bp'; sv.style.color = s.shocks[i]>0?'#dc2626':s.shocks[i]<0?'#16a34a':'#6b7280'; }
    });
    updateResults();
  };

  window.onStressSlider = function(i, val) {
    shocks[i] = parseInt(val);
    const sv = document.getElementById(`m10-sv${i}`);
    if (sv) { sv.textContent = (val>0?'+':'')+val+' bp'; sv.style.color = val>0?'#dc2626':val<0?'#16a34a':'#6b7280'; }
    document.querySelectorAll('.scen-btn').forEach(b => b.classList.remove('active'));
    const desc = document.getElementById('m10-scen-desc');
    if (desc) desc.textContent = 'Manual scenario — adjust sliders to set yield shocks at each tenor.';
    updateResults();
  };

  updateResults();
}
