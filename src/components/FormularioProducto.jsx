import { useState, useEffect } from "react";
import { useProducts } from "../context/ProductsContext";
import { useNavigate, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import "./FormularioProducto.css";

export default function FormularioProducto() {
  const { agregarProducto, editarProducto } = useProducts();
  const navigate = useNavigate();
  const location = useLocation();

  const productoEditar = location.state?.producto;
  const paginaAnterior = location.state?.paginaActual || 1;

  const [form, setForm] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
    stock: "",
    categoria: "",
    avatar: ""
  });

  useEffect(() => {
    if (productoEditar) {
      setForm({ ...productoEditar });
    }
  }, [productoEditar]);

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const productoFinal = {
      ...form,
      precio: Number(form.precio),
      stock: Number(form.stock)
    };

    if (!productoFinal.nombre || !Number.isFinite(productoFinal.precio)) {
      alert("Datos inválidos");
      return;
    }

    productoEditar
      ? await editarProducto({ ...productoEditar, ...productoFinal })
      : await agregarProducto(productoFinal);

    navigate("/productos", { state: { paginaActual: paginaAnterior } });
  }

  return (
    <div className="form-container">
      <Helmet>
        <title>
          {productoEditar ? "Editar producto" : "Agregar producto"} | Admin
        </title>
      </Helmet>

      <form className="producto-form" onSubmit={handleSubmit}>
        <h2>{productoEditar ? "Editar producto" : "Agregar producto"}</h2>

        {["nombre", "descripcion", "precio", "stock", "categoria", "avatar"].map((campo) => (
          <div className="form-group" key={campo}>
            <label htmlFor={campo}>{campo}</label>
            {campo === "descripcion" ? (
              <textarea
                id={campo}
                name={campo}
                value={form[campo]}
                onChange={handleChange}
              />
            ) : (
              <input
                id={campo}
                name={campo}
                type={campo === "precio" || campo === "stock" ? "number" : "text"}
                value={form[campo]}
                onChange={handleChange}
                aria-required={campo === "nombre" || campo === "precio" || campo === "stock"}
              />
            )}
          </div>
        ))}

        <div className="form-actions">
          <button type="button" className="nav-btn cancelar" onClick={() => navigate("/productos")}>
            Cancelar
          </button>
          <button type="submit" className="nav-btn guardar">
            Guardar
          </button>
        </div>
      </form>
    </div>
  );
}
