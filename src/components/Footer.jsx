import { useTasks } from "../state/TasksContext.jsx";
import Button from "./Button.jsx";

function Footer({ remaining }) {
  const { tasks, dispatch } = useTasks();
  const hasDone = tasks.some((t) => t.done);
  const label =
    remaining === 0 ? "Aucune tâche restante" : `${remaining} tâche${remaining > 1 ? "s" : ""} restante${remaining > 1 ? "s" : ""}`;
  return (
    <footer style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "1rem" }}>
      <span aria-live="polite">{label}</span>
      {hasDone && (
        <Button variant="danger" onClick={() => dispatch({ type: "clearedDone" })}>
          Supprimer les terminées
        </Button>
      )}
    </footer>
  );
}
export default Footer;
