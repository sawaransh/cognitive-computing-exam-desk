(() => {
  const questionMenu = document.querySelector('.erm-question-menu');
  const compactLayout = matchMedia('(max-width: 900px)');
  const setQuestionMenu = () => { questionMenu.open = !compactLayout.matches; };
  setQuestionMenu();
  compactLayout.addEventListener('change', setQuestionMenu);

  const key = studyDataKeys.ermAnswers;
  const editors = [...document.querySelectorAll('[data-erm-answer]')].map(form=>({
    form,
    id: form.dataset.ermAnswer,
    input: form.querySelector('textarea'),
    status: form.querySelector('[role="status"]'),
    saved: ''
  }));
  const backup = document.getElementById('erm-backup');
  const backupStatus = document.getElementById('erm-backup-status');

  function readAnswers() {
    const data = JSON.parse(localStorage.getItem(key) || '{}');
    return Object.fromEntries(Object.entries(data || {}).filter(([id,value])=>/^q\d+$/.test(id) && typeof value === 'string'));
  }

  function syncEditors(message) {
    try {
      const answers = readAnswers();
      for (const editor of editors) {
        if (editor.input.value !== editor.saved) continue;
        const previous = editor.saved;
        editor.saved = answers[editor.id] || '';
        editor.input.value = editor.saved;
        if (message && previous !== editor.saved) editor.status.textContent = message;
      }
    } catch {
      // Leave any entered text available if browser storage is blocked.
    }
  }

  syncEditors();
  const recovery = studyProgress.restore().then(restored=>{
    if (restored.includes('ermAnswers')) syncEditors('Answer restored from your local backup.');
  }).catch(()=>{});

  for (const editor of editors) {
    const {form,id,input,status} = editor;
    input.addEventListener('input',()=>{
      status.textContent = input.value === editor.saved ? '' : 'Unsaved changes.';
    });
    form.addEventListener('submit',async event=>{
      event.preventDefault();
      await recovery;
      try {
        const answers = readAnswers();
        answers[id] = input.value;
        localStorage.setItem(key,JSON.stringify(answers));
        studyProgress.changed();
        editor.saved = input.value;
        status.textContent = 'Answer saved on this device.';
      } catch {
        studyProgress.changed(false);
        status.textContent = 'Could not save the answer. Check that browser storage is enabled.';
      }
    });
  }

  window.addEventListener('storage',event=>{
    if (event.key === key || event.key === null) syncEditors('Saved answer updated from another tab.');
  });
  backup.addEventListener('click',async ()=>{
    backup.disabled = true;
    backupStatus.textContent = 'Saving backup…';
    try {
      await studyProgress.save();
      backupStatus.textContent = editors.some(editor=>editor.input.value !== editor.saved)
        ? 'Backup saved. Use Save answer to keep any unsaved changes.'
        : 'Backup saved on this device.';
    } catch {
      backupStatus.textContent = 'Could not save a backup. Check that cookies and browser storage are enabled.';
    } finally {
      backup.disabled = false;
    }
  });
})();
