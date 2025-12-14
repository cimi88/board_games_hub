import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import { useCartContext } from "../context/CartContext";
import { useAuthContext } from "../context/AuthContext";
import ModalLogin from "../components/ModalLogin";
import "../components/navbar.css";

export default function Navbar() {
  const { carrito } = useCartContext();
  const { isAuthenticated, usuario, cerrarSesion, esAdmin } = useAuthContext();
  const [modalVisible, setModalVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const handleLoginClose = () => setModalVisible(false);
  const closeMenu = () => setMenuOpen(false);

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <header className="navbar">
        <div className="nav-inner container">
          <div className="nav-left">
            <Link
              to="/"
              className="nav-logo"
              onClick={closeMenu}
              aria-label="Ir al inicio"
            >
              Mi Hub
            </Link>

            <nav
              className={`nav-links ${menuOpen ? "open" : ""}`}
              role="navigation"
              aria-label="Navegación principal"
            >
              <Link
                to="/servicios"
                className="nav-link"
                onClick={closeMenu}
                aria-current={isActive("/servicios") ? "page" : undefined}
              >
                Servicios
              </Link>

              <Link
                to="/productos"
                className="nav-link"
                onClick={closeMenu}
                aria-current={isActive("/productos") ? "page" : undefined}
              >
                Productos
              </Link>

              {isAuthenticated && esAdmin && (
                <>
                  <Link
                    to="/dashboard"
                    className="nav-btn nav-dashboard"
                    onClick={closeMenu}
                    aria-current={isActive("/dashboard") ? "page" : undefined}
                  >
                    Dashboard
                  </Link>

                  <Link
                    to="/formulario-producto"
                    className="nav-btn nav-dashboard nav-btn-secondary"
                    onClick={closeMenu}
                    aria-current={
                      isActive("/formulario-producto") ? "page" : undefined
                    }
                  >
                    Agregar producto
                  </Link>
                </>
              )}
            </nav>
          </div>

          <div className="nav-right">
            {!isAuthenticated ? (
              <button
                type="button"
                className="nav-btn"
                onClick={() => setModalVisible(true)}
                aria-label="Iniciar sesión"
              >
                Iniciar sesión
              </button>
            ) : (
              <>
                <span
                  className="nav-username"
                  aria-label={`Usuario autenticado ${usuario?.nombre}`}
                >
                  Hola, {usuario?.nombre}
                </span>
                <button
                  type="button"
                  className="nav-btn"
                  onClick={cerrarSesion}
                  aria-label="Cerrar sesión"
                >
                  Cerrar sesión
                </button>
              </>
            )}

            <Link
              to="/carrito"
              className="nav-cart"
              aria-label={`Carrito de compras, ${carrito?.length || 0} productos`}
            >
              <FaShoppingCart size={18} aria-hidden="true" />
              {carrito?.length > 0 && (
                <span
                  className="nav-cart-count"
                  aria-live="polite"
                >
                  {carrito.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              className="nav-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Abrir o cerrar menú"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </header>

      <ModalLogin
        visible={modalVisible}
        onClose={handleLoginClose}
        ubicacion={location}
      />
    </>
  );
}
