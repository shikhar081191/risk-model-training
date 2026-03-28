// ================================================================
// evaluation.js — final 15-question timed assessment
// Reads from: data/evaluation-questions.js
//             (EVALUATION_QUESTIONS, EVALUATION_CONFIG)
// ================================================================

const evalState = {
  answers: [],       // null or index of selected option
  currentQ: 0,
  timeRemaining: 0,
  timerInterval: null,
  submitted: false,
  startTime: null,
};


// ── Timer ──────────────────────────────────────────────────────

function startTimer() {
  evalState.startTime = Date.now();
  evalState.timerInterval = setInterval(() => {
    evalState.timeRemaining = Math.max(0, evalState.timeRemaining - 1);
    updateTimerDisplay();
    if (evalState.timeRemaining === 0) {
      submitEvaluation(true);
    }
  }, 1000);
}

function updateTimerDisplay() {
  const el = document.getElementById('evalTimer');
  if (!el) return;
  const t = evalState.timeRemaining;
  const m = Math.floor(t / 60);
  const s = t % 60;
  el.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  el.className = 'eval-timer';
  if (t < 300) el.classList.add('warning');
  if (t <  60) el.classList.add('danger');
}


// ── Question rendering ─────────────────────────────────────────

function goToQuestion(qi) {
  evalState.currentQ = qi;
  renderQuestion(qi);
  updateDots();
  updateNavButtons();
  updateSubmitButton();
}

function renderQuestion(qi) {
  const q = EVALUATION_QUESTIONS[qi];
  const answered = evalState.answers[qi] !== null;
  const selectedOi = evalState.answers[qi];

  const optsHtml = q.opts.map((opt, oi) => {
    let cls = 'quiz-option';
    if (answered) cls += ' locked';
    if (oi === selectedOi) cls += ' selected';
    return `<div class="${cls}" data-oi="${oi}" role="button" tabindex="${answered ? -1 : 0}">
      <span class="quiz-option__indicator"></span>
      <span>${opt}</span>
    </div>`;
  }).join('');

  document.getElementById('questionArea').innerHTML = `
    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.5rem;margin-bottom:.85rem">
        <span class="module-tag">${q.module} &mdash; ${q.topic}</span>
        <span style="font-size:.8rem;color:var(--text-muted)">Question ${qi + 1} of ${EVALUATION_QUESTIONS.length}</span>
      </div>
      <div style="font-size:1rem;font-weight:500;color:var(--grey-800);margin-bottom:1.1rem;line-height:1.6">${q.q}</div>
      <div class="quiz-options" id="evalOpts">${optsHtml}</div>
    </div>`;

  // attach handlers if not yet answered
  if (!answered) {
    document.querySelectorAll('#evalOpts .quiz-option').forEach(optEl => {
      const handler = () => {
        const oi = parseInt(optEl.dataset.oi);
        evalState.answers[qi] = oi;
        renderQuestion(qi);   // re-render to lock UI
        updateDots();
        updateSubmitButton();
        // auto-advance after short delay
        if (qi < EVALUATION_QUESTIONS.length - 1) {
          setTimeout(() => goToQuestion(qi + 1), 450);
        }
      };
      optEl.addEventListener('click', handler);
      optEl.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') handler(); });
    });
  }
}


// ── Dot nav ────────────────────────────────────────────────────

function buildDots() {
  const dotsEl = document.getElementById('evalDots');
  dotsEl.innerHTML = EVALUATION_QUESTIONS.map((_, i) =>
    `<div class="eval-dot ${i === 0 ? 'active' : ''}"
          role="button" tabindex="0"
          aria-label="Question ${i + 1}"
          data-qi="${i}">${i + 1}</div>`
  ).join('');

  dotsEl.querySelectorAll('.eval-dot').forEach(dot => {
    const handler = () => goToQuestion(parseInt(dot.dataset.qi));
    dot.addEventListener('click', handler);
    dot.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') handler(); });
  });
}

function updateDots(revealResults) {
  document.querySelectorAll('.eval-dot').forEach((dot, i) => {
    dot.className = 'eval-dot';
    const answered = evalState.answers[i] !== null;
    if (revealResults && answered) {
      const correct = evalState.answers[i] === EVALUATION_QUESTIONS[i].ans;
      dot.classList.add(correct ? 'correct' : 'incorrect');
    } else if (answered) {
      dot.classList.add('answered');
    }
    if (i === evalState.currentQ && !revealResults) dot.classList.add('active');
  });
}


// ── Nav buttons ────────────────────────────────────────────────

function updateNavButtons() {
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  if (prevBtn) prevBtn.disabled = evalState.currentQ === 0;
  if (nextBtn) nextBtn.disabled = evalState.currentQ === EVALUATION_QUESTIONS.length - 1;
}

function updateSubmitButton() {
  const btn = document.getElementById('submitBtn');
  if (!btn) return;
  const answered = evalState.answers.filter(a => a !== null).length;
  const total = EVALUATION_QUESTIONS.length;
  btn.textContent = answered === total
    ? 'Submit assessment ✓'
    : `Submit assessment (${answered}/${total} answered)`;
}


// ── Submission & results ───────────────────────────────────────

function submitEvaluation(timedOut = false) {
  if (evalState.submitted) return;
  evalState.submitted = true;
  clearInterval(evalState.timerInterval);

  // fill any unanswered questions with -1 (wrong)
  evalState.answers = evalState.answers.map(a => a === null ? -1 : a);

  const elapsed = EVALUATION_CONFIG.timeLimitSeconds - evalState.timeRemaining;
  const score = evalState.answers.filter((a, i) => a === EVALUATION_QUESTIONS[i].ans).length;
  const passed = score >= EVALUATION_CONFIG.passMarkQuestions;

  updateDots(true); // show correct/incorrect on dots

  renderResults(score, elapsed, passed, timedOut);
}

function renderResults(score, elapsed, passed, timedOut) {
  // module breakdown
  const moduleMap = {};
  EVALUATION_QUESTIONS.forEach((q, i) => {
    if (!moduleMap[q.module]) moduleMap[q.module] = { total: 0, correct: 0, topic: q.topic };
    moduleMap[q.module].total++;
    if (evalState.answers[i] === q.ans) moduleMap[q.module].correct++;
  });

  const breakdownRows = Object.entries(moduleMap).map(([mod, data]) => {
    const pct = Math.round((data.correct / data.total) * 100);
    const ok = pct >= 50;
    return `<div class="module-feedback-row">
      <span style="font-weight:500">${mod}</span>
      <span style="color:var(--text-muted)">${data.correct}/${data.total}</span>
      <span class="mf-tag ${ok ? 'mf-tag--ok' : 'mf-tag--weak'}">${ok ? 'Good' : 'Revisit'}</span>
    </div>`;
  }).join('');

  const mm = Math.floor(elapsed / 60);
  const ss = elapsed % 60;
  const timeStr = `${mm}m ${ss < 10 ? '0' : ''}${ss}s`;

  const pct = Math.round((score / EVALUATION_CONFIG.totalQuestions) * 100);

  document.getElementById('evalContent').innerHTML = `
    <div class="eval-results ${passed ? 'eval-results--pass' : 'eval-results--fail'}">

      ${timedOut ? `<div style="text-align:center;font-size:.85rem;color:#b45309;background:#fef3c7;padding:.6rem 1rem;border-radius:6px;margin-bottom:1.25rem">Time expired — assessment submitted automatically</div>` : ''}

      <div class="eval-results__score">${score}/${EVALUATION_CONFIG.totalQuestions} &nbsp; <span style="font-size:1.5rem;font-weight:400">(${pct}%)</span></div>
      <div class="eval-results__label">
        ${passed ? '✓ Pass &mdash; you have met the 73% pass mark' : `✗ Not passed &mdash; score ${EVALUATION_CONFIG.passMarkQuestions}/${EVALUATION_CONFIG.totalQuestions} (73%) to pass`}
      </div>
      <div style="text-align:center;color:var(--text-muted);font-size:.88rem;margin-bottom:1.5rem">
        Time taken: <strong>${timeStr}</strong>
      </div>

      <div class="module-feedback">
        <h4>Module-by-module breakdown</h4>
        ${breakdownRows}
      </div>

      ${!passed ? `
        <div style="margin-top:1.25rem;padding:1rem 1.1rem;background:var(--blue-pale);border:1px solid var(--grey-200);border-radius:8px;font-size:.88rem;color:var(--grey-700)">
          <strong>Suggestion:</strong> Review modules marked &ldquo;Revisit&rdquo; before retaking the assessment.
        </div>` : `
        <div style="margin-top:1.25rem;padding:1rem 1.1rem;background:var(--green-pale);border:1px solid #bbf7d0;border-radius:8px;font-size:.88rem;color:#15803d">
          <strong>Well done.</strong> You have demonstrated a solid foundation in market risk modelling.
        </div>`
      }

      <div style="display:flex;gap:.75rem;margin-top:1.75rem;justify-content:center;flex-wrap:wrap">
        <a href="../course.html" class="btn btn--outline">Back to course</a>
        <button class="btn btn--primary" onclick="location.reload()">Retake assessment</button>
      </div>

    </div>`;

  // hide nav
  const nav = document.getElementById('evalNav');
  if (nav) nav.style.display = 'none';

  // stop timer display
  const timerEl = document.getElementById('evalTimer');
  if (timerEl) timerEl.style.opacity = '.4';
}


// ── Boot ───────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  const total = EVALUATION_QUESTIONS.length;

  // init state
  evalState.answers = new Array(total).fill(null);
  evalState.timeRemaining = EVALUATION_CONFIG.timeLimitSeconds;

  // build dots
  buildDots();

  // render first question
  renderQuestion(0);
  updateNavButtons();
  updateSubmitButton();

  // start timer
  updateTimerDisplay();
  startTimer();

  // nav button handlers
  document.getElementById('prevBtn').addEventListener('click', () => {
    if (evalState.currentQ > 0) goToQuestion(evalState.currentQ - 1);
  });
  document.getElementById('nextBtn').addEventListener('click', () => {
    if (evalState.currentQ < total - 1) goToQuestion(evalState.currentQ + 1);
  });
  document.getElementById('submitBtn').addEventListener('click', () => {
    if (!evalState.submitted) submitEvaluation(false);
  });
});
