import TaskItem from "./TaskItem.jsx";

const EMPTY = {
  all: "Aucune tâche. Ajoutez votre première tâche ci-dessus.",
  active: "Aucune tâche active. Profitez-en !",
  done: "Aucune tâche terminée pour l’instant.",
};

function TaskList({ tasks, filter = "all" }) {
  if (tasks.length === 0) return <p className="empty">{EMPTY[filter]}</p>;
  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
}
export default TaskList;
