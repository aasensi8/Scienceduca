import { copy, topicsForPage } from './schrodi-pistes.js?v=1';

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
        <h2 id="schrodi-title">Schrödi</h2>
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
        <div class="schrodi-transcript" role="log" aria-live="polite"></div>
        <div class="schrodi-actions"><button type="button" class="schrodi-next"></button></div>
      </div>
    </dialog>`;
  const launch = root.querySelector('.schrodi-launch');
  const panel = root.querySelector('dialog');
  const language = root.querySelector('.schrodi-language select');
  const close = root.querySelector('.schrodi-close');
  const welcome = root.querySelector('.schrodi-welcome');
  const topic = root.querySelector('.schrodi-topic select');
  const transcript = root.querySelector('.schrodi-transcript');
  const next = root.querySelector('.schrodi-next');
  const content = root.querySelector('.schrodi-content');
  const style = document.createElement('link');
  style.rel = 'stylesheet';
  style.href = new URL('./schrodi.css?v=1', import.meta.url);
  style.addEventListener('load', () => { root.hidden = false; }, { once: true });
  launch.querySelector('img').src = new URL('./favicon-192.png', import.meta.url);
  document.head.append(style);
  document.body.append(root);

  let lang = pageLanguage();
  let topics = topicsForPage();
  let hintCount = 0;

  function updateNext() {
    const hints = topics[topic.value]?.[lang];
    next.hidden = !hints || hintCount >= hints.length - 1;
  }

  function message(text, parent = transcript) {
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    parent.append(paragraph);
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
    next.textContent = labels.next;

    const rendered = document.createDocumentFragment();
    const hints = topics[topic.value][lang].slice(1);
    for (const hint of hints.slice(0, hintCount)) message(hint, rendered);
    if (hintCount === hints.length) message(labels.done, rendered);
    transcript.replaceChildren(rendered);
    updateNext();
  }

  function resetHints() {
    hintCount = 0;
    transcript.replaceChildren();
    content.scrollTop = 0;
    updateNext();
  }

  function updateContext() {
    const currentTopics = topicsForPage();
    if (Object.keys(currentTopics).join() === Object.keys(topics).join()) return;
    topics = currentTopics;
    topic.value = '';
    resetHints();
    translate();
  }

  topic.addEventListener('change', resetHints);
  language.addEventListener('change', () => {
    lang = language.value;
    translate();
  });
  next.addEventListener('click', () => {
    const hints = topics[topic.value][lang].slice(1);
    if (hintCount >= hints.length) return;
    message(hints[hintCount++]);
    if (hintCount === hints.length) {
      message(copy[lang].done);
      transcript.tabIndex = -1;
      transcript.focus({ preventScroll: true });
    }
    updateNext();
    content.scrollTop = content.scrollHeight;
  });
  launch.addEventListener('click', () => {
    updateContext();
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
