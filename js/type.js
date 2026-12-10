// js/type.js
import { loadState, saveState } from './storage.js';
import { applyTheme } from './state.js';

let state = loadState();
applyTheme(state);

const customTypeInput = document.getElementById('customTypeText');
const typePreview = document.getElementById('typePreview');
const previewTitle = document.getElementById('typePreviewTitle');
const previewText = document.getElementById('typePreviewText');
const buttons = document.querySelectorAll('.toggle-btn');

// Восстановление текста
if (state.customText) {
  customTypeInput.value = state.customText;
}

function updatePreview() {
  const text = customTypeInput.value;
  // Простое разделение текста для визуального эффекта
  const match = text.match(/^([^.!?]+[.!?])\s*(.*)$/);
  if (match) {
    previewTitle.textContent = match[1];
    previewText.textContent = match[2] || 'Ваш текст';
  } else {
    previewTitle.textContent = text;
    previewText.textContent = '';
  }
}

window.setRatioMode = function(mode) {
  state.typeMode = mode;
  saveState(state);
  
  buttons.forEach((btn, i) => btn.classList.toggle('active', i === mode - 1));
  typePreview.className = `preview-canvas ratio-mode-${mode}`;
  updatePreview();
};

customTypeInput.addEventListener('input', () => {
  state.customText = customTypeInput.value;
  saveState(state);
  updatePreview();
});

// Запуск
setRatioMode(state.typeMode || 1);