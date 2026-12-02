import { useState, useMemo } from "react";
import { useSearchParams } from "react-router";
import { useTasks } from "../state/TasksContext.jsx";
import { useDebounce } from "../hooks/useDebounce.js";
import TaskForm from "../components/TaskForm.jsx";
import FilterBar from "../components/FilterBar.jsx";
import TaskList from "../components/TaskList.jsx";
import Footer from "../components/Footer.jsx";
import Suggestions from "../components/Suggestions.jsx";

const ORDER = { haute: 0, normale: 1, basse: 2 };

function HomePage() {
  const { tasks, dispatch } = useTasks();
  const [params, setParams] = useSearchParams();
  const filter = params.get("filtre") ?? "all";
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("recent");
  const debouncedQuery = useDebounce(query, 300);

  function setFilter(value) {
    setParams(value === "all" ? {} : { filtre: value });
  }

  const counts = {
    all: tasks.length,
    active: tasks.filter((t) => !t.done).length,
    done: tasks.filter((t) => t.done).length,
  };
  const visibleTasks = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    const list = tasks
      .filter((t) => (filter === "active" ? !t.done : filter === "done" ? t.done : true))
      .filter((t) => t.title.toLowerCase().includes(q));
    if (sort === "priority") return [...list].sort((a, b) => ORDER[a.priority] - ORDER[b.priority]);
    if (sort === "alpha") return [...list].sort((a, b) => a.title.localeCompare(b.title, "fr"));
    return list;
  }, [tasks, filter, debouncedQuery, sort]);

  function addSuggestion(title) {
    dispatch({ type: "added", id: crypto.randomUUID(), title, priority: "normale" });
  }

  return (
    <>
      <TaskForm />
      <div className="task-form">
        <label htmlFor="search" className="sr-only">Rechercher une tâche</label>
        <input id="search" type="search" placeholder="Rechercher..." value={query} onChange={(e) => setQuery(e.target.value)} />
        <label htmlFor="sort" className="sr-only">Trier par</label>
        <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="recent">Plus récentes</option>
          <option value="priority">Priorité</option>
          <option value="alpha">Ordre alphabétique</option>
        </select>
      </div>
      <FilterBar current={filter} onChange={setFilter} counts={counts} />
      <TaskList tasks={visibleTasks} filter={filter} />
      <Footer remaining={counts.active} />
      <Suggestions onPick={addSuggestion} existingTitles={tasks.map((t) => t.title)} />
    </>
  );
}
export default HomePage;
