const byId = id => document.getElementById(id);
const state = { paper:'est', topic:'', marks:'', completion:'', query:'', sort:'number', direction:1, savedOnly:false };
const viewer = { paper:null, question:null, page:1 };
const savedKey = 'cognitive-exam-desk.saved.v1';
const doneKey = 'cognitive-exam-desk.done.v1';
const paperKey = 'cognitive-exam-desk.paper.v1';

try {
  const previousPaper = localStorage.getItem(paperKey);
  if (previousPaper === 'all' || papers.some(paper => paper.id === previousPaper)) state.paper = previousPaper;
} catch {
  // The default paper remains available when browser storage is blocked.
}

function loadFlags(key) {
  try {
    const stored = JSON.parse(localStorage.getItem(key) || '[]');
    return new Set(Array.isArray(stored) ? stored : []);
  } catch {
    return new Set();
  }
}

const saved = loadFlags(savedKey);
const done = loadFlags(doneKey);
const starts = {
  est:{'1A':.35,'1B':.51,'2A':.538,'2B':.591,'3A':.655,'3B':.832,'4A':.87,'4B':.043,'5A':.08,'5B':.24,'6A':.34,'6B':.72},
  dec25:{'1':.255,'2A':.58,'2B':.6,'2C':.64,'3A':.848,'3B':.236,'4A':.275,'4B':.324,'5A':.38,'5B':.488,'6A':.57,'6B':.602,'7A':.731,'7B':.857},
  ucs712:{'1A':.318,'1B':.381,'2A':.426,'2B':.449,'3A':.493,'3B':.664,'4A':.362,'4B':.441,'5A':.47,'5B':.546,'6A':.579,'6B':.627},
  summer:{'1A':.355,'1B':.547,'2A':.626,'2B':.702,'3A':.825,'3B':.136,'4A':.214,'4B':.323,'5':.373,'6A':.743,'6B':.815}
};
const escapeHtml = str => String(str).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const option = (value,label) => `<option value="${escapeHtml(value)}">${escapeHtml(label)}</option>`;
const asset = path => window.examAssets?.[path] || path;
const percent = (marks,max) => `${Math.round(1000 * marks / max) / 10}%`;
const total = rows => rows.reduce((sum,q) => sum + q.marks,0);
const pageLabel = q => q.page === q.lastPage ? `p. ${q.page}` : `pp. ${q.page}–${q.lastPage}`;
const questionLabel = q => `Q${q.number}`;
const normalize = value => String(value).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const joinedHyphens = value => value.replace(/(?<=[a-z0-9])[-–](?=[a-z0-9])/gi,'');
const activePaper = () => papers.find(paper => paper.id === state.paper);
const paperRows = () => questions.filter(q => state.paper === 'all' || q.paper.id === state.paper);
const filters = ['search','topic','marks','completion'];

function showProgress() {
  const rows = paperRows();
  const completed = rows.filter(q => done.has(q.id)).length;
  byId('progress').textContent = `${completed} / ${rows.length} done`;
}

function setDone(id, checked) {
  if (checked) done.add(id);
  else done.delete(id);
  try { localStorage.setItem(doneKey,JSON.stringify([...done])); } catch {}
  showProgress();

  if (state.completion) {
    showRows();
  } else {
    const row = byId('rows').querySelector(`[data-id="${id}"]`);
    if (row) {
      row.querySelector('.done-box').checked = checked;
      row.classList.toggle('is-done',checked);
    }
  }
  const viewerDone = byId('viewer-done');
  if (viewerDone && viewer.question?.id === id) viewerDone.checked = checked;
}

function showPaper() {
  const paper = activePaper();
  try { localStorage.setItem(paperKey, state.paper); } catch {}
  byId('paper-title').textContent = paper?.name || 'All question papers';
  byId('paper-code').textContent = paper?.code || 'UCS420 + UCS712';
  byId('paper-date').textContent = paper?.date || '2024–2026';
  byId('paper-rule').textContent = paper?.rule || 'Browse the four papers in your study priority order.';
  byId('preview').hidden = !paper;
  byId('max-marks').textContent = paper ? paper.max + ' marks' : '40–50 per paper';
  byId('entries').textContent = paperRows().length;
  byId('listed-marks').textContent = total(paperRows()) + ' marks';
  byId('explorer-help').textContent = 'Open a question for its original page, lecture references and worked solution.';
  showProgress();
  byId('papers').querySelectorAll('button').forEach(button => {
    if (button.dataset.paper === state.paper) button.setAttribute('aria-current','true');
    else button.removeAttribute('aria-current');
  });
  showFilters();
  showWeights();
  showRows();
}

function showFilters() {
  const rows = paperRows();
  const topics = [...new Set(rows.flatMap(q => q.topics))].sort();
  const marks = [...new Set(rows.map(q => q.marks))].sort((a,b) => a-b);
  byId('topic').innerHTML = option('','All topics') + topics.map(topic => option(topic,topic)).join('');
  byId('marks').innerHTML = option('','Any marks') + marks.map(mark => option(mark,mark + ' marks')).join('');
  byId('search').value = state.query;
  byId('topic').value = state.topic;
  byId('marks').value = state.marks;
  byId('completion').value = state.completion;
}

function showWeights() {
  const totals = new Map();
  for (const q of paperRows()) totals.set(q.topics[0],(totals.get(q.topics[0]) || 0) + q.marks);
  const buttons = [...totals].sort((a,b) => b[1]-a[1]).map(([topic,mark]) =>
    `<button type="button" class="secondary" data-topic="${escapeHtml(topic)}">${escapeHtml(topic)} · ${mark} marks</button>`
  );
  byId('weights').innerHTML = `<p>Totals use the primary topic and include optional questions. Choose a topic to filter.</p><div class="weight-buttons">${buttons.join('')}</div>`;
}

function showRows() {
  const scoped = paperRows();
  const terms = normalize(joinedHyphens(state.query)).split(' ').filter(Boolean);
  const matched = scoped.filter(q => {
    const aliases = [[N,'NLP'],[C,'CSP'],[M,'ML']].filter(([topic]) => q.topics.includes(topic)).map(([,alias]) => alias);
    const source = [questionLabel(q),'Q '+q.number,q.paper.code,q.paper.name,...q.topics,...aliases,q.subtopic,q.prompt,q.data,...q.refs].join(' ');
    const content = normalize(source + ' ' + joinedHyphens(source));
    return (!state.savedOnly || saved.has(q.id))
      && (!state.topic || q.topics.includes(state.topic))
      && (!state.marks || q.marks === Number(state.marks))
      && (!state.completion || done.has(q.id) === (state.completion === 'done'))
      && terms.every(term => term.length < 3 ? content.split(' ').includes(term) : content.includes(term));
  });
  const compare = {
    number:(a,b) => papers.indexOf(a.paper)-papers.indexOf(b.paper) || a.order-b.order,
    topics:(a,b) => a.topics[0].localeCompare(b.topics[0]),
    subtopic:(a,b) => a.subtopic.localeCompare(b.subtopic),
    marks:(a,b) => a.marks-b.marks
  };
  matched.sort((a,b) => state.direction * compare[state.sort](a,b) || compare.number(a,b));
  document.querySelectorAll('th[data-key]').forEach(th => {
    const current = th.dataset.key === state.sort;
    if (current) th.setAttribute('aria-sort',state.direction === 1 ? 'ascending' : 'descending');
    else th.removeAttribute('aria-sort');
    th.querySelector('span').textContent = current ? (state.direction === 1 ? '▴' : '▾') : '↕';
  });
  byId('saved-count').textContent = saved.size;
  byId('review').setAttribute('aria-pressed',state.savedOnly);
  byId('results').textContent = `${matched.length} of ${scoped.length} entries · ${total(matched)} listed marks`;
  byId('mode').textContent = state.savedOnly ? 'Saved questions only' : '';
  byId('rows').innerHTML = matched.length ? matched.map(q => {
    const label = questionLabel(q);
    const location = state.paper === 'all' ? q.paper.code+' · '+q.paper.date.slice(-4)+' · '+pageLabel(q) : pageLabel(q);
    const fullLabel = escapeHtml(label+', '+q.paper.code+' '+q.paper.name);
    return `<tr data-id="${q.id}" class="${done.has(q.id) ? 'is-done' : ''}">
      <td class="q-cell"><button type="button" class="question" aria-label="Preview ${label}, ${escapeHtml(q.paper.code+' '+q.paper.name)}">${label}</button><span class="page-label">${location}</span></td>
      <td class="topics-cell">${q.topics.map(topic => `<button type="button" class="tag" data-topic="${escapeHtml(topic)}" title="Filter by ${escapeHtml(topic)}">${escapeHtml(topic)}</button>`).join('')}</td>
      <td class="description"><strong>${escapeHtml(q.subtopic)}</strong><small>${escapeHtml(q.prompt)}</small></td>
      <td class="mark-cell"><strong>${q.marks} pts</strong><small>${percent(q.marks,q.paper.max)} of exam</small></td>
      <td class="done-cell"><label><input type="checkbox" class="done-box" aria-label="Mark ${fullLabel} as done" ${done.has(q.id) ? 'checked' : ''}></label></td>
      <td><button type="button" class="save" aria-pressed="${saved.has(q.id)}" aria-label="Save ${label}, ${escapeHtml(q.paper.code+' '+q.paper.name)}">${saved.has(q.id) ? '★' : '☆'}</button></td>
    </tr>`;
  }).join('') : '<tr><td class="empty" colspan="6">No questions match this view. Try clearing a filter or choosing another paper.</td></tr>';
}

function clearFilters() {
  Object.assign(state,{query:'',topic:'',marks:'',completion:'',savedOnly:false,sort:'number',direction:1});
}

function filterTopic(topic) {
  state.topic = state.topic === topic ? '' : topic;
  byId('topic').value = state.topic;
  showRows();
  byId('topic').focus();
}

function openViewer(paper, question=null) {
  viewer.paper = paper;
  const options = questions.filter(q => q.paper.id === paper.id).map(q => option(q.id,`${questionLabel(q)} · ${q.subtopic}`));
  byId('jump').innerHTML = option('','Paper overview') + options.join('');
  byId('viewer-title').textContent = paper.code+' · '+paper.name;
  byId('viewer-meta').textContent = paper.date+' · '+paper.max+' marks';
  byId('pdf').href = asset(`papers/${paper.id}.pdf`);
  byId('pdf').download = paper.file;
  byId('zoom').value = '100';
  byId('scan').style.width = '100%';
  byId('viewer').showModal();
  chooseQuestion(question);
}

function chooseQuestion(question) {
  viewer.question = question;
  const solution = question && solutions[question.id];
  const traceFactory = question && traceFactories[question.id];
  byId('jump').value = question?.id || '';
  byId('transcript').innerHTML = question ? `
    <h3>${questionLabel(question)} · ${escapeHtml(question.subtopic)}</h3>
    <p><strong>${question.marks} marks · ${percent(question.marks,question.paper.max)} of exam · ${pageLabel(question)}</strong></p>
    <label class="viewer-done"><input type="checkbox" class="done-box" id="viewer-done" ${done.has(question.id) ? 'checked' : ''}> Mark as done</label>
    <p>${escapeHtml(question.prompt)}</p>
    ${solution ? `<details class="worked"><summary><span class="reveal">Reveal solution</span><span class="hide-solution">Hide solution</span></summary><div class="solution-body"><p class="solution-credit">Worked answer prepared for practice</p>
      ${traceFactory ? `<section class="trace" aria-label="Algorithm simulation">
        <div class="trace-heading"><h4>Step-through simulation</h4><span class="trace-title"></span></div>
        <label hidden>Algorithm or run <select class="trace-mode"></select></label>
        <label>Jump to step <select class="trace-jump"></select></label>
        <div class="trace-controls"><button type="button" class="secondary trace-prev">Previous step</button><button type="button" class="secondary trace-next">Next step</button><span class="trace-count" role="status"></span></div>
        <div class="trace-content" aria-live="polite"></div>
      </section>` : ''}
      ${solution}</div></details>` : ''}
    ${question.data ? `<p class="given">${escapeHtml(question.data)}</p>` : ''}
    <h4>Lecture references</h4><ul>${question.refs.map(ref => '<li>'+escapeHtml(ref)+'</li>').join('')}</ul>
  ` : `<h3>Paper overview</h3><p>${escapeHtml(viewer.paper.rule)}</p><p>Select a question for a readable prompt, any transcribed data and lecture references.</p>`;
  if (traceFactory) {
    const details = document.querySelector('#transcript .worked');
    details.addEventListener('toggle', () => {
      if (details.open) mountTrace(details.querySelector('.trace'),traceFactory(question));
    }, {once:true});
  }
  document.querySelector('.viewer-text').scrollTop = 0;
  showPage(question?.page || 1, Boolean(question));
}

function showPage(page, align=false) {
  viewer.page = page;
  const img = byId('scan');
  const scroller = byId('scan-scroll');
  byId('prev').disabled = page === 1;
  byId('next').disabled = page === viewer.paper.pages;
  byId('page-status').textContent = `Page ${page} of ${viewer.paper.pages}`;
  img.alt = `Original ${viewer.paper.code} ${viewer.paper.name}, page ${page}. Readable question details are available in the question selector.`;
  const alignScan = () => {
    const fraction = align ? starts[viewer.paper.id][viewer.question.number] : 0;
    scroller.scrollTo({top:Math.max(0,img.clientHeight * fraction - 28),left:0});
  };
  img.onload = alignScan;
  img.src = asset(`papers/${viewer.paper.id}-${page}.jpg`);
  if (img.complete) requestAnimationFrame(alignScan);
}

byId('papers').innerHTML = papers.map(p =>
  `<button type="button" class="paper-tab" data-paper="${p.id}"><span class="tab-top"><strong>${p.code}</strong><small>${p.priority}</small></span><span class="tab-name">${p.name}</span></button>`
).join('') + '<button type="button" class="paper-tab all-paper" data-paper="all"><span class="tab-name">All papers</span></button>';
byId('papers').addEventListener('click', event => {
  const button = event.target.closest('button[data-paper]');
  if (!button) return;
  const savedOnly = state.savedOnly;
  clearFilters();
  state.savedOnly = savedOnly;
  state.paper = button.dataset.paper;
  showPaper();
});
byId('review').addEventListener('click', () => {
  const turnOn = !state.savedOnly;
  clearFilters();
  state.savedOnly = turnOn;
  if (turnOn) state.paper = 'all';
  showPaper();
});
for (const id of filters) byId(id).addEventListener(id === 'search' ? 'input' : 'change', () => {
  state[id === 'search' ? 'query' : id] = byId(id).value;
  showRows();
});
byId('reset').addEventListener('click', () => {
  clearFilters();
  showFilters();
  showRows();
  byId('search').focus();
});
byId('weights-toggle').addEventListener('click', () => {
  byId('weights').hidden = !byId('weights').hidden;
  byId('weights-toggle').setAttribute('aria-expanded',!byId('weights').hidden);
});
byId('weights').addEventListener('click', event => {
  const tag = event.target.closest('[data-topic]');
  if (tag) filterTopic(tag.dataset.topic);
});
document.querySelector('thead').addEventListener('click', event => {
  const th = event.target.closest('th[data-key]');
  if (!th) return;
  state.direction = state.sort === th.dataset.key ? -state.direction : (th.dataset.key === 'marks' ? -1 : 1);
  state.sort = th.dataset.key;
  showRows();
});
byId('rows').addEventListener('click', event => {
  if (event.target.closest('.done-cell')) return;
  const row = event.target.closest('tr[data-id]');
  if (!row) return;
  const q = questions.find(question => question.id === row.dataset.id);
  const tag = event.target.closest('[data-topic]');
  if (tag) {
    filterTopic(tag.dataset.topic);
  } else if (event.target.closest('.save')) {
    if (saved.has(q.id)) saved.delete(q.id);
    else saved.add(q.id);
    try { localStorage.setItem(savedKey,JSON.stringify([...saved])); } catch {}
    showRows();
    (byId('rows').querySelector(`[data-id="${q.id}"] .save`) || byId('review')).focus();
  } else {
    if (!event.target.closest('.question')) row.querySelector('.question').focus();
    openViewer(q.paper,q);
  }
});
byId('rows').addEventListener('change', event => {
  if (!event.target.matches('.done-box')) return;
  setDone(event.target.closest('tr').dataset.id,event.target.checked);
  if (state.completion) byId('completion').focus();
});
byId('transcript').addEventListener('change', event => {
  if (event.target.id === 'viewer-done') setDone(viewer.question.id,event.target.checked);
});
byId('preview').addEventListener('click', () => openViewer(activePaper()));
byId('close').addEventListener('click', () => byId('viewer').close());
byId('jump').addEventListener('change', event => chooseQuestion(questions.find(q => q.id === event.target.value)));
byId('prev').addEventListener('click', () => showPage(viewer.page-1));
byId('next').addEventListener('click', () => showPage(viewer.page+1));
byId('zoom').addEventListener('change', event => {
  const scroller = byId('scan-scroll');
  const img = byId('scan');
  const fraction = scroller.scrollTop / img.clientHeight;
  img.style.width = event.target.value+'%';
  scroller.scrollTop = fraction * img.clientHeight;
});
window.addEventListener('storage', event => {
  if (event.key !== savedKey && event.key !== doneKey && event.key !== null) return;
  for (const [key, flags] of [[savedKey, saved], [doneKey, done]]) {
    if (event.key !== key && event.key !== null) continue;
    flags.clear();
    loadFlags(key).forEach(id => flags.add(id));
  }
  showProgress();
  showRows();
  const viewerDone = byId('viewer-done');
  if (viewerDone) viewerDone.checked = done.has(viewer.question.id);
});
showPaper();
