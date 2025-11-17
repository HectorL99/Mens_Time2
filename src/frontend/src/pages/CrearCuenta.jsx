import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(false);
  const [tipoMensaje, setTipoMensaje] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setMensaje("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      setMensaje("Por favor, completa todos los campos");
      setTipoMensaje("error");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setMensaje("Las contraseñas no coinciden");
      setTipoMensaje("error");
      return;
    }

    if (formData.password.length < 6) {
      setMensaje("La contraseña debe tener al menos 6 caracteres");
      setTipoMensaje("error");
      return;
    }

    setCargando(true);
    setMensaje("");

    try {
      const response = await fetch("http://localhost:3000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password
        })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setMensaje(data.message || "Usuario registrado exitosamente");
        setTipoMensaje("success");

        if (data.token) {
          localStorage.setItem("token", data.token);
          localStorage.setItem("user", JSON.stringify(data.data.user));
        }

        setTimeout(() => {
          navigate("/");
        }, 2000);
      } else {
        setMensaje(data.message || "Error al registrar usuario");
        setTipoMensaje("error");
      }
    } catch (error) {
      console.error("Error:", error);
      setMensaje("Error de conexión. Intenta nuevamente.");
      setTipoMensaje("error");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center px-4 py-12">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">

        {/* LOGO CLICKEABLE */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-block cursor-pointer select-none">
            <h2 className="text-4xl font-bold text-gray-900">
              MEN'S TIME
            </h2>
            <div className="inline-block mt-2 px-4 py-2 bg-gray-900 text-white rounded-full font-bold text-sm shadow">
              MT
            </div>
          </Link>
        </div>

        {/* TÍTULO */}
        <h3 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Crea tu cuenta
        </h3>

        {/* FORMULARIO */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* NOMBRE */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Nombre completo
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
              placeholder="Ingresa tu nombre"
            />
          </div>

          {/* EMAIL */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Correo electrónico
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
              placeholder="ejemplo@correo.com"
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Contraseña
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
              placeholder="Mínimo 6 caracteres"
            />
          </div>

          {/* CONFIRM PASSWORD */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Confirmar contraseña
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
              placeholder="Repite tu contraseña"
            />
          </div>

          {/* BOTÓN */}
          <button
            type="submit"
            disabled={cargando}
            className="w-full bg-gray-900 text-white py-4 rounded-lg font-bold text-lg hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {cargando ? "Registrando..." : "Registrarse"}
          </button>
        </form>

        {/* MENSAJES */}
        {mensaje && (
          <div
            className={`mt-5 p-4 rounded-lg text-center font-semibold ${
              tipoMensaje === "success"
                ? "bg-green-100 text-green-800 border border-green-300"
                : "bg-red-100 text-red-800 border border-red-300"
            }`}
          >
            {mensaje}
          </div>
        )}

        {/* LINK LOGIN */}
        <p className="text-center text-gray-600 mt-6">
          ¿Ya tienes cuenta?{" "}
          <Link
            to="/login"
            className="text-gray-900 font-semibold hover:underline"
          >
            Inicia sesión
          </Link>
        </p>
      </div>
    </div>
  );
}
