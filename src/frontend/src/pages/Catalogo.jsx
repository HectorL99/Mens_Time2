import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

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
    <div className="min-h-screen bg-gray-50">
      {/* NAVBAR */}
      <Navbar />

      {/* CONTENIDO PRINCIPAL */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* TÍTULO */}
        <h1 className="text-5xl font-bold text-center text-gray-800 mb-12">
          Catálogo
        </h1>

        {/* FILTROS */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <button className="px-6 py-3 bg-white text-gray-700 font-semibold rounded-full shadow-md hover:bg-gray-900 hover:text-white transition-all duration-300">
            Marca
          </button>
          <button className="px-6 py-3 bg-white text-gray-700 font-semibold rounded-full shadow-md hover:bg-gray-900 hover:text-white transition-all duration-300">
            Precio
          </button>
          <button className="px-6 py-3 bg-white text-gray-700 font-semibold rounded-full shadow-md hover:bg-gray-900 hover:text-white transition-all duration-300">
            Estilo
          </button>
          <button className="px-6 py-3 bg-white text-gray-700 font-semibold rounded-full shadow-md hover:bg-gray-900 hover:text-white transition-all duration-300">
            Género
          </button>
        </div>

        {/* LOADING O PRODUCTOS */}
        {cargando ? (
          <div className="flex justify-center items-center h-64">
            <p className="text-2xl text-gray-600 animate-pulse">
              Cargando productos...
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {productos.slice(0, 8).map((producto) => (
              <div
                key={producto.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                {/* IMAGEN DEL PRODUCTO */}
                <div className="h-64 bg-gray-100 flex items-center justify-center p-4">
                  <img
                    src={producto.image}
                    alt={producto.title}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>

                {/* INFORMACIÓN DEL PRODUCTO */}
                <div className="p-4">
                  <h4 className="text-gray-800 font-medium mb-3 h-12 line-clamp-2">
                    {producto.title}
                  </h4>
                  
                  <p className="text-2xl font-bold text-gray-900 mb-4">
                    S/ {(producto.price * 3.8).toFixed(2)}
                  </p>

                  <button className="w-full bg-gray-900 text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-300 shadow-md hover:shadow-lg">
                    Ver más
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}