// main.js
// Punto de entrada de la aplicación

import { getNotes } from "./storage.js";
import { initTasks } from "./tasks.js";
import { renderNotes, handleAddNote, handleClearAll } from "./ui.js";

/**
 * Inicializa la aplicación
 */
const initApp = () => {
  // Cargar notas del storage
  const storedNotes = getNotes();
  initTasks(storedNotes);
  
  // Renderizar notas iniciales
  renderNotes();
  
  // Configurar eventos
  setupEventListeners();
};

/**
 * Configura todos los event listeners
 */
const setupEventListeners = () => {
  const inputEl = document.getElementById("nota");
  const btnGuardar = document.getElementById("guardar");
  const btnBorrar = document.getElementById("borrar");
  
  // Botón guardar
  btnGuardar.addEventListener("click", () => {
    handleAddNote(inputEl);
  });
  
  // Enter en textarea
  inputEl.addEventListener("keypress", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleAddNote(inputEl);
    }
  });
  
  // Botón borrar todo
  btnBorrar.addEventListener("click", () => {
    handleClearAll();
  });
};

// Iniciar aplicación cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", initApp);