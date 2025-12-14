import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import Inicio from "./pages/Inicio";
import Servicios from "./pages/Servicios";
import Navbar from "./pages/Navbar";
import Productos from "./pages/Productos";
import Carrito from "./pages/Carrito";
import ProductoDetalle from "./pages/DetalleProductos";
import Pagar from "./pages/Pagar";
import RutaProtegida from "./pages/RutaProtegida";
import IniciarSesion from "./pages/IniciarSesion";
import Footer from "./pages/Footer";
import Dashboard from "./pages/Dashboard";

import FormularioProducto from "./components/FormularioProducto";
import EliminarProducto from "./components/EliminarProducto";

import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import { ProductsProvider } from "./context/ProductsContext";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const location = useLocation();

  const esRutaAdmin =
    location.pathname.startsWith("/dashboard") ||
    location.pathname.startsWith("/formulario-producto") ||
    location.pathname.startsWith("/eliminar-producto");

  return (
    <AuthProvider>
      <ProductsProvider>
        <CartProvider>

          {!esRutaAdmin && <Navbar />}

          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/servicios" element={<Servicios />} />
            <Route path="/productos" element={<Productos />} />
            <Route path="/productos/:id" element={<ProductoDetalle />} />
            <Route path="/productos/:categoria/:id" element={<ProductoDetalle />} />
            <Route path="/iniciar-sesion" element={<IniciarSesion />} />
            <Route path="/carrito" element={<Carrito />} />

            <Route
              path="/pagar"
              element={
                <RutaProtegida>
                  <Pagar />
                </RutaProtegida>
              }
            />

            <Route
              path="/dashboard"
              element={
                <RutaProtegida soloAdmin>
                  <Dashboard />
                </RutaProtegida>
              }
            />

            <Route
              path="/formulario-producto"
              element={
                <RutaProtegida soloAdmin>
                  <FormularioProducto />
                </RutaProtegida>
              }
            />

            <Route
              path="/eliminar-producto"
              element={
                <RutaProtegida soloAdmin>
                  <EliminarProducto />
                </RutaProtegida>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

          {!esRutaAdmin && <Footer />}

          <ToastContainer
            position="top-left"
            autoClose={1000}
            hideProgressBar={true}
            closeOnClick
            draggable
            pauseOnHover
          />

        </CartProvider>
      </ProductsProvider>
    </AuthProvider>
  );
}

export default App;
