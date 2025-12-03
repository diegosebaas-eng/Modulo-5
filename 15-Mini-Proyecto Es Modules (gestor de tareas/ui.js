import { addTask, removeTask, toggleTask, loadTasks } from "./tasks.js";
import { saveTasks } from "./storage.js";

const listEl = document.getElementById("task-list");

export const render = () => {
  listEl.innerHTML = "";
  loadTasks().forEach((t) => {
    const li = document.createElement("li");
    li.textContent = t.text;
    li.dataset.id = t.id;

    if (t.done) {
      li.classList.add("done");
    } else {
      li.classList.remove("done");
    }

    const btnToggle = document.createElement("button");
    btnToggle.textContent = "✓";
    btnToggle.onclick = () => {
      toggleTask(t.id);
      saveTasks(loadTasks());
      render();
    };

    const btnRemove = document.createElement("button");
    btnRemove.textContent = "🗑";
    btnRemove.onclick = () => {
      removeTask(t.id);
      saveTasks(loadTasks());
      render();
    };

    li.appendChild(btnToggle);
    li.appendChild(btnRemove);
    listEl.appendChild(li);
  });
};

export const handleAdd = (inputEl) => {
  const text = inputEl.value.trim();
  if (!text) return;
  addTask(text);
  saveTasks(loadTasks());
  inputEl.value = "";
  render();
};