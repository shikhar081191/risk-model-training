// ================================================================
// app.js — navigation, module rendering, progress tracking
// Reads from: data/content.js (COURSE_CONTENT)
// ================================================================

const PROGRESS_KEY = 'rmt_v1_progress';

// Clear all progress on every page load (development mode)
localStorage.removeItem(PROGRESS_KEY);
for (let i = 1; i <= 10; i++) localStorage.removeItem(`module_${i}_complete`);
localStorage.removeItem('demoMode');

// ── Progress helpers ───────────────────────────────────────────

function getProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    const p = raw ? JSON.parse(raw) : { completed: [] };
    // Bridge: also pick up individual keys set by demo mode / skip buttons
    for (let i = 1; i <= 10; i++) {
      if (localStorage.getItem(`module_${i}_complete`) === 'true' && !p.completed.includes(i)) {
        p.completed.push(i);
      }
    }
    return p;
  } catch (_) {
    return { completed: [] };
  }
}

function saveProgress(p) {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(p));
}

function markComplete(moduleId) {
  const p = getProgress();
  if (!p.completed.includes(moduleId)) {
    p.completed.push(moduleId);
    saveProgress(p);
  }
  // Also write individual key so charts-spec.js skip/demo logic stays in sync
  localStorage.setItem(`module_${moduleId}_complete`, 'true');
  renderSidebar();
  updateProgressBar();
}

// Called by charts-spec.js unlockAllModules() and skipQuiz()
function refreshSidebarStatus() {
  renderSidebar();
  updateProgressBar();
}


// ── Module list ────────────────────────────────────────────────

const MODULE_IDS = [1,2,3,4,5,6,7,8,9,10];

let currentModuleId = null;


// ── Sidebar ────────────────────────────────────────────────────

function renderSidebar() {
  const p = getProgress();
  const allDone = p.completed.length >= 10;
  const nav = document.getElementById('sidebarNav');
  if (!nav) return;

  const moduleItems = MODULE_IDS.map(id => {
    const m = COURSE_CONTENT[id];
    const done = p.completed.includes(id);
    const active = id === currentModuleId;

    let iconHtml;
    if (done) {
      iconHtml = `<svg class="status-icon status-icon--done" width="14" height="14" viewBox="0 0 14 14" fill="none">
        <circle cx="7" cy="7" r="6.5" stroke="currentColor"/>
        <path d="M4 7l2 2 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    } else if (active) {
      iconHtml = `<svg class="status-icon status-icon--active" width="14" height="14" viewBox="0 0 14 14" fill="none">
        <circle cx="7" cy="7" r="6.5" stroke="currentColor"/>
        <circle cx="7" cy="7" r="3" fill="currentColor"/>
      </svg>`;
    } else {
      iconHtml = `<svg class="status-icon" width="14" height="14" viewBox="0 0 14 14" fill="none">
        <circle cx="7" cy="7" r="6.5" stroke="rgba(255,255,255,0.25)"/>
      </svg>`;
    }

    return `<div class="sidebar__item ${active ? 'active' : ''} ${done ? 'complete' : ''}"
                 data-module="${id}"
                 role="button" tabindex="0"
                 aria-label="Module ${id}: ${m.title}">
      <span class="sidebar__item-num">${String(id).padStart(2,'0')}</span>
      <span class="sidebar__item-title">${m.title}</span>
      <span class="sidebar__item-icon">${iconHtml}</span>
    </div>`;
  }).join('');

  const evalLocked = !allDone;
  const evalItem = `
    <div class="sidebar__divider"></div>
    <div class="sidebar__eval-item ${evalLocked ? 'locked' : ''}"
         id="evalSidebarItem"
         role="button" tabindex="${evalLocked ? -1 : 0}"
         aria-label="Final Assessment${evalLocked ? ' — locked' : ''}">
      <div style="display:flex;align-items:center;gap:.75rem">
        <span style="font-size:11px;font-weight:700;color:${allDone ? '#fbbf24' : 'rgba(255,255,255,.2)'};width:20px;text-align:center">★</span>
        <span class="sidebar__item-title" style="${allDone ? 'color:rgba(255,255,255,.85)' : ''}">Final Assessment</span>
      </div>
      ${evalLocked
        ? `<div style="font-size:.7rem;color:rgba(255,255,255,.3);margin-top:.3rem;padding-left:32px">Complete all modules to unlock</div>`
        : `<div style="font-size:.7rem;color:#fbbf24;margin-top:.3rem;padding-left:32px">15 questions · 30 minutes</div>`
      }
    </div>`;

  nav.innerHTML = moduleItems + evalItem;

  // attach click handlers
  nav.querySelectorAll('.sidebar__item[data-module]').forEach(item => {
    const handler = () => loadModule(parseInt(item.dataset.module));
    item.addEventListener('click', handler);
    item.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') handler(); });
  });

  const evalEl = document.getElementById('evalSidebarItem');
  if (evalEl && !evalLocked) {
    evalEl.addEventListener('click', loadEvaluation);
    evalEl.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') loadEvaluation(); });
  }
}

function updateProgressBar() {
  const p = getProgress();
  const pct = (p.completed.length / 10) * 100;
  const fill = document.getElementById('progressFill');
  const label = document.getElementById('progressLabel');
  if (fill) fill.style.width = pct + '%';
  if (label) label.textContent = `${p.completed.length} of 10 complete`;
}


// ── Chart HTML per module ──────────────────────────────────────

function getChartHTML(id) {
  switch (id) {
    case 1: return `
      <div class="chart-section">
        <h3 class="chart-title">Compound growth explorer</h3>
        <div class="chart-controls-grid">
          <div class="ctrl-row">
            <label class="ctrl-label">Principal</label>
            <input type="range" id="m1-principal" min="100" max="10000" step="100" value="1000">
            <span class="ctrl-val" id="m1-principal-val">£1,000</span>
          </div>
          <div class="ctrl-row">
            <label class="ctrl-label">Annual rate</label>
            <input type="range" id="m1-rate" min="1" max="15" step="0.5" value="5">
            <span class="ctrl-val" id="m1-rate-val">5.0%</span>
          </div>
          <div class="ctrl-row">
            <label class="ctrl-label">Time horizon</label>
            <input type="range" id="m1-years" min="1" max="30" step="1" value="10">
            <span class="ctrl-val" id="m1-years-val">10 yrs</span>
          </div>
        </div>
        <div class="chart-metrics">
          <div class="metric-card">
            <div class="metric-label">Future value</div>
            <div class="metric-value" id="m1-fv" style="color:var(--blue)">—</div>
          </div>
          <div class="metric-card">
            <div class="metric-label">Total interest earned</div>
            <div class="metric-value" id="m1-total-interest">—</div>
          </div>
          <div class="metric-card">
            <div class="metric-label">Interest on interest</div>
            <div class="metric-value" id="m1-ioi" style="color:var(--green)">—</div>
          </div>
        </div>
        <div style="position:relative;height:260px"><canvas id="m1-chart"></canvas></div>
        <div class="chart-legend">
          <span class="legend-item"><span class="legend-dot" style="background:#2563eb"></span>Compound growth</span>
          <span class="legend-item"><span class="legend-dot" style="background:#94a3b8"></span>Simple interest (for comparison)</span>
        </div>
        <div class="chart-insight" id="m1-insight"></div>
      </div>`;

    case 2: return `
      <div class="chart-section">
        <h3 class="chart-title">Bond pricing calculator — premium, par, and discount live</h3>
        <div class="chart-controls-grid">
          <div class="ctrl-row">
            <label class="ctrl-label">Coupon rate</label>
            <input type="range" id="m2-coupon" min="0.5" max="8" step="0.5" value="5">
            <span class="ctrl-val" id="m2-coupon-val">5.0%</span>
          </div>
          <div class="ctrl-row">
            <label class="ctrl-label">Market yield</label>
            <input type="range" id="m2-yield" min="0.5" max="8" step="0.5" value="5">
            <span class="ctrl-val" id="m2-yield-val">5.0%</span>
          </div>
          <div class="ctrl-row">
            <label class="ctrl-label">Maturity</label>
            <input type="range" id="m2-maturity" min="1" max="10" step="1" value="5">
            <span class="ctrl-val" id="m2-maturity-val">5 yrs</span>
          </div>
        </div>
        <div class="chart-metrics">
          <div class="metric-card">
            <div class="metric-label">Bond price</div>
            <div class="metric-value" id="m2-price" style="color:var(--blue)">—</div>
          </div>
          <div class="metric-card" style="grid-column:span 2">
            <div class="metric-label">Status</div>
            <div class="metric-value" id="m2-status" style="font-size:.88rem;font-weight:500">—</div>
          </div>
        </div>
        <div style="position:relative;height:150px"><canvas id="m2-chart"></canvas></div>
        <div class="chart-insight" id="m2-insight"></div>
      </div>`;

    case 3: return `
      <div class="chart-section">
        <h3 class="chart-title">Price vs yield: the curve and duration approximation</h3>
        <div class="chart-controls">
          <label class="ctrl-label">Yield</label>
          <input type="range" id="m3-yield-slider" min="1" max="10" step="0.1" value="4">
          <span class="ctrl-val" id="m3-yield-val">4.0%</span>
        </div>
        <div class="chart-metrics">
          <div class="metric-card"><div class="metric-label">Current yield</div><div class="metric-value" id="m3-yield-display">4.0%</div></div>
          <div class="metric-card"><div class="metric-label">Bond price</div><div class="metric-value" id="m3-price-display">£1,000</div></div>
          <div class="metric-card"><div class="metric-label">Duration error</div><div class="metric-value" id="m3-error-display">£0</div></div>
        </div>
        <div style="position:relative;height:280px"><canvas id="m3-price-chart"></canvas></div>
        <div class="chart-legend">
          <span class="legend-item"><span class="legend-dot" style="background:#2563eb"></span>Actual price</span>
          <span class="legend-item"><span class="legend-dot" style="background:#dc2626;opacity:.7"></span>Duration approximation</span>
          <span class="legend-item"><span class="legend-dot" style="background:#16a34a"></span>Current position</span>
        </div>
      </div>
      <div class="chart-section" style="margin-top:1.5rem">
        <h3 class="chart-title">Cash flow timeline: present value weights (5-year 4% bond)</h3>
        <div style="position:relative;height:240px"><canvas id="m3-cashflow-chart"></canvas></div>
        <div class="chart-legend">
          <span class="legend-item"><span class="legend-dot" style="background:#2563eb"></span>Coupon PV</span>
          <span class="legend-item"><span class="legend-dot" style="background:#dc2626"></span>Principal PV</span>
        </div>
      </div>`;

    case 4: return `
      <div class="chart-section" id="m4-diagram-container">
        <!-- SVG injected by initModule4Diagram() -->
      </div>`;

    case 5: return `
      <div class="chart-section" id="m5-diagram-container">
        <!-- SVG injected by initModule5Diagram() -->
      </div>`;

    case 6: return `
      <div class="chart-section">
        <h3 class="chart-title">Correlation and diversification explorer</h3>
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
        <div style="position:relative;height:200px;margin-top:1rem"><canvas id="m6-chart"></canvas></div>
        <div class="chart-insight" id="m6-insight"></div>
      </div>`;

    case 7: return `
      <div class="chart-section">
        <h3 class="chart-title">KRD explorer — where on the curve is your risk?</h3>
        <div class="btn-group">
          <button class="chart-btn active" onclick="selectBondType('short',this)">2-year bond</button>
          <button class="chart-btn" onclick="selectBondType('medium',this)">5-year bond</button>
          <button class="chart-btn" onclick="selectBondType('long',this)">10-year bond</button>
          <button class="chart-btn" onclick="selectBondType('barbell',this)">Barbell (2yr + 10yr)</button>
        </div>
        <div class="chart-metrics">
          <div class="metric-card"><div class="metric-label">Total DV01</div><div class="metric-value" id="m7-dv01">—</div></div>
          <div class="metric-card"><div class="metric-label">Modified duration</div><div class="metric-value" id="m7-dur">—</div></div>
          <div class="metric-card"><div class="metric-label">Risk concentration</div><div class="metric-value" id="m7-conc">—</div></div>
        </div>
        <div style="position:relative;height:240px"><canvas id="m7-chart"></canvas></div>
        <div class="chart-insight" id="m7-insight"></div>
      </div>`;

    case 8: return `
      <div class="chart-section">
        <h3 class="chart-title">VaR distribution explorer</h3>
        <div class="tab-row">
          <button class="tab-btn active" onclick="setVarMode('parametric',this)">Parametric VaR</button>
          <button class="tab-btn" onclick="setVarMode('historical',this)">Historical VaR</button>
          <button class="tab-btn" onclick="setVarMode('compare',this)">Compare both</button>
        </div>
        <div class="chart-controls-grid">
          <div class="ctrl-row"><label class="ctrl-label">Portfolio daily vol (£)</label><input type="range" id="m8-pvol" min="500" max="10000" step="100" value="3089"><span class="ctrl-val" id="m8-pvol-out">£3,089</span></div>
          <div class="ctrl-row"><label class="ctrl-label">Confidence level</label><input type="range" id="m8-conf" min="90" max="99" step="1" value="99"><span class="ctrl-val" id="m8-conf-out">99%</span></div>
          <div class="ctrl-row"><label class="ctrl-label">Horizon (days)</label><input type="range" id="m8-horiz" min="1" max="10" step="1" value="1"><span class="ctrl-val" id="m8-horiz-out">1 day</span></div>
        </div>
        <div class="chart-metrics-4">
          <div class="metric-card"><div class="metric-label">Parametric VaR</div><div class="metric-value" id="m8-pvar" style="color:#dc2626">—</div></div>
          <div class="metric-card"><div class="metric-label">Historical VaR</div><div class="metric-value" id="m8-hvar">—</div></div>
          <div class="metric-card"><div class="metric-label">Expected shortfall</div><div class="metric-value" id="m8-es" style="color:#dc2626">—</div></div>
          <div class="metric-card"><div class="metric-label">Horizon</div><div class="metric-value" id="m8-horiz-display">1 day</div></div>
        </div>
        <div style="position:relative;height:260px"><canvas id="m8-chart"></canvas></div>
        <div class="chart-insight" id="m8-insight"></div>
      </div>`;

    case 9: return `
      <div class="chart-section">
        <h3 class="chart-title">Full VaR calculator — enter your portfolio</h3>
        <div class="var-inputs">
          <div class="input-header-row"><span></span><span>Face value (£m)</span><span>Coupon (%)</span><span>Maturity (yrs)</span></div>
          <div class="input-row"><span>Bond A</span><input type="number" id="m9-fva" value="10" min="1" max="100"><input type="number" id="m9-cpa" value="3" min="1" max="10" step="0.5"><input type="number" id="m9-mta" value="2" min="1" max="10"></div>
          <div class="input-row"><span>Bond B</span><input type="number" id="m9-fvb" value="5" min="1" max="100"><input type="number" id="m9-cpb" value="5" min="1" max="10" step="0.5"><input type="number" id="m9-mtb" value="5" min="1" max="10"></div>
          <div class="input-row"><span>Bond C</span><input type="number" id="m9-fvc" value="8" min="1" max="100"><input type="number" id="m9-cpc" value="4" min="1" max="10" step="0.5"><input type="number" id="m9-mtc" value="10" min="1" max="10"></div>
          <div style="display:flex;gap:12px;margin-top:12px;flex-wrap:wrap;align-items:center">
            <select id="m9-conf" style="font-size:13px;padding:5px 8px;border:1px solid #d1d5db;border-radius:6px"><option value="95">95%</option><option value="99" selected>99%</option></select>
            <select id="m9-horiz" style="font-size:13px;padding:5px 8px;border:1px solid #d1d5db;border-radius:6px"><option value="1" selected>1 day</option><option value="10">10 days</option></select>
            <button onclick="runVarCalc()" class="btn btn--primary btn--sm">Calculate VaR</button>
          </div>
        </div>
        <div id="m9-results" style="display:none;margin-top:1.5rem"></div>
      </div>`;

    case 10: return `
      <div class="chart-section">
        <h3 class="chart-title">Stress testing tool — portfolio DV01 by tenor (£/bp)</h3>
        <div id="m10-dv01-grid" style="display:grid;grid-template-columns:repeat(6,1fr);gap:4px;margin-bottom:1rem"></div>
        <div style="margin-bottom:.6rem;font-size:12px;font-weight:500;color:#374151">Select a scenario</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:1rem">
          <button class="scen-btn" onclick="applyStressScenario('pu',this)">+100bp parallel</button>
          <button class="scen-btn" onclick="applyStressScenario('pd',this)">−100bp parallel</button>
          <button class="scen-btn" onclick="applyStressScenario('st',this)">Steepening</button>
          <button class="scen-btn" onclick="applyStressScenario('fl',this)">Flattening</button>
          <button class="scen-btn" onclick="applyStressScenario('gfc',this)">2008 crisis</button>
          <button class="scen-btn" onclick="applyStressScenario('tap',this)">2013 taper</button>
          <button class="scen-btn" onclick="applyStressScenario('cov',this)">2020 COVID</button>
          <button class="scen-btn" onclick="applyStressScenario('h22',this)">2022 hikes</button>
        </div>
        <div class="chart-insight" id="m10-scen-desc" style="margin-bottom:1rem">Select a scenario or adjust sliders manually.</div>
        <div id="m10-sliders" style="margin-bottom:1rem"></div>
        <div class="chart-metrics">
          <div class="metric-card"><div class="metric-label">Stress P&amp;L</div><div class="metric-value" id="m10-pnl">£0</div></div>
          <div class="metric-card"><div class="metric-label">Worst tenor</div><div class="metric-value" id="m10-worst">—</div></div>
          <div class="metric-card"><div class="metric-label">vs 99% VaR</div><div class="metric-value" id="m10-var-ratio">—</div></div>
        </div>
        <div style="margin-top:1rem;font-size:12px;font-weight:500;color:#374151;margin-bottom:8px">P&amp;L by tenor</div>
        <div id="m10-bars"></div>
      </div>`;

    default: return '';
  }
}


// ── Module rendering ───────────────────────────────────────────

function loadModule(id) {
  currentModuleId = id;
  renderSidebar();
  updateProgressBar();

  const m = COURSE_CONTENT[id];

  const bc = document.getElementById('breadcrumb');
  if (bc) bc.innerHTML = `Module ${id} &mdash; <strong>${m.title}</strong>`;

  const contentArea = document.getElementById('contentArea');
  if (contentArea) {
    contentArea.innerHTML = buildModuleHTML(id, m);
  }

  // wire up quiz
  initQuiz(id);

  // wire up charts — modules 3–10 via charts-spec.js, 1–2 via charts.js
  if (typeof initModuleChart === 'function') initModuleChart(id);
  if (id === 1 && typeof initModule1Chart === 'function') initModule1Chart();
  if (id === 2 && typeof initModule2Chart === 'function') initModule2Chart();

  const main = document.getElementById('main');
  if (main) main.scrollTop = 0;

  closeSidebar();
}

function buildModuleHTML(id, m) {
  const objectivesLi = m.objectives.map(o => `<li>${o}</li>`).join('');

  const sections = m.sections.map(s => `
    <div class="card">
      <h2>${s.heading}</h2>
      ${s.body}
    </div>`).join('');

  const summaryRows = m.summary.map(r => `
    <tr>
      <td><strong>${r.concept}</strong></td>
      <td>${r.formula}</td>
      <td>${r.meaning}</td>
    </tr>`).join('');

  const chartHTML = getChartHTML(id);

  return `
    <div class="module-header">
      <span class="module-tag">Module ${id} of 10</span>
      <h1>${m.title}</h1>
      <p style="color:var(--text-muted);font-size:.97rem;margin-bottom:1.1rem">${m.subtitle}</p>
      <div class="objectives">
        <h4>Learning objectives</h4>
        <ul>${objectivesLi}</ul>
      </div>
    </div>

    ${sections}

    <div class="card">
      <h2>Summary</h2>
      <div style="overflow-x:auto">
        <table class="summary-table">
          <thead><tr><th>Concept</th><th>Formula / value</th><th>Meaning</th></tr></thead>
          <tbody>${summaryRows}</tbody>
        </table>
      </div>
    </div>

    ${chartHTML}

    <div id="quiz-container-${id}"></div>

    <div style="height:2rem"></div>`;
}

function loadEvaluation() {
  window.location.href = 'evaluation/evaluation.html';
}


// ── Mobile sidebar ─────────────────────────────────────────────

function closeSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  if (sidebar) sidebar.classList.remove('open');
  if (overlay) overlay.classList.remove('visible');
}


// ── Boot ───────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  renderSidebar();
  updateProgressBar();

  // demo mode (charts-spec.js)
  if (typeof initDemoMode === 'function') initDemoMode();

  const hamburger = document.getElementById('hamburger');
  const overlay = document.getElementById('sidebarOverlay');
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      document.getElementById('sidebar').classList.toggle('open');
      overlay.classList.toggle('visible');
    });
  }
  if (overlay) overlay.addEventListener('click', closeSidebar);

  // load first incomplete module
  const p = getProgress();
  const firstIncomplete = MODULE_IDS.find(id => !p.completed.includes(id));
  loadModule(firstIncomplete || 1);
});
