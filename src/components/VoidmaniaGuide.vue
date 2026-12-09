<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import GuideBlock from './GuideBlock.vue';
import { PHASES, SOURCES, UPDATED } from '../data.mjs';
import { loadProgress, saveProgress } from '../state.mjs';

/**
 * @typedef {import('../../public/data.mjs').Step} Step
 */

const props = defineProps({
  phases: { type: Array, default: () => PHASES },
  sources: { type: Array, default: () => SOURCES },
  updated: { type: String, default: UPDATED },
});

const done = ref([]);
const reveal = ref(false);
const ready = ref(false);
const guideEl = ref(null);

const steps = computed(() => /** @type {Step[]} */ (props.phases.flatMap((/** @type {any} */ phase) => phase.steps)));
const total = computed(() => steps.value.length);
const progressText = computed(() => `${done.value.length.toLocaleString('pt-BR')} de ${total.value.toLocaleString('pt-BR')} etapas concluídas`);

/**
 * @param {string} id
 * @returns {boolean}
 */
const isDone = (id) => done.value.includes(id);

/**
 * @param {boolean} open
 */
function applyReveal(open) {
  guideEl.value?.querySelectorAll('details.spoiler').forEach((details) => {
    /** @type {HTMLDetailsElement} */ (details).open = open;
  });
}

onMounted(() => {
  const saved = loadProgress(localStorage, steps.value.map((step) => step.id));
  if (saved) {
    done.value = saved.done;
    reveal.value = saved.reveal;
  }
  ready.value = true;
  nextTick(() => applyReveal(reveal.value));
  window.addEventListener('storage', onStorage);
});

onBeforeUnmount(() => window.removeEventListener('storage', onStorage));

function onStorage() {
  const saved = loadProgress(localStorage, steps.value.map((step) => step.id));
  if (!saved) return;
  done.value = saved.done;
  reveal.value = saved.reveal;
  nextTick(() => applyReveal(reveal.value));
}

watch(reveal, (open) => {
  if (!ready.value) return;
  applyReveal(open);
  saveProgress(localStorage, done.value, open);
});

watch(
  done,
  () => {
    if (!ready.value) return;
    saveProgress(localStorage, done.value, reveal.value);
  },
  { deep: true },
);

/**
 * @param {string} id
 * @param {boolean} checked
 */
function toggleStep(id, checked) {
  done.value = checked ? [...new Set([...done.value, id])] : done.value.filter((value) => value !== id);
}

function reset() {
  if (!window.confirm('Limpar o progresso de todas as etapas? Isso não apaga mais nada.')) return;
  done.value = [];
}
</script>

<template>
  <div class="pxg-app voidmania-guide">
    <header class="top">
      <div>
        <h1>Guia da Voidmania</h1>
        <p class="pxg-muted">Passo a passo com spoilers, recompensas, itens e dicas de jogadores. Dados da wiki e do fórum do PokeXGames, atualizados em {{ props.updated }}.</p>
      </div>
      <div class="actions">
        <label class="pxg-check"><input v-model="reveal" type="checkbox" autocomplete="off" data-testid="voidmania-reveal"> Mostrar todos os spoilers</label>
        <button class="pxg-btn" type="button" data-testid="voidmania-reset" @click="reset">Limpar progresso</button>
      </div>
    </header>

    <section class="pxg-panel overview" aria-label="Resumo">
      <dl class="facts">
        <dt>Level</dt><dd>525 (Nightmare World 80)</dd>
        <dt>Pré-requisito</dt><dd>Dimensional Mountain Quest e Griseous Orb na bag</dd>
        <dt>Entrada</dt><dd>Voidmania Rift Crystal, craftado na Styx's Workshop (Alakazam's Lair)</dd>
        <dt>1ª conclusão</dt><dd>75kk EXP, 1,1kk NW EXP e Team Galactic Suitcase</dd>
        <dt>Depois</dt><dd>15kk EXP, 100k NW EXP e itens por conclusão; Turnback Cave semanal</dd>
      </dl>
      <div class="progress">
        <p role="status" data-testid="voidmania-progress-text">{{ progressText }}</p>
        <progress :value="total ? done.length / total : 0" max="1" data-testid="voidmania-progress"></progress>
      </div>
    </section>

    <div class="split">
      <nav class="pxg-panel toc" aria-label="Etapas" data-testid="voidmania-toc">
        <template v-for="phase in props.phases" :key="phase.id">
          <h2>{{ phase.title }}</h2>
          <a v-for="step in phase.steps" :key="step.id" :href="`#${step.id}`" :data-step="step.id" :data-done="String(isDone(step.id))">{{ step.title }}</a>
        </template>
      </nav>

      <main ref="guideEl" class="guide" data-testid="voidmania-guide">
        <section v-for="phase in props.phases" :key="phase.id" class="phase">
          <h2>{{ phase.title }}</h2>
          <article v-for="step in phase.steps" :id="step.id" :key="step.id" class="pxg-panel step" :data-done="String(isDone(step.id))">
            <div class="step-head">
              <input
                type="checkbox"
                :checked="isDone(step.id)"
                :aria-label="`Concluir: ${step.title}`"
                autocomplete="off"
                @change="toggleStep(step.id, /** @type {HTMLInputElement} */ ($event.target).checked)"
              >
              <div>
                <h3>{{ step.title }}</h3>
                <div class="badges">
                  <span v-for="source in step.sources" :key="source" class="badge" :class="source">{{ source }}</span>
                </div>
              </div>
            </div>
            <p class="summary">{{ step.summary }}</p>
            <details class="spoiler">
              <summary>Spoiler: passo a passo detalhado</summary>
              <div class="spoiler-body">
                <GuideBlock v-for="(block, index) in step.spoiler" :key="index" :block="block" />
              </div>
            </details>
          </article>
        </section>
      </main>
    </div>

    <footer class="pxg-panel sources" data-testid="voidmania-sources">
      <h2>Fontes</h2>
      <ul>
        <li v-for="source in props.sources" :key="source.url">
          <a :href="source.url" target="_blank" rel="noreferrer noopener">{{ source.label }}</a>: {{ source.note }}
        </li>
      </ul>
      <p class="pxg-muted pxg-small">
        Etiquetas: <span class="badge wiki">wiki</span> informação da wiki oficial; <span class="badge forum">fórum</span> relato de jogador (pode estar desatualizado). Onde wiki e fórum divergem, o texto avisa. Confirme no jogo.
      </p>
    </footer>
  </div>
</template>

<style scoped>
.top {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 24px;
  align-items: flex-end;
  justify-content: space-between;
}

.top h1 {
  font-size: 1.7rem;
  line-height: 1.2;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}

.overview {
  display: grid;
  gap: 16px;
}

@media (min-width: 860px) {
  .overview {
    grid-template-columns: minmax(0, 2fr) minmax(220px, 1fr);
    align-items: center;
  }
}

.facts {
  display: grid;
  grid-template-columns: max-content 1fr;
  gap: 6px 16px;
}

.facts dt {
  color: var(--pxg-muted);
  font-size: 0.85rem;
  padding-top: 2px;
}

.progress {
  display: grid;
  gap: 6px;
}

progress {
  width: 100%;
  height: 12px;
  accent-color: var(--pxg-ok);
}

.split {
  display: grid;
  gap: 16px;
  align-items: start;
}

@media (min-width: 860px) {
  .split {
    grid-template-columns: minmax(240px, 300px) minmax(0, 1fr);
  }

  .toc {
    position: sticky;
    top: 12px;
    max-height: calc(100vh - 24px);
    overflow: auto;
  }
}

.toc h2 {
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--pxg-muted);
  margin: 12px 0 4px;
}

.toc h2:first-child {
  margin-top: 0;
}

.toc a {
  display: flex;
  gap: 8px;
  align-items: baseline;
  padding: 4px 8px;
  border-radius: 8px;
  text-decoration: none;
  color: var(--pxg-text);
  font-size: 0.92rem;
}

.toc a:hover {
  background: var(--pxg-surface-2);
}

.toc a[data-done='true'] {
  color: var(--pxg-muted);
}

.toc a[data-done='true']::before {
  content: '✓';
  color: var(--pxg-ok);
}

.toc a[data-done='false']::before {
  content: '○';
  color: var(--pxg-muted);
}

.guide {
  display: grid;
  gap: 20px;
  min-width: 0;
}

.phase {
  display: grid;
  gap: 12px;
}

.phase > h2 {
  font-size: 1.3rem;
  padding-bottom: 4px;
  border-bottom: 1px solid var(--pxg-border);
}

.step {
  scroll-margin-top: 12px;
  display: grid;
  gap: 10px;
}

.step[data-done='true'] {
  opacity: 0.78;
}

.step-head {
  display: flex;
  gap: 12px;
  align-items: flex-start;
}

.step-head input {
  width: 22px;
  height: 22px;
  margin-top: 3px;
  flex: none;
  accent-color: var(--pxg-ok);
}

.step-head h3 {
  font-size: 1.1rem;
  line-height: 1.3;
}

.badges {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin-top: 4px;
}

.badge {
  padding: 0 8px;
  border-radius: 999px;
  border: 1px solid var(--pxg-border);
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  background: var(--pxg-surface-2);
  color: var(--pxg-muted);
}

.badge.wiki {
  color: var(--pxg-accent);
  border-color: var(--pxg-accent);
}

.badge.forum {
  color: var(--pxg-warn);
  border-color: var(--pxg-warn);
}

.summary {
  color: var(--pxg-text);
}

details.spoiler {
  border: 1px solid var(--pxg-border);
  border-radius: 12px;
  background: var(--pxg-surface-2);
}

details.spoiler > summary {
  cursor: pointer;
  padding: 10px 14px;
  font-weight: 700;
  color: var(--pxg-accent);
  list-style: none;
}

details.spoiler > summary::-webkit-details-marker {
  display: none;
}

details.spoiler > summary::before {
  content: '▸ ';
}

details.spoiler[open] > summary::before {
  content: '▾ ';
}

.spoiler-body {
  display: grid;
  gap: 10px;
  padding: 4px 14px 14px;
}

.sources ul {
  list-style: disc;
  padding-left: 20px;
  display: grid;
  gap: 4px;
  margin: 8px 0;
}

.sources h2 {
  font-size: 1.1rem;
}
</style>
