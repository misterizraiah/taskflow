export function tasksReducer(tasks, action) {
  switch (action.type) {
    case "added":
      return [
        { id: action.id, title: action.title, priority: action.priority, dueDate: action.dueDate || "", done: false },
        ...tasks,
      ];
    case "toggled":
      return tasks.map((t) => (t.id === action.id ? { ...t, done: !t.done } : t));
    case "edited":
      return tasks.map((t) => (t.id === action.id ? { ...t, title: action.title } : t));
    case "deleted":
      return tasks.filter((t) => t.id !== action.id);
    case "restored": {
      const copy = [...tasks];
      copy.splice(Math.min(action.index, copy.length), 0, action.task);
      return copy;
    }
    case "clearedDone":
      return tasks.filter((t) => !t.done);
    default:
      throw new Error(`Action inconnue : ${action.type}`);
  }
}
