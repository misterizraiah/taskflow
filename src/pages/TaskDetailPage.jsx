import { useParams, useNavigate, Link } from "react-router";
import { useTasks } from "../state/TasksContext.jsx";
import PriorityBadge from "../components/PriorityBadge.jsx";
import Button from "../components/Button.jsx";

function TaskDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks, dispatch, deleteTask } = useTasks();
  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return (
      <section className="card">
        <h2>Tâche introuvable</h2>
        <p>Cette tâche n’existe pas ou a été supprimée.</p>
        <Link to="/">Retour à la liste</Link>
      </section>
    );
  }

  function handleDelete() {
    deleteTask(id);
    navigate("/");
  }

  return (
    <section className="card">
      <h2>{task.title}</h2>
      <p>Priorité : <PriorityBadge level={task.priority} /></p>
      <p>Statut : {task.done ? "terminée" : "à faire"}</p>
      {task.dueDate && <p>Échéance : {new Date(task.dueDate).toLocaleDateString("fr-FR")}</p>}
      <Button onClick={() => dispatch({ type: "toggled", id })}>
        {task.done ? "Marquer à faire" : "Marquer terminée"}
      </Button>{" "}
      <Button variant="danger" onClick={handleDelete}>Supprimer</Button>
      <p><Link to="/">← Retour</Link></p>
    </section>
  );
}
export default TaskDetailPage;
