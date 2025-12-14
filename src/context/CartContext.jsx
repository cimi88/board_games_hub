import React, { createContext, useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useProducts } from "./ProductsContext";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [carrito, setCarrito] = useState([]);
  const [cargaCompleta, setCargaCompleta] = useState(false);
  const { productos, editarProducto } = useProducts();

  useEffect(() => {
    try {
      const carritoGuardado = localStorage.getItem("carrito");
      if (carritoGuardado) setCarrito(JSON.parse(carritoGuardado));
    } catch (err) {
      console.error("Error parseando carrito desde localStorage", err);
    } finally {
      setCargaCompleta(true);
    }
  }, []);

  useEffect(() => {
    if (!cargaCompleta) return;
    try {
      if (carrito.length > 0) {
        localStorage.setItem("carrito", JSON.stringify(carrito));
      } else {
        localStorage.removeItem("carrito");
      }
    } catch (err) {
      console.error("Error guardando carrito:", err);
    }
  }, [carrito, cargaCompleta]);

  const agregarAlCarrito = (producto) => {
    if (producto.stock <= 0) {
      toast.error("No hay stock disponible");
      return;
    }

    setCarrito((prev) => {
      const existe = prev.find((p) => p.id === producto.id);
      if (existe) {
        return prev.map((p) =>
          p.id === producto.id ? { ...p, cantidad: (p.cantidad || 1) + 1 } : p
        );
      }
      return [...prev, { ...producto, cantidad: 1 }];
    });

    editarProducto({ ...producto, stock: producto.stock - 1 }).catch(console.error);
    toast.success(`"${producto.nombre}" agregado al carrito`);
  };

  const vaciarCarrito = () => {
    carrito.forEach((item) => {
      const productoOriginal = productos.find((p) => p.id === item.id);
      if (productoOriginal) {
        editarProducto({ ...productoOriginal, stock: productoOriginal.stock + (item.cantidad || 1) }).catch(console.error);
      }
    });

    setCarrito([]);
    toast.info("Carrito vaciado");
  };

  const eliminarDelCarrito = (productoId) => {
    setCarrito((prev) => {
      const productoEliminar = prev.find((p) => p.id === productoId);
      if (productoEliminar) {
        const productoOriginal = productos.find((p) => p.id === productoId);
        if (productoOriginal) {
          editarProducto({ ...productoOriginal, stock: productoOriginal.stock + (productoEliminar.cantidad || 1) }).catch(console.error);
        }
      }
      return prev.filter((p) => p.id !== productoId);
    });
    toast.info("Producto eliminado");
  };

  const quitarCantidad = (idProducto) => {
    setCarrito((prev) =>
      prev
        .map((producto) => {
          if (producto.id === idProducto) {
            const nuevaCantidad = Math.max((producto.cantidad || 1) - 1, 0);
            const productoOriginal = productos.find((p) => p.id === idProducto);
            if (productoOriginal) {
              editarProducto({ ...productoOriginal, stock: productoOriginal.stock + 1 }).catch(console.error);
            }
            return { ...producto, cantidad: nuevaCantidad };
          }
          return producto;
        })
        .filter((p) => p.cantidad > 0)
    );
  };

  const agregarCantidad = (idProducto) => {
    setCarrito((prev) =>
      prev.map((producto) => {
        if (producto.id === idProducto) {
          const productoOriginal = productos.find((p) => p.id === idProducto);
          if (productoOriginal && productoOriginal.stock > 0) {
            editarProducto({ ...productoOriginal, stock: productoOriginal.stock - 1 }).catch(console.error);
            return { ...producto, cantidad: (producto.cantidad || 1) + 1 };
          } else {
            toast.error("No hay stock suficiente");
          }
        }
        return producto;
      })
    );
  };

  const total = carrito.reduce((sum, item) => {
    const cantidad = item.cantidad || 1;
    return sum + Number(item.precio) * cantidad;
  }, 0);

  const value = {
    carrito,
    agregarAlCarrito,
    vaciarCarrito,
    eliminarDelCarrito,
    agregarCantidad,
    quitarCantidad,
    total,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCartContext() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCartContext debe usarse dentro de CartProvider");
  return ctx;
}
