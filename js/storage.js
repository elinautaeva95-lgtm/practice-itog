// js/storage.js
import { STORAGE_KEY, DEFAULT_STATE } from './state.js';

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    return { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch (e) {
    console.warn('Ошибка чтения localStorage');
    return { ...DEFAULT_STATE };
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('Ошибка сохранения в localStorage');
  }
}

export function resetState() {
  try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
  return { ...DEFAULT_STATE };
}