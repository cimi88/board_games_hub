import { Helmet } from "react-helmet-async";
import { useAuthContext } from "../context/AuthContext";
import { useProducts } from "../context/ProductsContext";
import { useCountUp } from "../hooks/useCountUp";
import AdminLayout from "../layouts/AdminLayout";
import MetricCard from "../components/MetricCard";
import "../components/dashboard.css";

export default function Dashboard() {
  const { usuario, cerrarSesion } = useAuthContext();
  const { productos } = useProducts();

  const totalProductos = productos.length;
  const productosInvalidos = productos.filter(
    (p) => !Number.isFinite(Number(p.stock))
  );

  const totalStock = productos.reduce((acc, p) => {
    const stock = Number(p.stock);
    return acc + (Number.isFinite(stock) ? stock : 0);
  }, 0);

  const productosAnimados = useCountUp(totalProductos);
  const stockAnimado = useCountUp(totalStock);

  return (
    <AdminLayout>
      <Helmet>
        <title>Dashboard Administrativo | Panel de Control</title>
        <meta
          name="description"
          content="Panel administrativo para la gestión de productos, control de stock y métricas del sistema"
        />
        <meta
          name="keywords"
          content="Dashboard, panel administrativo, gestión de productos, stock, métricas"
        />
      </Helmet>

      <main
        className="dashboard-container"
        role="main"
        aria-labelledby="dashboard-title"
      >
        <h1 id="dashboard-title" className="dashboard-title">
          Dashboard Administrativo
        </h1>

        <section
          className="dashboard-metrics"
          role="region"
          aria-label="Métricas generales del sistema"
        >
          <MetricCard title="Productos" value={productosAnimados} />
          <MetricCard title="Stock total" value={stockAnimado} />
          <MetricCard title="Rol" value={usuario.nombre} texto />
          <MetricCard
            title="Productos sin stock"
            value={productosInvalidos.length}
          />
        </section>

        <button
          onClick={cerrarSesion}
          className="btn cerrar-sesion"
          aria-label="Cerrar sesión del panel administrativo"
        >
          Cerrar sesión
        </button>
      </main>
    </AdminLayout>
  );
}
