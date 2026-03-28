// ================================================================
// quiz.js — module quiz engine
// Reads from: data/module-quizzes.js (MODULE_QUIZZES)
// Calls:      markComplete(moduleId) and loadModule(id) from app.js
// ================================================================

function initQuiz(moduleId) {
  const container = document.getElementById(`quiz-container-${moduleId}`);
  if (!container) return;

  const data = MODULE_QUIZZES[moduleId];
  if (!data || !data.questions) {
    container.innerHTML = '';
    return;
  }

  // reset state for this attempt
  const state = {
    answers: new Array(data.questions.length).fill(null),
  };

  renderQuizShell(container, data, state, moduleId);

  // add skip button if demo mode is available
  if (typeof addSkipButton === 'function') addSkipButton(moduleId);
}

function renderQuizShell(container, data, state, moduleId) {
  const qHtml = data.questions.map((q, qi) => `
    <div class="quiz-question" id="qq-${qi}">
      <div class="quiz-question__num">Question ${qi + 1} of ${data.questions.length}</div>
      <div class="quiz-question__text">${q.q}</div>
      <div class="quiz-options" id="opts-${qi}">
        ${q.opts.map((opt, oi) => `
          <div class="quiz-option" data-qi="${qi}" data-oi="${oi}" role="button" tabindex="0">
            <span class="quiz-option__indicator"></span>
            <span>${opt}</span>
          </div>`).join('')}
      </div>
      <div class="quiz-explanation hidden" id="exp-${qi}"></div>
    </div>`).join('');

  container.innerHTML = `
    <div class="quiz-card">
      <div class="quiz-card__header">
        <span class="quiz-card__title">Module Quiz</span>
        <span class="quiz-card__counter" id="quizCounter">0 / ${data.questions.length} answered</span>
      </div>
      ${qHtml}
      <div id="quizResult"></div>
    </div>`;

  // attach click handlers to every option
  container.querySelectorAll('.quiz-option').forEach(optEl => {
    const handler = () => {
      const qi = parseInt(optEl.dataset.qi);
      const oi = parseInt(optEl.dataset.oi);
      if (state.answers[qi] !== null) return; // already locked
      state.answers[qi] = oi;
      lockQuestion(container, data.questions[qi], qi, state);
      updateCounter(container, state, data.questions.length);
      if (state.answers.every(a => a !== null)) {
        showQuizResult(container, data, state, moduleId);
      }
    };
    optEl.addEventListener('click', handler);
    optEl.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') handler(); });
  });
}

function lockQuestion(container, question, qi, state) {
  const selectedOi = state.answers[qi];
  const opts = container.querySelectorAll(`[data-qi="${qi}"]`);

  opts.forEach(opt => {
    const oi = parseInt(opt.dataset.oi);
    opt.classList.add('locked');
    opt.setAttribute('tabindex', '-1');
    if (oi === question.ans) opt.classList.add('correct');
    if (oi === selectedOi && selectedOi !== question.ans) opt.classList.add('incorrect');
    if (oi === selectedOi) opt.classList.add('selected');
  });

  // show explanation
  const expEl = container.querySelector(`#exp-${qi}`);
  if (expEl) {
    expEl.textContent = question.explanation;
    expEl.classList.remove('hidden');
  }
}

function updateCounter(container, state, total) {
  const answered = state.answers.filter(a => a !== null).length;
  const counter = container.querySelector('#quizCounter');
  if (counter) counter.textContent = `${answered} / ${total} answered`;
}

function showQuizResult(container, data, state, moduleId) {
  const total = data.questions.length;
  const score = state.answers.filter((a, i) => a === data.questions[i].ans).length;
  const passed = score >= 3;

  const resultEl = container.querySelector('#quizResult');
  if (!resultEl) return;

  if (passed) {
    markComplete(moduleId);
    const nextId = moduleId < 10 ? moduleId + 1 : null;
    resultEl.innerHTML = `
      <div class="quiz-result quiz-result--pass">
        <div>
          <strong>Score: ${score}/${total}</strong> &mdash; Module complete
        </div>
        ${nextId
          ? `<button class="btn btn--primary btn--sm" onclick="loadModule(${nextId})">Next module &rarr;</button>`
          : `<button class="btn btn--primary btn--sm" onclick="loadEvaluation()">Final assessment &rarr;</button>`
        }
      </div>`;
  } else {
    resultEl.innerHTML = `
      <div class="quiz-result quiz-result--fail">
        <div>
          <strong>Score: ${score}/${total}</strong> &mdash; Score 3/4 to complete this module
        </div>
        <button class="btn btn--outline btn--sm" onclick="initQuiz(${moduleId})">Try again</button>
      </div>`;
  }

  // scroll to result
  resultEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
