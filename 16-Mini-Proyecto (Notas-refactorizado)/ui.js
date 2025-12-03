// ui.js
// Gestión de la interfaz de usuario y renderizado

import { createTask, removeTask, removeAllTasks, loadTasks } from "./tasks.js";
import { saveNotes, clearAllNotes } from "./storage.js";

const listEl = document.getElementById("listaNotas");

/**
 * Renderiza todas las notas en el DOM
 */
export const renderNotes = () => {
  listEl.innerHTML = "";
  
  const currentTasks = loadTasks();
  
  if (currentTasks.length === 0) {
    showEmptyMessage();
    return;
  }
  
  currentTasks.forEach(task => {
    createNoteElement(task);
  });
};

/**
 * Muestra mensaje cuando no hay notas
 */
const showEmptyMessage = () => {
  const emptyMsg = document.createElement("p");
  emptyMsg.textContent = "No hay notas. ¡Agrega una!";
  emptyMsg.style.color = "#999";
  listEl.appendChild(emptyMsg);
};

/**
 * Crea un elemento de nota en el DOM
 * @param {Object} task - Objeto nota
 */
const createNoteElement = (task) => {
  const li = document.createElement("li");
  li.className = "note-item";
  
  const noteContent = document.createElement("span");
  noteContent.className = "note-content";
  noteContent.textContent = `${task.texto} - ${task.fecha}`;
  
  const deleteBtn = createDeleteButton(task.id);
  
  li.appendChild(noteContent);
  li.appendChild(deleteBtn);
  listEl.appendChild(li);
};

/**
 * Crea botón de eliminar para una nota
 * @param {number} taskId - ID de la nota
 * @returns {HTMLElement} Botón de eliminar
 */
const createDeleteButton = (taskId) => {
  const btn = document.createElement("button");
  btn.textContent = "Eliminar";
  btn.className = "btn-eliminar";
  btn.addEventListener("click", () => handleDeleteNote(taskId));
  return btn;
};

/**
 * Maneja la eliminación de una nota
 * @param {number} id - ID de la nota
 */
const handleDeleteNote = (id) => {
  removeTask(id);
  saveNotes(loadTasks());
  renderNotes();
};

/**
 * Maneja la creación de una nueva nota
 * @param {HTMLInputElement} inputEl - Input de texto
 */
export const handleAddNote = (inputEl) => {
  const text = inputEl.value.trim();
  
  if (!text) {
    alert("Por favor, escribe algo en la nota");
    return;
  }
  
  createTask(text);
  saveNotes(loadTasks());
  inputEl.value = "";
  renderNotes();
};

/**
 * Maneja la eliminación de todas las notas
 */
export const handleClearAll = () => {
  if (!confirm("¿Estás seguro de eliminar todas las notas?")) {
    return;
  }
  
  removeAllTasks();
  clearAllNotes();
  renderNotes();
};