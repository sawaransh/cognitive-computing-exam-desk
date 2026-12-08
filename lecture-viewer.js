const byId = id => document.getElementById(id);
const isErm = document.body.dataset.subject === 'erm';
const key = isErm ? 'cognitive-exam-desk.erm-lectures.v1' : 'cognitive-exam-desk.lectures.v1';
const lecturePage = isErm ? 'erm-lectures.html' : 'lectures.html';
const deckLabel = isErm ? 'Unit' : 'Lecture';
const sourcePdf = byId('lecture-pdf');
const position = {deck:null, slide:1};
const documents = new Map();
const image = byId('lecture-slide');
const scroller = byId('slides-viewport');
const transcript = byId('lecture-transcript');
const jump = byId('slide-number');
const picker = byId('lecture-picker');
const links = new Map();
let visits = {last:null, slides:{}};

try {
  const stored = JSON.parse(localStorage.getItem(key) || 'null');
  if (stored && stored.slides && typeof stored.slides === 'object') visits = stored;
} catch {
  // Navigation still works when browser storage is unavailable.
}

function slideLink(deck, slide) {
  return lecturePage + '?' + new URLSearchParams({deck:deck.id,slide});
}

function validSlide(value, deck) {
  const slide = Number(value);
  return Number.isInteger(slide) && slide >= 1 && slide <= deck.count ? slide : null;
}

function rememberSlide() {
  visits.last = position.deck.id;
  visits.slides[position.deck.id] = position.slide;
  links.get(position.deck.id).href = slideLink(position.deck,position.slide);
  try { localStorage.setItem(key,JSON.stringify(visits)); } catch {}
}

function showZoom() {
  const value = byId('slide-zoom').value;
  image.style.width = value === 'fit' ? '' : value + '%';
  image.classList.toggle('is-zoomed',value !== 'fit');
}

function loadImage() {
  byId('slide-error').hidden = true;
  image.hidden = false;
  image.src = `lectures/${position.deck.id}/${position.slide}.webp`;
  image.alt = `Slide ${position.slide} of ${position.deck.count} from ${position.deck.title}`;
  scroller.scrollTo(0,0);
}

async function showText() {
  if (!transcript.open) return;
  const {deck,slide} = position;
  const target = byId('slide-text');
  if (!documents.has(deck.id)) {
    documents.set(deck.id,fetch(`lectures/${deck.id}/text.json`).then(response=>{
      if (!response.ok) throw new Error('Text unavailable');
      return response.json();
    }));
  }
  target.textContent = 'Loading slide text…';
  try {
    const slides = await documents.get(deck.id);
    if (position.deck !== deck || position.slide !== slide) return;
    target.textContent = slides[slide-1] || 'No selectable text was recovered from this slide. View the slide image above.';
  } catch {
    documents.delete(deck.id);
    if (position.deck === deck && position.slide === slide) target.textContent = 'Slide text is unavailable. Close and reopen this panel to retry.';
  }
}

function showSlide(slide, updateAddress=true) {
  if (!validSlide(slide,position.deck)) return;
  position.slide = slide;
  const {deck} = position;
  byId('slide-status').textContent = `Slide ${slide} of ${deck.count}`;
  byId('slide-prev').disabled = slide === 1;
  byId('slide-next').disabled = slide === deck.count;
  jump.max = deck.count;
  jump.value = slide;
  if (sourcePdf) sourcePdf.href = `erm-assets/${encodeURIComponent(deck.filename)}#page=${slide}`;
  loadImage();
  showText();
  rememberSlide();
  if (updateAddress) history.replaceState(null,'',slideLink(deck,slide));
}

function showDeck(deck, slide, fromClick=false) {
  position.deck = deck;
  byId('lecture-number').textContent = `${deckLabel} ${deck.number}`;
  byId('lecture-count').textContent = `${deck.count} slides`;
  byId('lecture-title').textContent = deck.title;
  byId('lecture-source').textContent = `Source file · ${deck.filename}`;
  byId('slide-zoom').value = 'fit';
  showZoom();
  for (const [id,link] of links) {
    if (id === deck.id) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
  picker.value = deck.id;

  if (fromClick) history.pushState(null,'',slideLink(deck,slide));
  showSlide(slide,false);
  if (fromClick && matchMedia('(max-width: 740px)').matches) byId('lecture-viewer').focus();
}

function restoreLocation() {
  const params = new URLSearchParams(location.search);
  const deck = lectureCatalog.find(item=>item.id === params.get('deck'))
    || lectureCatalog.find(item=>item.id === visits.last) || lectureCatalog[0];
  const slide = validSlide(params.get('slide'),deck) || validSlide(visits.slides[deck.id],deck) || 1;
  if (params.get('deck') !== deck.id || params.get('slide') !== String(slide)) {
    history.replaceState(null,'',slideLink(deck,slide));
  }
  showDeck(deck,slide);
}

for (const deck of lectureCatalog) {
  const link = document.createElement('a');
  link.className = 'paper-tab lecture-link';
  link.href = slideLink(deck,validSlide(visits.slides[deck.id],deck) || 1);
  const label = document.createElement('span');
  label.className = 'lecture-link-meta';
  label.textContent = `${deckLabel} ${deck.number} · ${deck.count} slides`;
  const title = document.createElement('strong');
  title.className = 'tab-name';
  title.textContent = deck.title;
  link.append(label,title);
  link.addEventListener('click',event=>{
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (position.deck === deck) {
      byId('lecture-viewer').focus();
      return;
    }
    showDeck(deck,validSlide(visits.slides[deck.id],deck) || 1,true);
  });
  links.set(deck.id,link);
  byId('lecture-list').append(link);
  const choice = document.createElement('option');
  choice.value = deck.id;
  choice.textContent = `${deckLabel} ${deck.number} · ${deck.title}`;
  picker.append(choice);
}

picker.addEventListener('change',event=>{
  const deck = lectureCatalog.find(item=>item.id === event.target.value);
  if (deck) showDeck(deck,validSlide(visits.slides[deck.id],deck) || 1,true);
});
byId('lecture-search').addEventListener('input',event=>{
  const normalize = text => text.toLowerCase().replace(/–/g,'-');
  const terms = normalize(event.target.value).trim().split(/\s+/);
  let visible = 0;
  for (const [index,deck] of lectureCatalog.entries()) {
    const available = normalize(`${deckLabel} ${deck.number} ${deck.title} ${deck.filename}`);
    const match = terms.every(term=>available.includes(term));
    links.get(deck.id).hidden = !match;
    picker.options[index+1].hidden = !match;
    picker.options[index+1].disabled = !match;
    if (match) visible++;
  }
  byId('no-lectures').hidden = visible > 0;
  picker.disabled = visible === 0;
  picker.value = links.get(position.deck.id).hidden ? '' : position.deck.id;
});
byId('slide-prev').addEventListener('click',()=>showSlide(position.slide-1));
byId('slide-next').addEventListener('click',()=>showSlide(position.slide+1));
byId('slide-jump').addEventListener('submit',event=>{
  event.preventDefault();
  showSlide(jump.valueAsNumber);
});
byId('slide-zoom').addEventListener('change',showZoom);
byId('retry-slide').addEventListener('click',loadImage);
image.addEventListener('error',()=>{
  image.hidden = true;
  byId('slide-error').hidden = false;
});
transcript.addEventListener('toggle',showText);
scroller.addEventListener('keydown',event=>{
  if (event.target !== scroller || image.classList.contains('is-zoomed')) return;
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  showSlide(position.slide + (event.key === 'ArrowLeft' ? -1 : 1));
});
window.addEventListener('popstate',restoreLocation);
restoreLocation();
