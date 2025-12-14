import { useState, useEffect } from "react";
import { useAuthContext } from "../context/AuthContext";
import { Helmet } from "react-helmet-async";
import "./modalLogin.css";

export default function ModalLogin({ visible, onClose }) {
  const { iniciarSesion } = useAuthContext();

  const [form, setForm] = useState({ nombre: "", email: "" });
  const [error, setError] = useState("");
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (visible) {
      setForm({ nombre: "", email: "" });
      setError("");
      setShow(true);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [visible]);

  const handleClose = () => {
    setShow(false);
    setTimeout(() => {
      document.body.style.overflow = "";
      onClose();
    }, 300);
  };

  if (!visible && !show) return null;

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (form.nombre === "admin" && form.email === "1234@admin") {
      iniciarSesion("admin", form.email);
      handleClose();
      return;
    }

    if (form.nombre && form.email && form.nombre !== "admin") {
      iniciarSesion(form.nombre, form.email);
      handleClose();
      return;
    }

    setError("Credenciales inválidas. Admin: admin / 1234@admin");
  }

  return (
    <>
      <Helmet>
        <title>Iniciar sesión | BoardGame&apos;s Hub</title>
        <meta
          name="description"
          content="Accedé a tu cuenta en BoardGame's Hub para comprar juegos de mesa y gestionar tu perfil."
        />
      </Helmet>

      <div
        className={`modal-overlay ${show ? "show" : ""}`}
        onClick={handleClose}
      >
        <div
          className="app-modal"
          onClick={e => e.stopPropagation()}
        >
          <button className="close-btn" onClick={handleClose}>×</button>

          <h2>Iniciar sesión</h2>
          <p>Ingresá tu nombre y correo</p>

          {error && <p className="error">{error}</p>}

          <form onSubmit={handleSubmit}>
            <input
              className="input"
              type="text"
              name="nombre"
              placeholder="Nombre de usuario"
              value={form.nombre}
              onChange={handleChange}
              required
            />

            <input
              className="input"
              type="email"
              name="email"
              placeholder="Correo electrónico"
              value={form.email}
              onChange={handleChange}
              required
            />

            <button type="submit" className="btn--primary">
              Ingresar
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
