import { getTasks, saveTasks } from "./storage.js";
import { initTasks } from "./tasks.js";
import { render, handleAdd } from "./ui.js";

const initial = getTasks();
initTasks(initial);
render();

document.getElementById("add-btn").addEventListener("click", () => {
    handleAdd(document.getElementById("task-input"));
});

document.getElementById("task-input").addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        handleAdd(document.getElementById("task-input"));
    }
});

// Lazy loading del módulo de estadísticas
document.getElementById("stats-btn").addEventListener("click", async () => {
    const statsModule = await import("./stats.js");
    statsModule.showStats();
});
