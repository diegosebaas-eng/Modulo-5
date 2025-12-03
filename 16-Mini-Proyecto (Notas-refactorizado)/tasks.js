// tasks.js
// Lógica de negocio para gestión de notas

let tasks = [];

/**
 * Inicializa las notas con datos del storage
 * @param {Array} initialTasks - Notas iniciales
 */
export const initTasks = (initialTasks) => {
  tasks = initialTasks;
};

/**
 * Obtiene todas las notas actuales
 * @returns {Array} Array de notas
 */
export const loadTasks = () => {
  return tasks;
};

/**
 * Crea una nueva nota
 * @param {string} text - Texto de la nota
 * @returns {Object} Nota creada
 */
export const createTask = (text) => {
  const task = {
    id: Date.now(),
    texto: text,
    fecha: new Date().toLocaleString()
  };
  tasks.push(task);
  return task;
};

/**
 * Elimina una nota por su ID
 * @param {number} id - ID de la nota a eliminar
 */
export const removeTask = (id) => {
  tasks = tasks.filter(task => task.id !== id);
};

/**
 * Elimina todas las notas
 */
export const removeAllTasks = () => {
  tasks = [];
};