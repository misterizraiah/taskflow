import { useState, useEffect } from "react";

const API_URL = "https://jsonplaceholder.typicode.com/todos?_limit=5";

function Suggestions({ onPick, existingTitles }) {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      setStatus("loading");
      try {
        const res = await fetch(API_URL, { signal: controller.signal });
        if (!res.ok) throw new Error(`Erreur HTTP ${res.status}`);
        setItems(await res.json());
        setStatus("success");
      } catch (err) {
        if (err.name === "AbortError") return;
        setError(err.message);
        setStatus("error");
      }
    }
    load();
    return () => controller.abort();
  }, [reloadKey]);

  if (status === "loading") return <p aria-live="polite" className="skeleton">Chargement des suggestions...</p>;
  if (status === "error") {
    return (
      <div className="error" role="alert">
        <p>Impossible de charger les suggestions ({error}).</p>
        <button className="btn" onClick={() => setReloadKey((k) => k + 1)}>Réessayer</button>
      </div>
    );
  }
  const visible = items.filter((i) => !existingTitles.includes(i.title));
  return (
    <aside className="card suggestions">
      <h2>Idées de tâches</h2>
      {visible.length === 0 && <p className="empty">Toutes les suggestions ont été ajoutées.</p>}
      <ul className="task-list">
        {visible.map((item) => (
          <li key={item.id} className="task">
            <span className="task-title">{item.title}</span>
            <button className="btn" onClick={() => onPick(item.title)}>+ Ajouter</button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
export default Suggestions;
