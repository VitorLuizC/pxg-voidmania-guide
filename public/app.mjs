import { PHASES, SOURCES, UPDATED } from './data.mjs';

/**
 * @typedef {import('./data.mjs').Block} Block
 * @typedef {import('./data.mjs').Step} Step
 * @typedef {{done: string[], reveal: boolean}} Saved
 * @typedef {{done: Set<string>, reveal: boolean}} State
 */

export const STORAGE_KEY = 'pxg-tools:voidmania-guide:v1';

/** @type {Step[]} */
export const STEPS = PHASES.flatMap((p) => p.steps);

/** @type {State} */
export const state = { done: new Set(), reveal: false };

/**
 * @param {string} tag
 * @param {string} [text]
 * @param {string} [cls]
 * @returns {HTMLElement}
 */
function el(tag, text, cls) {
  const e = document.createElement(tag);
  if (text !== undefined) e.textContent = text;
  if (cls) e.className = cls;
  return e;
}

/** @returns {Saved | null} */
function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
    if (!raw || !Array.isArray(raw.done)) return null;
    return { done: raw.done.filter((/** @type {unknown} */ id) => STEPS.some((s) => s.id === id)), reveal: raw.reveal === true };
  } catch {
    return null;
  }
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ done: [...state.done], reveal: state.reveal }));
  } catch {}
}

/**
 * @param {string[]} items
 * @returns {HTMLElement}
 */
function list(items) {
  const ul = el('ul');
  for (const item of items) ul.append(el('li', item));
  return ul;
}

/**
 * @param {string[]} head
 * @param {string[][]} rows
 * @returns {HTMLElement}
 */
function table(head, rows) {
  const wrap = el('div', undefined, 'table-wrap');
  const t = el('table');
  const tr = el('tr');
  for (const h of head) tr.append(el('th', h));
  const thead = el('thead');
  thead.append(tr);
  t.append(thead);
  const body = el('tbody');
  for (const row of rows) {
    const r = el('tr');
    for (const c of row) r.append(el('td', c));
    body.append(r);
  }
  t.append(body);
  wrap.append(t);
  return wrap;
}

/**
 * @param {Block} b
 * @returns {HTMLElement}
 */
function block(b) {
  switch (b.k) {
    case 'p': return el('p', b.t);
    case 'ul': return list(b.items);
    case 'h': return el('h4', b.t);
    case 'table': return table(b.head, b.rows);
    case 'warn': return el('p', b.t, 'note warn-note');
    case 'tip': {
      const n = el('p', b.t, 'note tip');
      n.append(el('span', `Dica de ${b.from}`, 'from'));
      return n;
    }
  }
}

/**
 * @param {Step} s
 * @returns {HTMLElement}
 */
function stepCard(s) {
  const card = el('article', undefined, 'panel step');
  card.id = s.id;
  const head = el('div', undefined, 'step-head');
  const box = /** @type {HTMLInputElement} */ (el('input'));
  box.type = 'checkbox';
  box.autocomplete = 'off';
  box.setAttribute('aria-label', `Concluir: ${s.title}`);
  box.addEventListener('change', () => {
    if (box.checked) state.done.add(s.id);
    else state.done.delete(s.id);
    save();
    update();
  });
  const titles = el('div');
  titles.append(el('h3', s.title));
  const badges = el('div', undefined, 'badges');
  for (const src of s.sources) badges.append(el('span', src, `badge ${src}`));
  titles.append(badges);
  head.append(box, titles);
  const det = /** @type {HTMLDetailsElement} */ (el('details', undefined, 'spoiler'));
  det.append(el('summary', 'Spoiler: passo a passo detalhado'));
  const body = el('div', undefined, 'spoiler-body');
  for (const b of s.spoiler) body.append(block(b));
  det.append(body);
  card.append(head, el('p', s.summary, 'summary'), det);
  return card;
}

function build() {
  const guide = /** @type {HTMLElement} */ (document.getElementById('guide'));
  const toc = /** @type {HTMLElement} */ (document.getElementById('toc'));
  for (const p of PHASES) {
    const section = el('section', undefined, 'phase');
    section.append(el('h2', p.title));
    toc.append(el('h2', p.title));
    for (const s of p.steps) {
      section.append(stepCard(s));
      const a = /** @type {HTMLAnchorElement} */ (el('a', s.title));
      a.href = `#${s.id}`;
      a.dataset.step = s.id;
      toc.append(a);
    }
    guide.append(section);
  }
  const sources = /** @type {HTMLElement} */ (document.getElementById('sources'));
  for (const s of SOURCES) {
    const li = el('li');
    const a = /** @type {HTMLAnchorElement} */ (el('a', s.label));
    a.href = s.url;
    a.rel = 'noreferrer noopener';
    a.target = '_blank';
    li.append(a, document.createTextNode(`: ${s.note}`));
    sources.append(li);
  }
}

export function update() {
  const total = STEPS.length;
  const done = state.done.size;
  for (const s of STEPS) {
    const card = /** @type {HTMLElement} */ (document.getElementById(s.id));
    const isDone = state.done.has(s.id);
    card.dataset.done = String(isDone);
    /** @type {HTMLInputElement} */ (card.querySelector('.step-head input')).checked = isDone;
    const a = /** @type {HTMLElement} */ (document.querySelector(`#toc a[data-step="${s.id}"]`));
    a.dataset.done = String(isDone);
    if (state.reveal) /** @type {HTMLDetailsElement} */ (card.querySelector('details')).open = true;
  }
  /** @type {HTMLInputElement} */ (document.getElementById('reveal')).checked = state.reveal;
  /** @type {HTMLProgressElement} */ (document.getElementById('progress')).value = total ? done / total : 0;
  /** @type {HTMLElement} */ (document.getElementById('progress-text')).textContent = `${done.toLocaleString('pt-BR')} de ${total.toLocaleString('pt-BR')} etapas concluídas`;
}

/**
 * @param {boolean} on
 */
function setReveal(on) {
  state.reveal = on;
  for (const d of document.querySelectorAll('details.spoiler')) /** @type {HTMLDetailsElement} */ (d).open = on;
  save();
  update();
}

function init() {
  const saved = load();
  if (saved) {
    state.done = new Set(saved.done);
    state.reveal = saved.reveal;
  }
  /** @type {HTMLElement} */ (document.getElementById('updated')).textContent = UPDATED;
  build();
  /** @type {HTMLInputElement} */ (document.getElementById('reveal')).addEventListener('change', (e) => setReveal(/** @type {HTMLInputElement} */ (e.target).checked));
  /** @type {HTMLElement} */ (document.getElementById('reset')).addEventListener('click', () => {
    if (!confirm('Limpar o progresso de todas as etapas? Isso não apaga mais nada.')) return;
    state.done.clear();
    save();
    update();
  });
  update();
  document.body.dataset.ready = 'true';
}

init();
