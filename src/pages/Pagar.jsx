import React from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";
import { useCartContext } from "../context/CartContext";
import "../components/pagar.css";

export default function Pagar() {
  const { usuario, cerrarSesion } = useAuthContext();
  const { carrito, total, vaciarCarrito } = useCartContext();
  const navigate = useNavigate();

  const tokenActual = localStorage.getItem("authToken");

  const comprar = () => {
    alert("¡Compra realizada con éxito!");
    vaciarCarrito();
    navigate("/productos");
  };

  const manejarCerrarSesion = () => {
    vaciarCarrito();
    cerrarSesion();
    navigate("/productos");
  };

  return (
    <div className="pagar-container">
      <Helmet>
        <title>Pagar | BoardGame&apos;s Hub</title>
        <meta
          name="description"
          content="Finalizá tu compra de juegos de mesa de forma segura en BoardGame's Hub. Revisá tu pedido y confirmá el pago."
        />
      </Helmet>

      <main className="p-3">
        <header>
          <h1 className="h2">Pagar</h1>
        </header>

        <section
          className="usuario-info"
          aria-label="Información del usuario"
        >
          <div className="p-muted">
            Hola <strong>{usuario?.nombre}</strong>
          </div>
          <div className="small">Email: {usuario?.email}</div>

          <div
            className="token-box"
            aria-label="Token de autenticación del usuario"
          >
            <strong>Token:</strong> {tokenActual}
          </div>
        </section>

        <hr />

        {carrito.length > 0 ? (
          <>
            <section
              className="carrito-list"
              aria-label="Resumen de productos a pagar"
            >
              {carrito.map((producto) => {
                const cantidad = Number(producto.cantidad || 1);
                const subtotal = cantidad * Number(producto.precio);

                return (
                  <article
                    key={producto.id}
                    className="carrito-item"
                    aria-labelledby={`pagar-producto-${producto.id}`}
                  >
                    <img
                      src={producto.avatar}
                      alt={`Imagen del producto ${producto.nombre}`}
                    />

                    <div className="carrito-item-info">
                      <div
                        id={`pagar-producto-${producto.id}`}
                        className="producto-nombre"
                      >
                        {producto.nombre}
                      </div>

                      <div className="small">
                        Precio u.: $
                        {Number(producto.precio).toLocaleString()}
                      </div>

                      <div className="small">
                        Cantidad: {cantidad}
                      </div>

                      <div className="subtotal">
                        <strong>
                          Subtotal: $
                          {Number(subtotal).toLocaleString()}
                        </strong>
                      </div>
                    </div>
                  </article>
                );
              })}
            </section>

            <section
              className="carrito-actions"
              aria-label="Acciones de pago"
            >
              <div>
                <button
                  className="pagar-btn btn-vaciar me-2"
                  onClick={vaciarCarrito}
                  aria-label="Vaciar carrito de compras"
                >
                  Vaciar Carrito
                </button>

                <button
                  className="pagar-btn btn-logout"
                  onClick={manejarCerrarSesion}
                  aria-label="Cerrar sesión y volver a productos"
                >
                  Cerrar sesión
                </button>
              </div>

              <div
                className="total-info"
                aria-label="Total a pagar"
              >
                <div className="p-muted small">
                  Total a pagar
                </div>
                <div className="h2 total-amount">
                  ${Number(total).toLocaleString()}
                </div>
                <button
                  className="btn btn-primary mt-2"
                  onClick={comprar}
                  aria-label="Confirmar compra y pagar"
                >
                  Confirmar y Pagar
                </button>
              </div>
            </section>
          </>
        ) : (
          <p
            className="p-muted"
            role="status"
            aria-live="polite"
          >
            No hay productos en el carrito
          </p>
        )}
      </main>
    </div>
  );
}
