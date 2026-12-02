import { useEffect } from "react";
import { NavLink, Outlet, useLocation } from "react-router";
import { useTheme } from "../state/ThemeContext.jsx";
import Toast from "./Toast.jsx";
import Button from "./Button.jsx";

const linkClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");
const TITLES = { "/": "Accueil", "/stats": "Statistiques", "/a-propos": "À propos" };

function Layout() {
  const { theme, toggle } = useTheme();
  const { pathname } = useLocation();

  useEffect(() => {
    const page = TITLES[pathname] ?? (pathname.startsWith("/taches/") ? "Détail" : "Page introuvable");
    document.title = `${page} – TaskFlow`;
  }, [pathname]);

  return (
    <div className="app">
      <header className="header">
        <h1>TaskFlow</h1>
        <nav aria-label="Navigation principale">
          <NavLink to="/" end className={linkClass}>Accueil</NavLink>
          <NavLink to="/stats" className={linkClass}>Statistiques</NavLink>
          <NavLink to="/a-propos" className={linkClass}>À propos</NavLink>
        </nav>
        <Button onClick={toggle}>{theme === "light" ? "Passer en mode sombre" : "Passer en mode clair"}</Button>
      </header>
      <main>
        <Outlet />
      </main>
      <Toast />
    </div>
  );
}
export default Layout;
