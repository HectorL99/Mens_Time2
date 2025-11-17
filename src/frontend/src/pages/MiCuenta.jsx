import { useState } from "react";
import { Link } from "react-router-dom"; 

export default function MiCuenta() {
  const [mostrarPassword, setMostrarPassword] = useState(false);

  //Traer tu api de registro 
  return (
    <div className="login-container">

      {/* LOGO SUPERIOR */}
      <div className="login-logo">
        <h2>MEN’S TIME <span className="logo-dot">MT</span></h2>
      </div>

      {/* TÍTULO */}
      <h3 className="login-title">Inicia Sesión</h3>

      {/* FORMULARIO */}
      <form className="login-form">

        {/* Correo */}
        <label>Correo electrónico</label>
        <input
          type="email"
          placeholder="Ingrese su correo"
          className="login-input"
        />

        {/* Contraseña */}
        <label>Contraseña</label>
        <div className="password-box">
          <input
            type={mostrarPassword ? "text" : "password"}
            placeholder="Ingrese su contraseña"
            className="login-input"
          />
          <span
            className="password-toggle"
            onClick={() => setMostrarPassword(!mostrarPassword)}
          >
            👁
          </span>
        </div>

        {/* BOTÓN */}
        <button type="submit" className="login-btn">
          Entrar
        </button>

      </form>

      {/* REGISTRO */}
      <p className="login-register">
        ¿No tienes cuenta? <Link to="/crear-cuenta">Regístrate</Link>
      </p>

    </div>
  );
}
