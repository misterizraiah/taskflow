import { useState } from "react";
import { Link } from "react-router";
import { useTasks } from "../state/TasksContext.jsx";
import PriorityBadge from "./PriorityBadge.jsx";

function TaskItem({ task }) {
  const { dispatch, deleteTask } = useTasks();
  const { id, title, priority, done, dueDate } = task;
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(title);

  function startEdit() { setDraft(title); setIsEditing(true); }
  function handleKey(e) {
    if (e.key === "Enter") {
      const clean = draft.trim();
      if (clean.length >= 3) dispatch({ type: "edited", id, title: clean });
      setIsEditing(false);
    } else if (e.key === "Escape") {
      setIsEditing(false);
    }
  }

  return (
    <li className={done ? "task done" : "task"}>
      <input
        type="checkbox"
        checked={done}
        onChange={() => dispatch({ type: "toggled", id })}
        aria-label={`Marquer « ${title} » comme terminée`}
      />
      {isEditing ? (
        <input
          autoFocus
          className="task-title"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKey}
          onBlur={() => setIsEditing(false)}
          aria-label="Modifier le titre (Entrée pour valider, Échap pour annuler)"
        />
      ) : (
        <Link to={`/taches/${id}`} className="task-title" onDoubleClick={startEdit} title="Double-clic pour modifier">
          {title}
        </Link>
      )}
      {dueDate && <small>{new Date(dueDate).toLocaleDateString("fr-FR")}</small>}
      <PriorityBadge level={priority} />
      <button className="btn-icon" aria-label={`Supprimer « ${title} »`} title="Supprimer" onClick={() => deleteTask(id)}>
        ×
      </button>
    </li>
  );
}
export default TaskItem;
