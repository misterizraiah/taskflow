import { Link } from "react-router";

function NotFoundPage() {
  return (
    <section className="card">
      <h2>Page introuvable (404)</h2>
      <p>L’adresse demandée n’existe pas.</p>
      <Link to="/">← Retour à l’accueil</Link>
    </section>
  );
}
export default NotFoundPage;
