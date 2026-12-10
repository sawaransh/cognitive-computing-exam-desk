const quizById = new Map(c2cQuizBank.map(question => [question.id, question]));
const quizKey = 'exam-desk:c2c-formula-quiz:v1';
const quiz = Object.fromEntries(
  [...document.querySelectorAll('[id^="quiz-"]')].map(element => [element.id.slice(5), element])
);
const resumeQuiz = document.createElement('button');
resumeQuiz.type = 'button';
resumeQuiz.className = 'secondary';
resumeQuiz.textContent = 'Resume current round';
resumeQuiz.hidden = true;
quiz.settings.append(resumeQuiz);

function shuffled(items) {
  const result = [...items];
  for (let last = result.length - 1; last > 0; last--) {
    const index = Math.floor(Math.random() * (last + 1));
    [result[last], result[index]] = [result[index], result[last]];
  }
  return result;
}

function readQuiz() {
  try {
    const saved = JSON.parse(localStorage.getItem(quizKey));
    if (!Array.isArray(saved?.round) || !saved.round.length || !Array.isArray(saved.responses)) return null;
    if (!Number.isInteger(saved.index) || saved.index < 0 || saved.index >= saved.round.length || saved.responses.length !== saved.round.length) return null;
    for (const [index, entry] of saved.round.entries()) {
      const question = quizById.get(entry?.id);
      const response = saved.responses[index];
      if (!question) return null;
      if (question.mode === 'recall') {
        const options = entry.options;
        if (!Array.isArray(options) || options.length !== question.options.length ||
            new Set(options).size !== options.length || !options.every(option => question.options.includes(option))) return null;
        if (response !== null && !options.includes(response)) return null;
      } else if (response !== null && !Number.isFinite(response)) return null;
      if (index < saved.index && response === null) return null;
      if (index > saved.index && response !== null) return null;
    }
    if (saved.finished && (saved.index !== saved.round.length - 1 || saved.responses.at(-1) === null)) return null;
    return saved;
  } catch {
    return null;
  }
}

let currentQuiz = readQuiz();
function saveQuiz() {
  try { localStorage.setItem(quizKey, JSON.stringify(currentQuiz)); } catch { /* The quiz still works for this page visit. */ }
}
function setQuizView(view) {
  for (const panel of ['setup', 'round', 'review']) quiz[panel].hidden = panel !== view;
}
function quizPool() {
  return c2cQuizBank.filter(question =>
    (quiz.topic.value === 'all' || question.topic === quiz.topic.value) &&
    (quiz.mode.value === 'all' || question.mode === quiz.mode.value)
  );
}
function updateQuizCount() {
  const count = quizPool().length;
  const maximum = quiz.length.value === 'all' ? count : Number(quiz.length.value);
  const size = Math.min(count, maximum);
  quiz.available.textContent = size + (size === 1 ? ' question' : ' questions') + ' in this round · ' + count + ' available';
  quiz.settings.querySelector('button[type=submit]').disabled = !size;
}
function showQuizSetup(moveFocus = true) {
  updateQuizCount();
  resumeQuiz.hidden = !currentQuiz || currentQuiz.finished;
  quiz.settings.querySelector('button[type=submit]').textContent = resumeQuiz.hidden ? 'Start quiz' : 'Start a new round';
  setQuizView('setup');
  if (moveFocus) quiz['setup-title'].focus();
}
function startQuiz(questions) {
  currentQuiz = {
    round: questions.map(question => ({ id: question.id, options: question.options ? shuffled(question.options) : [] })),
    index: 0,
    responses: questions.map(() => null),
    finished: false,
  };
  saveQuiz();
  renderQuizQuestion();
}
function correctQuizAnswer(question, response) {
  if (response === null) return false;
  if (question.mode === 'recall') return response === question.answer;
  return Math.abs(question.answer - response) < 1e-8;
}
function parseQuizNumber(input) {
  const text = input.trim().replace(/^\u2212/, '-');
  if (!/^[+-]?(?:(?:\d+|\d{1,3}(?:,\d{3})+|\d{1,2}(?:,\d{2})+,\d{3})(?:\.\d*)?|\.\d+)$/.test(text)) return null;
  const number = Number(text.replaceAll(',', ''));
  return Number.isFinite(number) ? number : null;
}
function quizStats() {
  let correct = 0;
  let answered = 0;
  const missed = [];
  currentQuiz.responses.forEach((response, index) => {
    if (response === null) return;
    answered++;
    const question = quizById.get(currentQuiz.round[index].id);
    if (correctQuizAnswer(question, response)) correct++;
    else missed.push({ question, response });
  });
  return { correct, answered, missed };
}
function quizAnswerLabel(question, answer) {
  if (question.mode === 'recall') return answer;
  return answer.toLocaleString('en-IN', {
    minimumFractionDigits: question.digits ?? 0,
    maximumFractionDigits: question.digits ?? 6,
  }) + (question.unit === '%' ? '%' : ' ' + question.unit);
}
function solutionNodes(question) {
  const explanation = document.createElement('p');
  explanation.textContent = question.reason;
  const work = document.createElement('div');
  work.className = 'c2c-quiz-worked';
  // The worked equation is static MathML authored in the local question bank.
  work.innerHTML = question.worked;
  const slide = document.createElement('a');
  slide.href = 'c2c-lectures.html?deck=' + question.topic + '&slide=' + question.slide;
  slide.textContent = 'Open slide ' + question.slide;
  slide.target = '_blank';
  slide.rel = 'noopener';
  slide.setAttribute('aria-label', slide.textContent + ' (new tab)');
  return [explanation, work, slide];
}
function renderQuizQuestion(moveFocus = true) {
  const { index, round, responses } = currentQuiz;
  const question = quizById.get(round[index].id);
  const response = responses[index];
  const checked = response !== null;
  const { correct, answered } = quizStats();

  setQuizView('round');
  quiz['progress-label'].textContent = 'Question ' + (index + 1) + ' of ' + round.length;
  quiz.score.textContent = correct + ' correct of ' + answered + ' answered';
  quiz.progress.max = round.length;
  quiz.progress.value = answered;
  quiz.prompt.textContent = question.prompt;
  quiz.response.replaceChildren();
  if (question.mode === 'recall') {
    const choices = document.createElement('fieldset');
    const legend = document.createElement('legend');
    legend.className = 'sr';
    legend.textContent = 'Choose one answer';
    choices.append(legend);
    for (const option of round[index].options) {
      const label = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'answer';
      input.value = option;
      input.checked = response === option;
      label.append(input, document.createTextNode(option));
      if (checked && option === question.answer) label.classList.add('quiz-correct');
      if (checked && input.checked && option !== question.answer) label.classList.add('quiz-incorrect');
      choices.append(label);
    }
    choices.disabled = checked;
    quiz.response.append(choices);
  } else {
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'text';
    input.inputMode = question.answer < 0 ? 'text' : 'decimal';
    input.name = 'answer';
    input.autocomplete = 'off';
    input.spellcheck = false;
    input.value = checked ? String(response) : '';
    input.readOnly = checked;
    input.maxLength = 32;
    label.className = 'c2c-quiz-number';
    label.textContent = 'Enter a number (' + question.unit + ')';
    label.append(input);
    quiz.response.append(label);
  }
  quiz.message.textContent = '';
  quiz.check.hidden = checked;
  quiz.next.hidden = !checked;
  quiz.next.textContent = index === round.length - 1 ? 'See results' : 'Next question';
  quiz.feedback.hidden = !checked;
  if (checked) {
    const right = correctQuizAnswer(question, response);
    const result = document.createElement('h3');
    result.textContent = right ? 'Correct' : 'Correct answer · ' + quizAnswerLabel(question, question.answer);
    quiz.feedback.dataset.result = right ? 'correct' : 'incorrect';
    quiz.feedback.replaceChildren(result, ...solutionNodes(question));
  }
  if (moveFocus) (checked ? quiz.feedback : quiz.prompt).focus();
}
function renderQuizReview(moveFocus = true) {
  const { correct, answered, missed } = quizStats();
  setQuizView('review');
  quiz.total.textContent = correct + ' out of ' + answered + ' correct.';
  quiz.retry.hidden = !missed.length;
  quiz.missed.replaceChildren();
  for (const { question, response } of missed) {
    const item = document.createElement('details');
    const summary = document.createElement('summary');
    summary.textContent = question.prompt;
    const comparison = document.createElement('p');
    comparison.textContent = 'Your answer: ' + quizAnswerLabel(question, response) +
      ' · Correct answer: ' + quizAnswerLabel(question, question.answer);
    item.append(summary, comparison, ...solutionNodes(question));
    quiz.missed.append(item);
  }
  if (moveFocus) quiz.finish.focus();
}

quiz.settings.addEventListener('change', updateQuizCount);
quiz.settings.addEventListener('submit', event => {
  event.preventDefault();
  const pool = shuffled(quizPool());
  const count = quiz.length.value === 'all' ? pool.length : Number(quiz.length.value);
  if (pool.length) startQuiz(pool.slice(0, count));
});
resumeQuiz.addEventListener('click', () => renderQuizQuestion());
quiz.question.addEventListener('submit', event => {
  event.preventDefault();
  const index = currentQuiz.index;
  if (currentQuiz.responses[index] !== null) return;
  const question = quizById.get(currentQuiz.round[index].id);
  const value = new FormData(quiz.question).get('answer');
  const response = question.mode === 'calculation' ? parseQuizNumber(value ?? '') : value;
  if (response === null) {
    quiz.message.textContent = question.mode === 'recall' ? 'Choose an answer first.' : 'Enter a number without the unit.';
    quiz.response.querySelector('input').focus();
    return;
  }
  currentQuiz.responses[index] = response;
  saveQuiz();
  renderQuizQuestion();
});
quiz.next.addEventListener('click', () => {
  if (currentQuiz.responses[currentQuiz.index] === null) return;
  if (currentQuiz.index + 1 < currentQuiz.round.length) {
    currentQuiz.index++;
    saveQuiz();
    renderQuizQuestion();
  } else {
    currentQuiz.finished = true;
    saveQuiz();
    renderQuizReview();
  }
});
quiz['settings-link'].addEventListener('click', () => showQuizSetup());
quiz.new.addEventListener('click', () => showQuizSetup());
quiz.retry.addEventListener('click', () => startQuiz(shuffled(quizStats().missed.map(entry => entry.question))));
const requestedTopic = new URLSearchParams(location.search).get('topic');
if ([...quiz.topic.options].some(option => option.value === requestedTopic)) quiz.topic.value = requestedTopic;
if (currentQuiz?.finished) renderQuizReview(false);
else if (currentQuiz) renderQuizQuestion(false);
else showQuizSetup(false);
