import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useProducts } from "../context/ProductsContext";
import { useCartContext } from "../context/CartContext";
import { useAuthContext } from "../context/AuthContext";
import "../components/productos.css";

export default function Productos() {
  const { productos, cargando, error } = useProducts();
  const { agregarAlCarrito } = useCartContext();
  const { esAdmin } = useAuthContext();
  const navigate = useNavigate();
  const location = useLocation();

  const [busqueda, setBusqueda] = useState("");
  const [paginaActual, setPaginaActual] = useState(
    location.state?.paginaActual || 1
  );
  const productosPorPagina = 6;

  const productosFiltrados = productos.filter(
    (p) =>
      p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      (p.categoria &&
        p.categoria.toLowerCase().includes(busqueda.toLowerCase()))
  );

  const indiceUltimoProducto = paginaActual * productosPorPagina;
  const indicePrimerProducto =
    indiceUltimoProducto - productosPorPagina;
  const productosActuales = productosFiltrados.slice(
    indicePrimerProducto,
    indiceUltimoProducto
  );
  const totalPaginas = Math.ceil(
    productosFiltrados.length / productosPorPagina
  );

  if (cargando)
    return (
      <div className="container mt-4" role="status" aria-live="polite">
        <p>Cargando productos...</p>
      </div>
    );

  if (error)
    return (
      <div className="container mt-4" role="alert">
        <p>{error}</p>
      </div>
    );

  return (
    <div className="productos-container">
      <Helmet>
        <title>Productos | BoardGame&apos;s Hub</title>
        <meta
          name="description"
          content="Explorá nuestro catálogo de juegos de mesa. Juegos familiares, estratégicos y para todas las edades en BoardGame's Hub."
        />
      </Helmet>

      <header>
        <h1>Productos</h1>
      </header>

      <section
        className="filters p-3 mb-3"
        aria-label="Filtros de búsqueda de productos"
      >
        <label htmlFor="busqueda" className="sr-only">
          Buscar productos
        </label>
        <input
          id="busqueda"
          type="text"
          placeholder="Buscar por nombre o categoría..."
          value={busqueda}
          onChange={(e) => {
            setBusqueda(e.target.value);
            setPaginaActual(1);
          }}
          aria-label="Buscar productos por nombre o categoría"
        />
        <button
          className="btn btn--ghost"
          onClick={() => {
            setBusqueda("");
            setPaginaActual(1);
          }}
          aria-label="Resetear búsqueda"
        >
          Reset
        </button>
      </section>

      <section
        className="grid grid--cols-3"
        aria-label="Listado de productos"
      >
        {productosActuales.map((producto) => (
          <article
            key={producto.id}
            className="product-card"
            aria-labelledby={`producto-${producto.id}`}
          >
            <div className="product-media">
              <img
                src={producto.avatar}
                alt={`Imagen del juego de mesa ${producto.nombre}`}
              />
            </div>

            <div className="product-body">
              <h2
                id={`producto-${producto.id}`}
                className="product-title"
              >
                {producto.nombre}
              </h2>
              <p className="product-desc">
                {producto.descripcion}
              </p>

              <div className="product-footer">
                <div>
                  <div className="product-price">
                    ${Number(producto.precio).toLocaleString()}
                  </div>
                  <span className="product-stock">
                    Stock: {producto.stock ?? "—"}
                  </span>
                </div>

                {esAdmin ? (
                  <div
                    className="product-admin"
                    aria-label="Acciones de administrador"
                  >
                    <button
                      className="btn btn-text-white"
                      onClick={() =>
                        navigate("/formulario-producto", {
                          state: { producto, paginaActual },
                        })
                      }
                      aria-label={`Editar producto ${producto.nombre}`}
                    >
                      Editar
                    </button>
                    <button
                      className="btn btn-danger btn-text-white"
                      onClick={() =>
                        navigate("/eliminar-producto", {
                          state: { producto, paginaActual },
                        })
                      }
                      aria-label={`Eliminar producto ${producto.nombre}`}
                    >
                      Eliminar
                    </button>
                  </div>
                ) : (
                  <div
                    className="product-actions"
                    aria-label="Acciones del producto"
                  >
                    <Link
                      to={`/productos/${producto.id}`}
                      state={{ producto, paginaActual }}
                      className="btn btn--ghost btn-text-white"
                      aria-label={`Ver detalle del producto ${producto.nombre}`}
                    >
                      Ver
                    </Link>
                    <button
                      className="btn btn--primary btn-text-white"
                      onClick={() => agregarAlCarrito(producto)}
                      aria-label={`Agregar ${producto.nombre} al carrito`}
                    >
                      Agregar
                    </button>
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}
      </section>

      {totalPaginas > 1 && (
        <nav
          className="pagination"
          aria-label="Paginación de productos"
        >
          {Array.from({ length: totalPaginas }).map((_, i) => (
            <button
              key={i}
              className={`btn btn-text-white ${
                paginaActual === i + 1 ? "btn--primary" : ""
              }`}
              onClick={() => setPaginaActual(i + 1)}
              aria-label={`Ir a la página ${i + 1}`}
              aria-current={
                paginaActual === i + 1 ? "page" : undefined
              }
            >
              {i + 1}
            </button>
          ))}
        </nav>
      )}
    </div>
  );
}
