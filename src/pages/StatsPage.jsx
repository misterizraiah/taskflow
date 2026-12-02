import { useTasks } from "../state/TasksContext.jsx";
import Card from "../components/Card.jsx";

function StatsPage() {
  const { tasks } = useTasks();
  const total = tasks.length;
  const done = tasks.filter((t) => t.done).length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);
  const byPriority = ["haute", "normale", "basse"].map((p) => ({ p, n: tasks.filter((t) => t.priority === p).length }));

  return (
    <Card title="Statistiques">
      <p>Nombre total de tâches : <strong>{total}</strong></p>
      <p>
        <label htmlFor="progress">Terminées : {percent} %</label>{" "}
        <progress id="progress" value={percent} max="100" />
      </p>
      <ul>
        {byPriority.map(({ p, n }) => (
          <li key={p}>Priorité {p} : {n}</li>
        ))}
      </ul>
    </Card>
  );
}
export default StatsPage;
