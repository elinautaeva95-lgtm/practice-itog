// js/state.js
export const STORAGE_KEY = 'brandbook-draft';

export const PALETTES = [
  { id: 'courtyards', title: 'Дворы Васильевского', bg: '#F5F0E8', text: '#2B2B2B', accent: '#B85C38', desc: 'Основная. Тёплая, музейная.' },
  { id: 'sevcabel', title: 'Севкабель', bg: '#E8EDF0', text: '#1E2A32', accent: '#3A6EA5', desc: 'Холодная, индустриальная.' },
  { id: 'botanical', title: 'Ботанический сад', bg: '#DDE4D6', text: '#2A3328', accent: '#8B6B4A', desc: 'Приглушённая, природная.' }
];

export const DEFAULT_STATE = {
  title: 'Букет — это тоже искусство. Просто его дарят.',
  description: 'Мы не просто продаем цветы. Мы создаем объекты искусства из сезонных растений, собирая их с вниманием к деталям и любовью к городской эстетике Петербурга.',
  slogan: 'Собрали сегодня — привезли сегодня. Потому что красота не ждёт.',
  audience: 'Креативные петербуржцы 25–35 лет. Дизайн, медиа, архитектура, IT. Скептичны к рекламе, верят эстетике.',
  character: 'Свежо · Детали · Вау',
  paletteId: 'courtyards',
  layoutId: 'poster',
  customText: 'Букет — это тоже искусство. Просто его дарят.',
  typeMode: 1
};

export function getPalette(id) {
  return PALETTES.find(p => p.id === id) || PALETTES[0];
}

export function applyTheme(state) {
  const p = getPalette(state.paletteId);
  document.documentElement.style.setProperty('--bg', p.bg);
  document.documentElement.style.setProperty('--text', p.text);
  document.documentElement.style.setProperty('--accent', p.accent);
}