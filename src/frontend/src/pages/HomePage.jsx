import { Link } from "react-router-dom";
import React, { useEffect, useState } from "react";
import "../App.css";

export default function HomePage() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);

  // Llamada a la API
  useEffect(() => {
    const obtenerProductos = async () => {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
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
    <div className="home-page">

      {/* 🔹 NAVBAR */}
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-logo">

            <h2>MEN’S TIME <span className="logo-dot">MT</span></h2>
          </div>

          <ul className="navbar-links">
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/catalogo">Catálogo</Link></li>
            <li><Link to="/contacto">Contacto</Link></li>       {/* ✔ CORREGIDO */}
            <li><Link to="/mi-cuenta">Mi cuenta</Link></li>     {/* ✔ CORREGIDO */}
          </ul>

          {/* 🔍 Barra de búsqueda e íconos */}
          <div className="navbar-right">
            <div className="search-box">
              <input type="text" placeholder="Buscar..." />
              <img src="/icon-search.png" alt="Buscar" className="search-icon" />
            </div>
            <img src="/icon-cart.png" alt="Carrito" className="cart-icon" />
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <img className="hero-watch" src="/reloj6.jpg" alt="Reloj principal" />
          <h1>Relojes</h1>
          <button className="btn-shop">Comprar ahora</button>
        </div>
      </section>

      {/* CATÁLOGO DESDE API */}
      <section className="section">
        <h2>Catálogo Destacado</h2>
        {cargando ? (
          <p className="loading">Cargando productos...</p>
        ) : (
          <div className="products-grid">
            {productos.slice(0, 4).map((producto) => (
              <div key={producto.id} className="product">
                <img
                  src={producto.image}
                  alt={producto.title}
                  className="reloj-img"
                />
                <p className="product-title">{producto.title}</p>
                <span className="product-price">
                  S/ {(producto.price * 3.8).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* NOVEDADES */}
      <section className="section novedades">
        <h2>Novedades</h2>
        <div className="novedades-grid">
          <div className="novedad-item">
            <img src="/nov-reloj1.webp" alt="G-SHOCK" />
            <p>G-SHOCK</p>
          </div>
          <div className="novedad-item">
            <img src="/nov-reloj2.webp" alt="Edifice" />
            <p>EDIFICE</p>
          </div>
          <div className="novedad-item">
            <img src="/nov-reloj3.webp" alt="Baby-G" />
            <p>BABY-G</p>
          </div>
        </div>
      </section>

      {/* LO MÁS VENDIDO */}
      <section className="section">
        <h2>Lo Más Vendido</h2>
        <div className="products-grid">
          <div className="product">
            <img src="/mas_vendidoreloj1.webp" alt="Reloj Mujer" />
            <p className="product-title">Reloj Bulova Para Mujer 821-11</p>
            <span className="product-price">S/ 150.00</span>
          </div>

          <div className="product">
            <img src="/mas_vendidoreloj2.webp" alt="Reloj Hombre Guess" />
            <p className="product-title">Reloj Hombre Guess GW0321</p>
            <span className="product-price">S/ 300.00</span>
          </div>

          <div className="product">
            <img src="/mas_vendidoreloj3.webp" alt="Reloj Mujer Guess" />
            <p className="product-title">Reloj Guess Para Mujer GW0529</p>
            <span className="product-price">S/ 350.00</span>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-col">
            <h4>Contáctanos</h4>
            <p>contacto@menstime.pe</p>
            <p>+51 906670174</p>
            <p>Av. Amazonas #555 - Pucallpa</p>
          </div>

          <div className="footer-col">
            <h4>Categorías Especiales</h4>
            <ul>
              <li>Blogs</li>
              <li>Día del padre</li>
              <li>Fiestas Patrias</li>
              <li>Black Friday</li>
              <li>Navidad</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Atención al Cliente</h4>
            <ul>
              <li>¿Quiénes somos?</li>
              <li>Preguntas frecuentes</li>
              <li>Términos y condiciones</li>
              <li>Política de reembolso</li>
              <li>Política de privacidad</li>
              <li>Libro de reclamaciones</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Síguenos en</h4>
            <p>Facebook | Instagram | TikTok</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>MEN’S TIME © {new Date().getFullYear()}</p>
        </div>
      </footer>
    </div>
  );
}
