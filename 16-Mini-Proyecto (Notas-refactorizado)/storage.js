// storage.js
// Gestión de almacenamiento local para notas

/**
 * Obtiene todas las notas del localStorage
 * @returns {Array} Array de objetos nota
 */
export const getNotes = () => {
  return JSON.parse(localStorage.getItem("notas")) || [];
};

/**
 * Guarda las notas en localStorage
 * @param {Array} notes - Array de notas a guardar
 */
export const saveNotes = (notes) => {
  localStorage.setItem("notas", JSON.stringify(notes));
};

/**
 * Elimina todas las notas del localStorage
 */
export const clearAllNotes = () => {
  localStorage.removeItem("notas");
};