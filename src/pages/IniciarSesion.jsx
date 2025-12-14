import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";
import "../components/iniciarSesion.css";

export default function IniciarSesion() {
  const { iniciarSesion } = useAuthContext();
  const navigate = useNavigate();
  const ubicacion = useLocation();

  const [formulario, setFormulario] = useState({ nombre: "", email: "" });

  const manejarEnvio = (e) => {
    e.preventDefault();

    if (formulario.nombre === "admin" && formulario.email === "1234@admin") {
      localStorage.setItem("authEmail", formulario.email);
      iniciarSesion("admin", formulario.email);
      navigate("/dashboard");
      return;
    }

    if (formulario.nombre && formulario.email && formulario.nombre !== "admin") {
      localStorage.setItem("authEmail", formulario.email);
      iniciarSesion(formulario.nombre, formulario.email);

      if (ubicacion.state?.carrito) {
        navigate("/pagar", { state: { carrito: ubicacion.state.carrito } });
      } else {
        navigate("/productos");
      }
      return;
    }

    alert("Credenciales invalidas. Para admin usa: admin / 1234@admin");
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Iniciar sesion</h2>
        <p>Ingresa tu nombre y email para continuar</p>

        <form onSubmit={manejarEnvio}>
          <input
            className="input"
            type="text"
            placeholder="Nombre completo"
            value={formulario.nombre}
            onChange={(e) =>
              setFormulario({ ...formulario, nombre: e.target.value })
            }
            required
          />
          <input
            className="input"
            type="email"
            placeholder="Email"
            value={formulario.email}
            onChange={(e) =>
              setFormulario({ ...formulario, email: e.target.value })
            }
            required
          />

          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn--primary" type="submit">
              Iniciar sesion
            </button>
            <button
              className="btn--ghost"
              type="button"
              onClick={() => navigate("/productos")}
            >
              Cancelar
            </button>
          </div>
        </form>

        <p className="info-text">
          <strong>No recuerdas las credenciales de admin?</strong> Usa admin /
          1234@admin
        </p>
      </div>
    </div>
  );
}