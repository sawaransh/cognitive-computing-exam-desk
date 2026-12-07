(() => {
  const byId = id=>document.getElementById(id);
  const search = byId('diagram-search');
  const lectureFilter = byId('diagram-lecture');
  const typeFilter = byId('diagram-type');
  const starredFilter = byId('diagram-starred');
  const grid = byId('diagram-grid');
  const template = byId('diagram-card');
  const empty = byId('diagram-empty');
  const reset = byId('diagram-reset');
  const backup = byId('diagram-backup');
  const backupStatus = byId('diagram-backup-status');
  const starKey = studyDataKeys.diagramStars;
  const lectures = new Map(lectureCatalog.map(lecture=>[lecture.id,lecture]));
  const diagrams = diagramCatalog.map(diagram=>({...diagram,lecture:lectures.get(diagram.deck)}));
  let stars = new Set();
  let starredOnly = false;

  function normalize(text) {
    return text.toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu,' ')
      .replace(/\b(ac 3|tf idf|find s)\b/g,match=>match.replace(' ',''))
      .trim();
  }

  const searchable = new Map(diagrams.map(({id,lecture,title,type,context})=>[
    id, normalize(`Lecture ${lecture.number} ${lecture.title} ${title} ${type} ${context}`)
  ]));

  function readStars() {
    try {
      const stored = JSON.parse(localStorage.getItem(starKey) || '[]');
      if (Array.isArray(stored)) stars = new Set(stored);
    } catch {
      // Leave the in-memory stars available if storage is blocked.
    }
  }

  function render(focusId = document.activeElement?.dataset.diagramId) {
    const query = normalize(search.value);
    const visible = diagrams.filter(diagram=>
      (!starredOnly || stars.has(diagram.id)) &&
      (!lectureFilter.value || diagram.deck === lectureFilter.value) &&
      (!typeFilter.value || diagram.type === typeFilter.value) &&
      searchable.get(diagram.id).includes(query)
    );
    visible.sort((left,right)=>Number(stars.has(right.id))-Number(stars.has(left.id)));
    const starCount = visible.filter(diagram=>stars.has(diagram.id)).length;
    byId('diagram-count').textContent = `${visible.length} of ${diagrams.length} entries${starCount ? ` · ${starCount} starred` : ''}`;
    reset.hidden = !search.value && !lectureFilter.value && !typeFilter.value && !starredOnly;
    empty.hidden = visible.length > 0;
    empty.textContent = starredOnly && !stars.size
      ? 'Star a diagram to keep it at the top of the library.'
      : 'No entries match these filters.';
    let focusTarget;
    const cards = visible.map(diagram=>{
      const card = template.content.firstElementChild.cloneNode(true);
      const meta = `Lecture ${diagram.lecture.number} · Slide ${diagram.slide}`;
      const source = `lectures.html?deck=${diagram.deck}&slide=${diagram.slide}`;
      const preview = card.querySelector('.diagram-preview');
      preview.href = source;
      preview.setAttribute('aria-label',`Preview ${diagram.title} on its original slide (new tab)`);
      card.querySelector('img').src = `lectures/${diagram.deck}/${diagram.slide}.webp`;
      card.querySelector('.diagram-type').textContent = diagram.type;
      card.querySelector('.diagram-source').textContent = meta;
      card.querySelector('h2').textContent = diagram.title;
      card.querySelector('.diagram-context').textContent = diagram.context;
      const link = card.querySelector('.diagram-open');
      link.href = source;
      link.setAttribute('aria-label',`Open original slide for ${diagram.title} (new tab)`);
      const star = card.querySelector('.diagram-star');
      const starred = stars.has(diagram.id);
      star.dataset.diagramId = diagram.id;
      star.setAttribute('aria-label',`Star ${diagram.title}`);
      star.setAttribute('aria-pressed',String(starred));
      star.title = starred ? 'Remove star' : 'Star diagram';
      star.firstElementChild.textContent = starred ? '★' : '☆';
      star.addEventListener('click',()=>toggleStar(diagram.id));
      if (focusId === diagram.id) focusTarget = star;
      return card;
    });
    grid.replaceChildren(...cards);
    if (focusId) (focusTarget || starredFilter).focus();
  }

  function toggleStar(id) {
    readStars();
    if (stars.has(id)) stars.delete(id);
    else stars.add(id);
    try {
      localStorage.setItem(starKey,JSON.stringify([...stars]));
    } catch {
      backupStatus.textContent = 'Browser storage is unavailable. Stars are available until you leave this page.';
    }
    render(id);
  }

  const decks = new Set(diagrams.map(diagram=>diagram.deck));
  for (const lecture of lectureCatalog) {
    if (decks.has(lecture.id)) lectureFilter.add(new Option(`Lecture ${lecture.number} · ${lecture.title}`,lecture.id));
  }
  const types = {Chart:'Charts',Diagram:'Diagrams',Flowchart:'Flowcharts',Table:'Tables'};
  for (const [type,label] of Object.entries(types)) typeFilter.add(new Option(label,type));

  search.addEventListener('input',()=>render());
  lectureFilter.addEventListener('change',()=>render());
  typeFilter.addEventListener('change',()=>render());
  starredFilter.addEventListener('click',()=>{
    starredOnly = !starredOnly;
    starredFilter.setAttribute('aria-pressed',String(starredOnly));
    render();
  });
  reset.addEventListener('click',()=>{
    search.value = lectureFilter.value = typeFilter.value = '';
    starredOnly = false;
    starredFilter.setAttribute('aria-pressed','false');
    lectureFilter.dispatchEvent(new Event('change',{bubbles:true}));
    typeFilter.dispatchEvent(new Event('change',{bubbles:true}));
    search.focus();
  });

  backup.addEventListener('click',async ()=>{
    backup.disabled = true;
    backupStatus.textContent = 'Saving backup…';
    try {
      await studyProgress.save({diagramStars:[...stars]});
      backupStatus.textContent = 'Backup saved on this device.';
    } catch {
      backupStatus.textContent = 'Could not save a backup. Check that cookies and browser storage are enabled.';
    } finally {
      backup.disabled = false;
    }
  });

  window.addEventListener('storage',event=>{
    if (event.key === starKey || event.key === null) {
      readStars();
      render();
    }
  });

  readStars();
  render();
  studyProgress.restore().then(restored=>{
    if (!restored.includes('diagramStars')) return;
    readStars();
    render();
    backupStatus.textContent = 'Diagram stars restored from your local backup.';
  }).catch(()=>{ /* The index remains available if backup recovery fails. */ });
})();
