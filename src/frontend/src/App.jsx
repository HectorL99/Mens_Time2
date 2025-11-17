import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/HomePage";
import Login from "./pages/Login";
import LoginSuccess from "./pages/LoginSuccess";
import LoginError from './pages/LoginError';
import React from "react";
import Catalogo from "./pages/Catalogo";
import Contacto from "./pages/Contacto";
import MiCuenta from "./pages/MiCuenta";
import CrearCuenta from "./pages/CrearCuenta";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalogo" element={<Catalogo />} />
        <Route path="/login" element={<Login />} />
        <Route path="/login-error" element={<LoginError />} />
        <Route path="/login-success" element={<LoginSuccess />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/mi-cuenta" element={<MiCuenta />} />
        <Route path="/crear-cuenta" element={<CrearCuenta />} /> 
      </Routes>
    </BrowserRouter>
  );
}

export default App;
