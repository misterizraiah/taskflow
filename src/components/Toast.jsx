import { useEffect } from "react";
import { useTasks } from "../state/TasksContext.jsx";

function Toast() {
  const { lastDeleted, undoDelete, dismissToast } = useTasks();

  useEffect(() => {
    if (!lastDeleted) return;
    const timer = setTimeout(dismissToast, 5000);
    return () => clearTimeout(timer);
  }, [lastDeleted, dismissToast]);

  if (!lastDeleted) return <div role="status" className="sr-only" />;
  return (
    <div role="status" className="toast">
      <span>Tâche « {lastDeleted.task.title} » supprimée</span>
      <button className="btn btn-primary" onClick={undoDelete}>Annuler</button>
    </div>
  );
}
export default Toast;
