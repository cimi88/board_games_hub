import React from "react";
import "../components/footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="app-footer"
      role="contentinfo"
      aria-label="Pie de página"
    >
      <div className="footer-inner metric">
        <div>
          {year} — <strong>BoardGame&apos;s Hub</strong>™ — Tienda de juegos de mesa
        </div>

        <address
          style={{ color: "#d4d4d4", fontStyle: "normal" }}
          aria-label="Autor del sitio"
        >
          Desarrollado por <b>Ezequiel Salgueiro ❤️</b>
        </address>
      </div>
    </footer>
  );
}
