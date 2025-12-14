import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import "./Sidebar.css";

const STORAGE_KEY = "admin_sidebar_colapsado";
const MOBILE_WIDTH = 768;

export default function Sidebar() {
  const location = useLocation();

  const [colapsado, setColapsado] = useState(() => {
    const guardado = localStorage.getItem(STORAGE_KEY);
    return guardado === "true";
  });

  useEffect(() => {
    const colapsar = () => {
      if (window.innerWidth < MOBILE_WIDTH) {
        setColapsado(true);
      }
    };

    colapsar();
    window.addEventListener("resize", colapsar);
    return () => window.removeEventListener("resize", colapsar);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, colapsado);
  }, [colapsado]);

  return (
    <>
      <Helmet>
        <title>Panel de administración | BoardGame&apos;s Hub</title>
        <meta
          name="description"
          content="Panel de administración para gestionar productos y contenido de BoardGame's Hub."
        />
      </Helmet>

      <aside className={`sidebar ${colapsado ? "sidebar--collapsed" : ""}`}>
        <div className="sidebar-header">
          <span className="sidebar-title">
            {colapsado ? "🧩" : "Admin Panel"}
          </span>

          <button
            className="sidebar-toggle"
            onClick={() => setColapsado(!colapsado)}
            aria-label="Colapsar sidebar"
          >
            ☰
          </button>
        </div>

        <nav className="sidebar-nav">
          <SidebarLink
            to="/dashboard"
            active={location.pathname === "/dashboard"}
            icon="📊"
            text="Dashboard"
          />
          <SidebarLink
            to="/productos"
            active={location.pathname === "/productos"}
            icon="📦"
            text="Productos"
          />
          <SidebarLink
            to="/formulario-producto"
            active={location.pathname === "/formulario-producto"}
            icon="➕"
            text="Agregar"
          />
        </nav>
      </aside>
    </>
  );
}

function SidebarLink({ to, icon, text, active }) {
  return (
    <Link to={to} className={`sidebar-link ${active ? "active" : ""}`}>
      <span className="icon">{icon}</span>
      <span className="text">{text}</span>
    </Link>
  );
}
