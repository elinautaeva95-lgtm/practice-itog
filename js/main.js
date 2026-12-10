// js/main.js
import { loadState, saveState, resetState } from './storage.js';
import { applyTheme } from './state.js';

let state = loadState();
applyTheme(state);

const fields = ['title', 'description', 'slogan', 'audience', 'character'];
const map = { title: 'title', description: 'desc', slogan: 'slogan', audience: 'audience', character: 'character' };

function updateView() {
  fields.forEach(f => {
    document.getElementById(`view-${map[f]}`).textContent = state[f];
    document.getElementById(`edit-${map[f]}`).value = state[f];
  });
}
updateView();

const editBtn = document.getElementById('editToggleBtn');
const actions = document.getElementById('edit-actions');
let isEditing = false;

editBtn.addEventListener('click', () => {
  isEditing = !isEditing;
  document.querySelectorAll('.edit-input').forEach(el => el.style.display = isEditing ? 'block' : 'none');
  fields.forEach(f => document.getElementById(`view-${map[f]}`).style.display = isEditing ? 'none' : 'block');
  actions.style.display = isEditing ? 'flex' : 'none';
});

document.getElementById('save-btn').addEventListener('click', () => {
  fields.forEach(f => { state[f] = document.getElementById(`edit-${map[f]}`).value; });
  saveState(state);
  updateView();
  editBtn.click(); // Выход из режима редактирования
});

document.getElementById('cancel-btn').addEventListener('click', () => {
  updateView(); // Сброс полей к state
  editBtn.click();
});