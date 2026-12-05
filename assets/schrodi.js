import { copy, topicsForPage } from './schrodi-pistes.js?v=2';

if (window.self === window.top && !evaluationMode()) mount();

function evaluationMode() {
  return document.documentElement.hasAttribute('data-schrodi-disabled') ||
    new URLSearchParams(location.search).get('schrodi') === 'off';
}

function pageLanguage() {
  const lang = document.documentElement.lang.split('-')[0].toLowerCase();
  return Object.hasOwn(copy, lang) ? lang : 'ca';
}

function mount() {
  const root = document.createElement('div');
  root.id = 'schrodi';
  root.hidden = true;
  root.innerHTML = `
    <button type="button" class="schrodi-launch" aria-controls="schrodi-panel" aria-haspopup="dialog" aria-expanded="false">
      <img alt="" width="40" height="40"><span>Schrödi</span>
    </button>
    <dialog id="schrodi-panel" aria-labelledby="schrodi-title">
      <header class="schrodi-header">
        <h2 id="schrodi-title"><img alt="Schrödi" width="44" height="44"></h2>
        <label class="schrodi-language"><span></span>
          <select>
            <option value="ca" lang="ca">Català</option>
            <option value="es" lang="es">Español</option>
            <option value="en" lang="en">English</option>
          </select>
        </label>
        <button type="button" class="schrodi-close">×</button>
      </header>
      <div class="schrodi-content">
        <p class="schrodi-welcome"></p>
        <label class="schrodi-topic"><span></span><select></select></label>
        <div class="schrodi-hint" role="status" aria-atomic="true"></div>
      </div>
      <div class="schrodi-actions"><button type="button" class="schrodi-next"></button></div>
    </dialog>`;
  const launch = root.querySelector('.schrodi-launch');
  const panel = root.querySelector('dialog');
  const language = root.querySelector('.schrodi-language select');
  const close = root.querySelector('.schrodi-close');
  const welcome = root.querySelector('.schrodi-welcome');
  const topic = root.querySelector('.schrodi-topic select');
  const hint = root.querySelector('.schrodi-hint');
  const next = root.querySelector('.schrodi-next');
  const content = root.querySelector('.schrodi-content');
  const style = document.createElement('link');
  style.rel = 'stylesheet';
  style.href = new URL('./schrodi.css?v=2', import.meta.url);
  style.addEventListener('load', () => { root.hidden = false; }, { once: true });
  const logo = new URL('./favicon-192.png', import.meta.url);
  for (const image of root.querySelectorAll('img')) image.src = logo.href;
  document.head.append(style);
  document.body.append(root);

  let lang = pageLanguage();
  let topics = topicsForPage();
  let hintCount = 0;

  function renderHint() {
    const hints = topics[topic.value][lang].slice(1);
    const labels = copy[lang];
    hint.textContent = hints[hintCount - 1] ?? '';
    if (hintCount === hints.length) next.textContent = labels.finish;
    else next.textContent = hintCount === 0 ? labels.first : labels.next;
  }

  function translate() {
    const labels = copy[lang];
    const selected = topic.value;
    root.lang = lang;
    root.dir = 'ltr';
    language.value = lang;
    language.previousElementSibling.textContent = labels.language;
    launch.setAttribute('aria-label', labels.open);
    close.setAttribute('aria-label', labels.close);
    welcome.textContent = labels.welcome;
    topic.previousElementSibling.textContent = labels.choose;
    topic.replaceChildren(...Object.entries(topics).map(([key, data]) => new Option(data[lang][0], key)));
    if (Object.hasOwn(topics, selected)) topic.value = selected;
    renderHint();
  }

  function resetHints() {
    hintCount = 0;
    renderHint();
    content.scrollTop = 0;
  }

  function updateContext() {
    const currentTopics = topicsForPage();
    if (Object.keys(currentTopics).join() === Object.keys(topics).join()) return;
    topics = currentTopics;
    topic.value = '';
    hintCount = 0;
    translate();
  }

  topic.addEventListener('change', resetHints);
  language.addEventListener('change', () => {
    lang = language.value;
    translate();
  });
  next.addEventListener('click', () => {
    const total = topics[topic.value][lang].length - 1;
    if (hintCount === total) {
      panel.close();
      return;
    }
    hintCount += 1;
    renderHint();
    content.scrollTop = content.scrollHeight;
  });
  launch.addEventListener('click', () => {
    updateContext();
    resetHints();
    panel.show();
    launch.setAttribute('aria-expanded', 'true');
    topic.focus();
  });
  close.addEventListener('click', () => panel.close());
  panel.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    event.stopPropagation();
    panel.close();
  });
  panel.addEventListener('close', () => {
    launch.setAttribute('aria-expanded', 'false');
    launch.focus();
  });
  window.addEventListener('hashchange', updateContext);
  window.addEventListener('popstate', updateContext);
  const observer = new MutationObserver(() => {
    const disabled = evaluationMode();
    if (disabled && panel.open) panel.close();
    root.toggleAttribute('data-evaluation', disabled);
    const nextLanguage = pageLanguage();
    if (nextLanguage !== lang) {
      lang = nextLanguage;
      translate();
    }
  });
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'data-schrodi-disabled'] });
  translate();
}
