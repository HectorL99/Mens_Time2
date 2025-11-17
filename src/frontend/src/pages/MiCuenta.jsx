import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function MiCuenta() {
  const navigate = useNavigate();

  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [mostrarPassword, setMostrarPassword] = useState(false);

  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!correo || !password) {
      setMensaje("Por favor completa todos los campos");
      return;
    }

    try {
      setCargando(true);
      setMensaje("");

      const response = await fetch("http://localhost:3000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: correo,
          password: password
        })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setMensaje(data.message || "Credenciales incorrectas");
        return;
      }

      // Guardar token y usuario
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      // Ir al Home
      navigate("/");

    } catch (error) {
      console.error(error);
      setMensaje("Error de conexión. Intenta otra vez.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">

      {/* LOGO CLICKEABLE */}
      <Link to="/" className="flex flex-col items-center mb-4 cursor-pointer">
        <h2 className="text-3xl font-bold text-gray-900">
          MEN’S TIME
        </h2>

        <div className="mt-2 bg-black text-white px-4 py-1 rounded-full font-semibold text-sm shadow">
          MT
        </div>
      </Link>

      {/* TÍTULO */}
      <h3 className="text-xl font-semibold mb-6 text-gray-800">
        Inicia Sesión
      </h3>

      {/* FORMULARIO */}
      <form
        onSubmit={handleSubmit}
        className="bg-white w-full max-w-sm p-6 rounded-xl shadow-md"
      >
        {/* MENSAJE */}
        {mensaje && (
          <div className="mb-4 text-center text-red-600 font-medium">
            {mensaje}
          </div>
        )}

        {/* Correo */}
        <label className="block text-gray-700 font-medium mb-1">
          Correo electrónico
        </label>
        <input
          type="email"
          placeholder="Ingrese su correo"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          className="w-full border border-gray-300 p-2 rounded mb-4 focus:outline-none focus:border-gray-600"
        />

        {/* Contraseña */}
        <label className="block text-gray-700 font-medium mb-1">
          Contraseña
        </label>

        <div className="relative mb-4">
          <input
            type={mostrarPassword ? "text" : "password"}
            placeholder="Ingrese su contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-gray-300 p-2 rounded pr-10 focus:outline-none focus:border-gray-600"
          />

          {/* OJO */}
          <span
            className="absolute right-3 top-2 cursor-pointer select-none text-gray-600"
            onClick={() => setMostrarPassword(!mostrarPassword)}
          >
            👁
          </span>
        </div>

        {/* BOTÓN */}
        <button
          type="submit"
          disabled={cargando}
          className="w-full bg-black text-white py-2 rounded hover:bg-gray-800 transition font-medium disabled:opacity-50"
        >
          {cargando ? "Entrando..." : "Entrar"}
        </button>

      </form>

      {/* REGISTRARSE */}
      <p className="mt-4 text-gray-700 text-sm">
        ¿No tienes cuenta?
        <Link to="/crear-cuenta" className="text-blue-600 ml-1 hover:underline">
          Regístrate
        </Link>
      </p>

    </div>
  );
}
