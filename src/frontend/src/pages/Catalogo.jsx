import React, { useEffect, useState } from "react";
import "../App.css";

export default function Catalogo() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const obtenerProductos = async () => {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        if (!res.ok) throw new Error("Error al obtener los productos");
        const data = await res.json();
        setProductos(data);
      } catch (error) {
        console.error("Error al cargar productos:", error);
      } finally {
        setCargando(false);
      }
    };

    obtenerProductos();
  }, []);

  return (
    <div className="catalogo-page">
      <h1>Catálogo</h1>

      <div className="filtros">
        <span>Marca</span>
        <span>Precio</span>
        <span>Estilo</span>
        <span>Género</span>
      </div>

      {cargando ? (
        <p className="loading">Cargando productos...</p>
      ) : (
        <div className="catalogo-grid">
          {productos.slice(0, 8).map((producto) => (
            <div key={producto.id} className="catalogo-item">
              <img src={producto.image} alt={producto.title} />
              <h4>{producto.title}</h4>
              <p className="precio">S/ {(producto.price * 3.8).toFixed(2)}</p>
              <button className="btn-ver">Ver más</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
