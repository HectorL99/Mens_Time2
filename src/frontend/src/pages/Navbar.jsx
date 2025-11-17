import React from "react";
import { Link } from "react-router-dom";
import "../App.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <img src="/logo.png" alt="Men's Time Logo" className="logo-img" />
          <h2>MEN’S TIME</h2>
        </div>

        <ul className="navbar-links">
          <li><Link to="/">Inicio</Link></li>
          <li><Link to="/catalogo">Catálogo</Link></li>
          <li><Link to="/contacto">Contacto</Link></li>
          <li><Link to="/mi-cuenta">Mi cuenta</Link></li>
        </ul>

        <div className="navbar-right">
          <div className="search-box">
            <input type="text" placeholder="Buscar..." />
            <img src="/icon-search.svg" alt="Buscar" className="search-icon" />
          </div>
          <img src="/icon-cart.svg" alt="Carrito" className="cart-icon" />
        </div>
      </div>
    </nav>
  );
}
