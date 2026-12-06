import { it } from 'node:test';
import assert from 'node:assert/strict';
import { PHASES, SOURCES } from '../public/data.mjs';

const steps = PHASES.flatMap((p) => p.steps);

it('ids de fases e etapas são únicos', () => {
  const ids = [...PHASES.map((p) => p.id), ...steps.map((s) => s.id)];
  assert.equal(new Set(ids).size, ids.length);
});

it('toda etapa tem título, resumo, fonte e spoiler', () => {
  for (const s of steps) {
    assert.ok(s.title && s.summary, s.id);
    assert.ok(s.sources.length > 0, s.id);
    assert.ok(s.spoiler.length > 0, s.id);
  }
});

it('tabelas têm o mesmo número de colunas em todas as linhas', () => {
  for (const s of steps) {
    for (const b of s.spoiler) {
      if (b.k === 'table') for (const row of b.rows) assert.equal(row.length, b.head.length, `${s.id}: ${row.join('|')}`);
    }
  }
});

it('dicas citam o autor e as fontes têm URL https', () => {
  for (const s of steps) for (const b of s.spoiler) if (b.k === 'tip') assert.ok(b.from, s.id);
  for (const src of SOURCES) assert.match(src.url, /^https:\/\/(wiki|forum)\.pokexgames\.com\//);
});

it('cobre as etapas centrais da quest, na ordem', () => {
  const ids = steps.map((s) => s.id);
  const order = ['requisitos', 'styx', 'ores', 'crafts', 'craft-final', 'entrada', 'orbes', 'base-portao', 'alakazam', 'saturn', 'distortion', 'giratina', 'recompensas'];
  const pos = order.map((id) => ids.indexOf(id));
  assert.ok(pos.every((p) => p >= 0), 'etapa ausente');
  assert.deepEqual([...pos].sort((a, b) => a - b), pos);
});
