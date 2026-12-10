// js/color.js
import { loadState, saveState } from './storage.js';
import { PALETTES, applyTheme } from './state.js';

let state = loadState();
applyTheme(state);

const grid = document.getElementById('paletteGrid');

function renderPalettes() {
  grid.innerHTML = '';
  PALETTES.forEach(p => {
    const isActive = state.paletteId === p.id;
    const card = document.createElement('div');
    card.style.cssText = `border: 1px solid ${isActive ? 'var(--accent)' : 'var(--border)'}; padding: 24px; background: #fff; cursor: pointer; transition: all 0.2s;`;
    
    card.innerHTML = `
      <h4 style="font-family: var(--font-heading); font-size: 20px; margin-bottom: 16px;">${p.title}</h4>
      <div style="display: flex; height: 80px; margin-bottom: 16px;">
        <div style="flex: 1; background: ${p.bg}; border: 1px solid #ccc;"></div>
        <div style="flex: 1; background: ${p.text};"></div>
        <div style="flex: 1; background: ${p.accent};"></div>
      </div>
      <div style="font-size: 12px; font-family: monospace; color: rgba(43,43,43,0.6); line-height: 1.6;">
        Фон ${p.bg}<br>Текст ${p.text}<br>Акцент ${p.accent}
      </div>
      <p style="font-size: 12px; margin-top: 12px; opacity: 0.6;">${p.desc}</p>
    `;

    card.addEventListener('click', () => {
      state.paletteId = p.id;
      saveState(state);
      applyTheme(state);
      renderPalettes();
    });

    grid.appendChild(card);
  });
}

renderPalettes();