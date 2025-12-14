import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { useCartContext } from "../context/CartContext";
import { useNavigate, useLocation } from "react-router-dom";
import ModalLogin from "../components/ModalLogin";
import "../components/carrito.css";

export default function Carrito() {
  const {
    carrito,
    vaciarCarrito,
    agregarCantidad,
    quitarCantidad,
    eliminarDelCarrito,
    total,
  } = useCartContext();

  const navigate = useNavigate();
  const location = useLocation();

  const [modalVisible, setModalVisible] = useState(false);
  const handleLoginClose = () => setModalVisible(false);

  return (
    <div className="carrito-container">
      <Helmet>
        <title>Carrito de compras | BoardGame&apos;s Hub</title>
        <meta
          name="description"
          content="Revisá los productos agregados a tu carrito antes de finalizar la compra en BoardGame's Hub."
        />
      </Helmet>

      <header>
        <h1 className="dashboard-title">Tu carrito</h1>
      </header>

      {carrito.length === 0 ? (
        <section
          className="carrito-vacio metric"
          role="status"
          aria-live="polite"
        >
          <p>Tu carrito está vacío.</p>
          <button
            className="btn--primary mt-2"
            onClick={() => navigate("/productos")}
            aria-label="Ir al listado de productos"
          >
            Ver productos
          </button>
        </section>
      ) : (
        <>
          <section
            className="carrito-card metric"
            aria-label="Productos en el carrito"
          >
            {carrito.map((item) => (
              <article
                key={item.id}
                className="carrito-item"
                aria-labelledby={`carrito-item-${item.id}`}
              >
                <img
                  src={item.avatar}
                  alt={`Imagen del producto ${item.nombre}`}
                  className="carrito-img"
                />

                <div className="carrito-info">
                  <strong
                    id={`carrito-item-${item.id}`}
                    className="carrito-nombre"
                  >
                    {item.nombre}
                  </strong>

                  <span className="small" style={{ color: "#d4d4d4" }}>
                    Precio unitario: $
                    {Number(item.precio).toLocaleString()}
                  </span>

                  <div
                    className="carrito-cantidad"
                    aria-label={`Modificar cantidad de ${item.nombre}`}
                  >
                    <button
                      className="btn-qty"
                      onClick={() => quitarCantidad(item.id)}
                      aria-label={`Disminuir cantidad de ${item.nombre}`}
                    >
                      −
                    </button>

                    <span className="cantidad" aria-live="polite">
                      {item.cantidad}
                    </span>

                    <button
                      className="btn-qty"
                      onClick={() => agregarCantidad(item.id)}
                      aria-label={`Aumentar cantidad de ${item.nombre}`}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="carrito-subtotal">
                  <span className="small" style={{ color: "#d4d4d4" }}>
                    Subtotal
                  </span>

                  <div className="product-price">
                    $
                    {(item.precio * item.cantidad).toLocaleString()}
                  </div>

                  <button
                    className="btn-remove"
                    onClick={() => eliminarDelCarrito(item.id)}
                    aria-label={`Eliminar ${item.nombre} del carrito`}
                  >
                    🗑
                  </button>
                </div>
              </article>
            ))}

            <div className="carrito-actions">
              <button
                className="btn--ghost"
                onClick={vaciarCarrito}
                aria-label="Vaciar carrito de compras"
              >
                Vaciar carrito
              </button>

              <div
                className="carrito-total metric"
                aria-label="Resumen del carrito"
              >
                <span style={{ color: "#d4d4d4" }}>Total</span>
                <div className="h3" style={{ color: "#f59e0b" }}>
                  ${total.toLocaleString()}
                </div>
                <button
                  className="btn--primary mt-1"
                  onClick={() => {
                    navigate("/pagar");
                    setModalVisible(true);
                  }}
                  aria-label="Confirmar compra y proceder al pago"
                >
                  Confirmar y pagar
                </button>
              </div>
            </div>
          </section>

          <div
            className="carrito-sticky"
            role="region"
            aria-label="Total del carrito"
          >
            <span>Total: ${total.toLocaleString()}</span>
            <button
              className="btn--primary"
              onClick={() => navigate("/pagar")}
              aria-label="Ir a la página de pago"
            >
              Pagar
            </button>
          </div>

          <ModalLogin
            visible={modalVisible}
            onClose={handleLoginClose}
            ubicacion={location}
          />
        </>
      )}
    </div>
  );
}
