import { createContext, useContext, useEffect, useReducer, useState, useCallback } from "react";
import { tasksReducer } from "./tasksReducer.js";

const STORAGE_KEY = "taskflow.tasks";
const TasksContext = createContext(null);

const DEFAULTS = [
  { id: "1", title: "Réviser le cours d’IHM", priority: "haute", dueDate: "", done: false },
  { id: "2", title: "Coder le TP React", priority: "normale", dueDate: "", done: false },
  { id: "3", title: "Rendre le rapport", priority: "basse", dueDate: "", done: true },
];

function init() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : DEFAULTS;
  } catch {
    return DEFAULTS;
  }
}

export function TasksProvider({ children }) {
  const [tasks, dispatch] = useReducer(tasksReducer, undefined, init);
  const [lastDeleted, setLastDeleted] = useState(null); // { task, index }

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const deleteTask = useCallback(
    (id) => {
      const index = tasks.findIndex((t) => t.id === id);
      if (index === -1) return;
      setLastDeleted({ task: tasks[index], index });
      dispatch({ type: "deleted", id });
    },
    [tasks]
  );

  const undoDelete = useCallback(() => {
    if (!lastDeleted) return;
    dispatch({ type: "restored", ...lastDeleted });
    setLastDeleted(null);
  }, [lastDeleted]);

  const dismissToast = useCallback(() => setLastDeleted(null), []);

  return (
    <TasksContext.Provider value={{ tasks, dispatch, deleteTask, undoDelete, lastDeleted, dismissToast }}>
      {children}
    </TasksContext.Provider>
  );
}

export function useTasks() {
  const ctx = useContext(TasksContext);
  if (ctx === null) throw new Error("useTasks doit être utilisé à l’intérieur de <TasksProvider>");
  return ctx;
}
