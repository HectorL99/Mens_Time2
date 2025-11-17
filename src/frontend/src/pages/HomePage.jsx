import { useState, useEffect } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function HomePage() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    // Cargar productos desde la API
    fetch("https://fakestoreapi.com/products/category/jewelery")
      .then((res) => res.json())
      .then((data) => {
        setProductos(data);
        setCargando(false);
      })
      .catch((error) => {
        console.error("Error al cargar productos:", error);
        setCargando(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* NAVBAR */}
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
          <img
            className="w-64 h-64 md:w-96 md:h-96 object-cover rounded-full shadow-2xl mb-8"
            src="/reloj6.jpg"
            alt="Reloj principal"
          />
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-wider">
            Relojes
          </h1>
          <button className="bg-white text-gray-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-200 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
            Comprar ahora
          </button>
        </div>
      </section>

      {/* CATÁLOGO DESTACADO DESDE API */}
      <section className="py-16 px-4 md:px-8 lg:px-16">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
          Catálogo Destacado
        </h2>
        {cargando ? (
          <p className="text-center text-gray-600 text-xl">
            Cargando productos...
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {productos.slice(0, 4).map((producto) => (
              <div
                key={producto.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-2"
              >
                <img
                  src={producto.image}
                  alt={producto.title}
                  className="w-full h-64 object-cover"
                />
                <div className="p-4">
                  <p className="text-gray-800 font-medium mb-2 line-clamp-2 h-12">
                    {producto.title}
                  </p>
                  <span className="text-2xl font-bold text-gray-900">
                    S/ {(producto.price * 3.8).toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* NOVEDADES */}
      <section className="py-16 px-4 md:px-8 lg:px-16 bg-white">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
          Novedades
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="group cursor-pointer">
            <div className="overflow-hidden rounded-lg shadow-lg">
              <img
                src="/nov-reloj1.webp"
                alt="G-SHOCK"
                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <p className="text-2xl font-semibold text-center mt-4 text-gray-800">
              G-SHOCK
            </p>
          </div>

          <div className="group cursor-pointer">
            <div className="overflow-hidden rounded-lg shadow-lg">
              <img
                src="/nov-reloj2.webp"
                alt="Edifice"
                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <p className="text-2xl font-semibold text-center mt-4 text-gray-800">
              EDIFICE
            </p>
          </div>

          <div className="group cursor-pointer">
            <div className="overflow-hidden rounded-lg shadow-lg">
              <img
                src="/nov-reloj3.webp"
                alt="Baby-G"
                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <p className="text-2xl font-semibold text-center mt-4 text-gray-800">
              BABY-G
            </p>
          </div>
        </div>
      </section>

      {/* LO MÁS VENDIDO */}
      <section className="py-16 px-4 md:px-8 lg:px-16 bg-gray-50">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
          Lo Más Vendido
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-2">
            <img
              src="/mas_vendidoreloj1.webp"
              alt="Reloj Mujer"
              className="w-full h-64 object-cover"
            />
            <div className="p-4">
              <p className="text-gray-800 font-medium mb-2">
                Reloj Bulova Para Mujer 821-11
              </p>
              <span className="text-2xl font-bold text-gray-900">
                S/ 150.00
              </span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-2">
            <img
              src="/mas_vendidoreloj2.webp"
              alt="Reloj Hombre Guess"
              className="w-full h-64 object-cover"
            />
            <div className="p-4">
              <p className="text-gray-800 font-medium mb-2">
                Reloj Hombre Guess GW0321
              </p>
              <span className="text-2xl font-bold text-gray-900">
                S/ 300.00
              </span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-2">
            <img
              src="/mas_vendidoreloj3.webp"
              alt="Reloj Mujer Guess"
              className="w-full h-64 object-cover"
            />
            <div className="p-4">
              <p className="text-gray-800 font-medium mb-2">
                Reloj Guess Para Mujer GW0529
              </p>
              <span className="text-2xl font-bold text-gray-900">
                S/ 350.00
              </span>
            </div>
          </div>
        </div>
      </section>
      <Footer></Footer>
    </div>
  );
}