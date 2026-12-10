// js/examples.js
import { loadState, saveState } from './storage.js';
import { PALETTES, getPalette, applyTheme } from './state.js';

let state = loadState();
applyTheme(state);

const inputText = document.getElementById('input-text');
const liveMock = document.getElementById('live-mock');
const paletteBtns = document.getElementById('palette-btns');

// Инициализация полей
inputText.value = state.customText || 'Букет — это тоже искусство.';

// Рендер кнопок палитры
PALETTES.forEach(p => {
  const btn = document.createElement('button');
  btn.className = 'toggle-btn';
  btn.style.cssText = 'justify-content: flex-start; gap: 8px; width: 100%;';
  btn.innerHTML = `<span style="width: 16px; height: 16px; background: ${p.bg}; border: 1px solid #ccc; display: inline-block;"></span> ${p.title}`;
  btn.onclick = () => {
    state.paletteId = p.id;
    saveState(state);
    applyTheme(state);
    render();
  };
  paletteBtns.appendChild(btn);
});

// Глобальные функции для HTML
window.setLayout = (layout) => {
  state.layoutId = layout;
  saveState(state);
  render();
};

inputText.addEventListener('input', () => {
  state.customText = inputText.value;
  saveState(state);
  render();
});

function render() {
  // Обновляем активные кнопки
  document.getElementById('btn-poster').classList.toggle('active', state.layoutId === 'poster');
  document.getElementById('btn-card').classList.toggle('active', state.layoutId === 'card');
  
  Array.from(paletteBtns.children).forEach((btn, i) => {
    btn.classList.toggle('active', state.paletteId === PALETTES[i].id);
  });

  const p = getPalette(state.paletteId);

  // Отрисовка живого превью
  if (state.layoutId === 'poster') {
    liveMock.innerHTML = `
      <div class="mock-poster">
        <div>
          <h2>Свежо</h2>
          <div class="accent-line"></div>
          <p>${state.customText}</p>
        </div>
        <div class="footer">Свежо · Детали · Вау</div>
      </div>`;
  } else {
    liveMock.innerHTML = `
      <div class="mock-card">
        <div class="bar"></div>
        <div class="content">
          <div>
            <h3>Свежо</h3>
            <p>${state.customText}</p>
          </div>
          <button class="mock-btn">Заказать</button>
        </div>
      </div>`;
  }

  // Заполнение документа для печати
  document.getElementById('pr-desc').textContent = state.description;
  document.getElementById('pr-slogan').textContent = state.slogan;
  document.getElementById('pr-audience').textContent = state.audience;
  
  document.getElementById('pr-palette').innerHTML = `
    <div style="flex:1;"><div style="height:60px; background:${p.bg}; border:1px solid #000;"></div><br>Фон: ${p.bg}</div>
    <div style="flex:1;"><div style="height:60px; background:${p.text};"></div><br>Текст: ${p.text}</div>
    <div style="flex:1;"><div style="height:60px; background:${p.accent};"></div><br>Акцент: ${p.accent}</div>
  `;

  // Дублирование макетов для печати
  document.getElementById('pr-poster').innerHTML = `
    <div style="width:300px; aspect-ratio:4/5; background:${p.bg}; color:${p.text}; padding:32px; display:flex; flex-direction:column; justify-content:space-between; border:1px solid #000;">
      <div><h2 style="font-family:'Playfair Display', serif; font-size:36px; line-height:1.1; margin:0;">Свежо</h2><div style="width:40px; height:4px; background:${p.accent}; margin:16px 0;"></div><p style="font-size:16px; margin:0;">${state.customText}</p></div>
    </div>`;
    
  document.getElementById('pr-card').innerHTML = `
    <div style="width:300px; aspect-ratio:1/1; background:${p.bg}; color:${p.text}; display:flex; flex-direction:column; border:1px solid #000;">
      <div style="height:12px; background:${p.accent};"></div>
      <div style="padding:32px;"><h3 style="font-family:'Playfair Display', serif; font-size:24px; margin:0 0 12px 0;">Свежо</h3><p style="font-size:14px; margin:0;">${state.customText}</p></div>
    </div>`;
}

render();

if (window.location.hash === '#print') {
  setTimeout(() => window.print(), 500);
}