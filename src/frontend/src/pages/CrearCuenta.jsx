import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function CrearCuenta() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nombres: "",
    apellidos: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [mensaje, setMensaje] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje("");

    if (form.password !== form.confirmPassword) {
      setMensaje("Las contraseñas no coinciden");
      return;
    }

    try {
      const res = await fetch("http://localhost:3000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.email,
          name: `${form.nombres} ${form.apellidos}`,
          password: form.password
        })
      });

      const data = await res.json();

      if (!res.ok) {
        setMensaje(data.message || "Error al registrar usuario");
        return;
      }

      // 🔥 GUARDAR TOKEN Y USUARIO — MUY IMPORTANTE
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      setMensaje("Usuario registrado correctamente ✔️");

      // 🔥 REDIRIGIR A MI CUENTA
      setTimeout(() => {
        navigate("/mi-cuenta");
      }, 1000);

    } catch (error) {
      setMensaje("Error en el servidor");
    }
  };

  return (
    <div className="register-container">

      <div className="register-logo">
        <h2>MEN’S TIME <span className="logo-dot">MT</span></h2>
      </div>

      <h3 className="register-title">Crea tu cuenta</h3>

      <form className="register-form" onSubmit={handleSubmit}>

        <label>Nombres</label>
        <input
          type="text"
          name="nombres"
          onChange={handleChange}
          className="register-input"
        />

        <label>Apellidos</label>
        <input
          type="text"
          name="apellidos"
          onChange={handleChange}
          className="register-input"
        />

        <label>Correo electrónico</label>
        <input
          type="email"
          name="email"
          onChange={handleChange}
          className="register-input"
        />

        <label>Contraseña</label>
        <input
          type="password"
          name="password"
          onChange={handleChange}
          className="register-input"
        />

        <label>Confirmar contraseña</label>
        <input
          type="password"
          name="confirmPassword"
          onChange={handleChange}
          className="register-input"
        />

        <button className="register-btn">Registrarse</button>
      </form>

      {mensaje && <p style={{ marginTop: "15px", color: "red" }}>{mensaje}</p>}
    </div>
  );
}



