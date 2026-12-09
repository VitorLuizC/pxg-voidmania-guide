import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { PHASES } from '../src/data.mjs';
import { STORAGE_KEY, loadProgress, saveProgress } from '../src/state.mjs';

class MemoryStorage {
  /** @param {Record<string, string>} [initial] */
  constructor(initial = {}) {
    this.map = new Map(Object.entries(initial));
  }

  /** @param {string} key */
  getItem(key) {
    return this.map.has(key) ? /** @type {string} */ (this.map.get(key)) : null;
  }

  /**
   * @param {string} key
   * @param {string} value
   */
  setItem(key, value) {
    this.map.set(key, String(value));
  }
}

const ids = PHASES.flatMap((phase) => phase.steps.map((step) => step.id));

describe('progresso', () => {
  it('lê ids válidos e descarta desconhecidos', () => {
    const storage = new MemoryStorage({ [STORAGE_KEY]: JSON.stringify({ done: ['styx', 'inexistente'], reveal: true }) });
    assert.deepEqual(loadProgress(storage, ids), { done: ['styx'], reveal: true });
  });

  it('ignora JSON inválido e formato antigo', () => {
    assert.equal(loadProgress(new MemoryStorage({ [STORAGE_KEY]: '{nao e json' }), ids), null);
    assert.equal(loadProgress(new MemoryStorage({ [STORAGE_KEY]: JSON.stringify({ done: 'x' }) }), ids), null);
  });

  it('grava done e reveal', () => {
    const storage = new MemoryStorage();
    saveProgress(storage, ['styx'], true);
    assert.deepEqual(JSON.parse(/** @type {string} */ (storage.getItem(STORAGE_KEY))), { done: ['styx'], reveal: true });
  });
});
