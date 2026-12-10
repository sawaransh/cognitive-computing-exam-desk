const formulaLibrary = document.querySelector('#formula-library');
const formulaTopic = document.querySelector('#formula-topic');
const formulaSearch = document.querySelector('#formula-search');
const formulaResults = document.querySelector('#formula-results');

async function loadFormulaLibrary() {
  try {
    const response = await fetch('c2c-lectures.html');
    if (!response.ok) throw new Error('Formula data unavailable');
    const lecture = new DOMParser().parseFromString(await response.text(), 'text/html');
    const topics = [...formulaTopic.options].slice(1).map(option => {
      const sheet = lecture.querySelector('dialog[data-formula-deck="' + option.value + '"]');
      const content = sheet?.querySelector('.lecture-formula-content');
      if (!content) throw new Error('Missing formula sheet');
      const section = document.createElement('section');
      const heading = document.createElement('h2');
      section.className = 'panel c2c-library-topic';
      heading.textContent = option.textContent;
      section.append(heading, content);
      const groups = [...section.querySelectorAll('details')].map(group => ({
        group,
        rows: [...group.querySelectorAll('tbody tr')].map(row => ({
          row,
          text: (heading.textContent + ' ' + group.querySelector('summary').textContent + ' ' + row.textContent).toLowerCase(),
        })),
      }));
      return { id: option.value, section, groups };
    });
    formulaLibrary.replaceChildren(...topics.map(topic => topic.section));

    const initialTopic = new URLSearchParams(location.search).get('topic');
    if (topics.some(topic => topic.id === initialTopic)) formulaTopic.value = initialTopic;
    const quizLink = document.querySelector('.c2c-formula-hero .preview-button');
    let wasSearching = false;
    function filter() {
      const terms = formulaSearch.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      const searching = terms.length > 0;
      let matches = 0;
      for (const { id, section, groups } of topics) {
        const selected = formulaTopic.value === 'all' || formulaTopic.value === id;
        let topicMatches = 0;
        for (const { group, rows } of groups) {
          let groupMatches = 0;
          for (const { row, text } of rows) {
            row.hidden = !terms.every(term => text.includes(term));
            if (!row.hidden) groupMatches++;
          }
          if (searching && !wasSearching) group.dataset.openBeforeSearch = String(group.open);
          if (!searching && wasSearching) group.open = group.dataset.openBeforeSearch === 'true';
          if (searching && groupMatches) group.open = true;
          group.hidden = groupMatches === 0;
          topicMatches += groupMatches;
        }
        section.hidden = !selected || topicMatches === 0;
        if (selected) matches += topicMatches;
      }
      wasSearching = searching;
      formulaResults.textContent = matches ? matches + (matches === 1 ? ' formula or worked example' : ' formulas and worked examples') : 'No formulas match your search.';
      quizLink.href = formulaTopic.value === 'all' ? 'c2c-formula-quiz.html' : 'c2c-formula-quiz.html?topic=' + formulaTopic.value;
    }
    formulaSearch.addEventListener('input', filter);
    formulaTopic.addEventListener('change', filter);
    filter();
  } catch {
    const link = document.createElement('a');
    link.href = 'c2c-lectures.html';
    link.textContent = 'Open the individual lecture sheets';
    formulaResults.replaceChildren('The formula library could not load. ', link);
  }
}
loadFormulaLibrary();
