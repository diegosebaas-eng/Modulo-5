let tasks = [];

export const loadTasks = () => {
  return tasks;
};

export const initTasks = (initial) => {
  tasks = initial;
};

export const addTask = (text) => {
  const task = {
    id: Date.now(),
    text,
    done: false
  };
  tasks.push(task);
};

export const removeTask = (id) => {
  tasks = tasks.filter(t => t.id !== id);
};

export const toggleTask = (id) => {
  const task = tasks.find(x => x.id === id);
  if (task) {
    task.done = !task.done;
  }
};