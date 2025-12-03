import { loadTasks } from "./tasks.js";

export const showStats = () => {
  const tasks = loadTasks();
  const total = tasks.length;
  const completed = tasks.filter(t => t.done).length;
  const pending = total - completed;
  
  const container = document.getElementById("stats-container");
  container.innerHTML = `
    <div class="stats">
      <h2>📊 Estadísticas</h2>
      <p><strong>Total de tareas:</strong> ${total}</p>
      <p><strong>Completadas:</strong> ${completed}</p>
      <p><strong>Pendientes:</strong> ${pending}</p>
      <p><strong>Progreso:</strong> ${total > 0 ? Math.round((completed / total) * 100) : 0}%</p>
    </div>
  `;
  
  console.log("📦 Módulo de estadísticas cargado dinámicamente");
};