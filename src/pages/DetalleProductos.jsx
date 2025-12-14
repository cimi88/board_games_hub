import { useLocation, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useCartContext } from "../context/CartContext";
import { useProducts } from "../context/ProductsContext";
import "../components/detalle.css";

export default function DetalleProductos() {
  const location = useLocation();
  const navigate = useNavigate();
  const { agregarAlCarrito } = useCartContext();
  const { productos } = useProducts();

  const productoId = location.state?.producto?.id;
  const paginaAnterior = location.state?.paginaActual || 1;

  const producto = productos.find((p) => p.id === productoId);

  if (!producto) {
    return (
      <div className="carrito-container">
        <Helmet>
          <title>Producto no encontrado | BoardGame&apos;s Hub</title>
          <meta
            name="description"
            content="El producto solicitado no pudo ser encontrado en BoardGame's Hub."
          />
        </Helmet>

        <div className="metric" role="alert">
          <h1>Producto no encontrado</h1>
          <p>No se pudo cargar la información del producto.</p>
          <button
            onClick={() =>
              navigate("/productos", {
                state: { paginaActual: paginaAnterior },
              })
            }
            className="btn--primary"
            aria-label="Volver al listado de productos"
          >
            Volver a productos
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="carrito-container">
      <Helmet>
        <title>{producto.nombre} | BoardGame&apos;s Hub</title>
        <meta
          name="description"
          content={`${producto.nombre}. ${producto.descripcion}`}
        />
      </Helmet>

      <article
        className="metric"
        style={{ padding: 18 }}
        aria-labelledby="producto-titulo"
      >
        <div className="detalle-grid">
          <div className="detalle-media">
            <img
              src={producto.avatar}
              alt={`Imagen del juego de mesa ${producto.nombre}`}
              className="detalle-img"
            />
          </div>

          <div className="detalle-info">
            <h1
              id="producto-titulo"
              style={{ color: "#f59e0b" }}
            >
              {producto.nombre}
            </h1>

            <p style={{ color: "#d4d4d4" }}>
              {producto.descripcion}
            </p>

            <div
              style={{
                marginTop: 10,
                display: "flex",
                gap: 12,
                alignItems: "center",
              }}
            >
              <div
                className="product-price"
                style={{ color: "#f59e0b" }}
                aria-label={`Precio ${Number(
                  producto.precio
                ).toLocaleString()} pesos`}
              >
                ${Number(producto.precio).toLocaleString()}
              </div>
              <div style={{ color: "#d4d4d4" }}>
                Stock: {producto.stock ?? "—"}
              </div>
            </div>

            <div
              style={{
                marginTop: 18,
                display: "flex",
                gap: 8,
              }}
            >
              <button
                onClick={() =>
                  navigate("/productos", {
                    state: { paginaActual: paginaAnterior },
                  })
                }
                className="btn--ghost"
                aria-label="Volver al listado de productos"
              >
                Volver
              </button>

              <button
                onClick={() => agregarAlCarrito(producto)}
                className="btn--primary"
                aria-label={`Agregar ${producto.nombre} al carrito`}
              >
                Agregar al carrito
              </button>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
