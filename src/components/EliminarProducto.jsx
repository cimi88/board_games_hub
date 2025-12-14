import React, { useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { useProducts } from "../context/ProductsContext";
import { Helmet } from "react-helmet-async";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./EliminarProducto.css";

export default function EliminarProducto() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { productos } = useProducts();

  const [eliminando, setEliminando] = useState(false);

  const prod = location.state?.producto;
  const paginaAnterior = location.state?.paginaActual || 1;

  const eliminarProducto = async () => {
    try {
      setEliminando(true);

      const response = await fetch(
        `https://68d482e3214be68f8c696ae2.mockapi.io/api/productos/${prod.id}`,
        { method: "DELETE" }
      );

      if (!response.ok) throw new Error();

      toast.success("Producto eliminado correctamente.");
      setTimeout(() => navigate("/productos"), 1200);
    } catch {
      toast.error("No se pudo eliminar el producto.");
    } finally {
      setEliminando(false);
    }
  };

  if (!prod) {
    return (
      <div className="eliminar-container">
        <p className="eliminar-error" role="alert">
          Producto no encontrado.
        </p>
      </div>
    );
  }

  return (
    <div className="eliminar-container">
      <Helmet>
        <title>Eliminar producto | Panel Admin</title>
        <meta
          name="description"
          content={`Confirmar eliminación del producto ${prod.nombre}`}
        />
      </Helmet>

      <div className="eliminar-card">
        <h2 className="eliminar-title">Eliminar producto</h2>

        <p className="eliminar-warning" role="alert">
          Esta acción no se puede deshacer
        </p>

        <div className="eliminar-info">
          <p><strong>Nombre:</strong> {prod.nombre}</p>
          <p><strong>Precio:</strong> ${prod.precio}</p>
          <p><strong>Descripción:</strong> {prod.descripcion || "--"}</p>

          {prod.imagen && (
            <img
              src={prod.imagen}
              alt={`Imagen del producto ${prod.nombre}`}
              className="eliminar-img"
            />
          )}
        </div>

        <div className="eliminar-actions">
          <button
            className="btn btn-danger"
            onClick={eliminarProducto}
            disabled={eliminando}
            aria-label="Confirmar eliminación del producto"
          >
            {eliminando ? "Eliminando..." : "Confirmar"}
          </button>

          <button
            className="btn btn-secondary"
            onClick={() =>
              navigate("/productos", { state: { paginaActual: paginaAnterior } })
            }
            aria-label="Cancelar eliminación"
          >
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}
