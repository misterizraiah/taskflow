import { useState, useRef } from "react";
import { useTasks } from "../state/TasksContext.jsx";

const MAX = 80;

function TaskForm() {
  const { dispatch } = useTasks();
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("normale");
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef(null);

  function handleSubmit(e) {
    e.preventDefault();
    const clean = title.trim();
    if (clean.length < 3) {
      setError("Le titre doit contenir au moins 3 caractères.");
      return;
    }
    dispatch({ type: "added", id: crypto.randomUUID(), title: clean, priority, dueDate });
    setTitle("");
    setPriority("normale");
    setDueDate("");
    setError("");
    inputRef.current.focus();
  }

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <label htmlFor="task-title" className="sr-only">Titre de la tâche</label>
      <input
        id="task-title"
        ref={inputRef}
        value={title}
        onChange={(e) => { setTitle(e.target.value); setError(""); }}
        placeholder="Nouvelle tâche..."
        maxLength={MAX}
        aria-invalid={error !== ""}
        aria-describedby={error ? "task-error" : undefined}
      />
      <label htmlFor="task-priority" className="sr-only">Priorité</label>
      <select id="task-priority" value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option value="basse">Basse</option>
        <option value="normale">Normale</option>
        <option value="haute">Haute</option>
      </select>
      <label htmlFor="task-due" className="sr-only">Échéance</label>
      <input id="task-due" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
      <button type="submit" className="btn btn-primary" disabled={title.trim() === ""}>Ajouter</button>
      <p style={{ width: "100%", margin: 0, fontSize: ".85rem", color: title.length > 70 ? "orange" : "var(--muted)" }}>
        {title.length} / {MAX} caractères
      </p>
      {error && <p id="task-error" className="error" role="alert">{error}</p>}
    </form>
  );
}
export default TaskForm;
