export const STORAGE_KEY = 'pxg-tools:voidmania-guide:v1';

/**
 * @typedef {Object} Saved
 * @property {string[]} done
 * @property {boolean} reveal
 */

/**
 * Lê o progresso e descarta ids que não existem mais.
 * @param {Storage} storage
 * @param {string[]} validIds
 * @returns {Saved | null}
 */
export function loadProgress(storage, validIds) {
  try {
    const raw = JSON.parse(storage.getItem(STORAGE_KEY) ?? 'null');
    if (!raw || !Array.isArray(raw.done)) return null;
    return { done: raw.done.filter((/** @type {unknown} */ id) => validIds.includes(/** @type {string} */ (id))), reveal: raw.reveal === true };
  } catch {
    return null;
  }
}

/**
 * @param {Storage} storage
 * @param {string[]} done
 * @param {boolean} reveal
 */
export function saveProgress(storage, done, reveal) {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify({ done, reveal }));
  } catch {}
}
