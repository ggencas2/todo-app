export function createTask(text, category, dueDate) {
  return {
    id: Date.now(),
    text,
    category,
    dueDate,
    done: false
  };
}

export function filterTasks(tasks, filter) {
  if (filter === "active") return tasks.filter(t => !t.done);
  if (filter === "done") return tasks.filter(t => t.done);
  return tasks;
}

export function toggleTask(tasks, id) {
  return tasks.map(t => t.id === id ? { ...t, done: !t.done } : t);
}

export function deleteTask(tasks, id) {
  return tasks.filter(t => t.id !== id);
}