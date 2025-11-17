import React from "react";
import "../App.css";
import reloj from "../assets/imgSobreNosotros.png"; // 👈 Usa la imagen que subiste (guárdala en src/assets/reloj.png)

const Contacto = () => {
  return (
    <>
      {/* SECCIÓN SOBRE NOSOTROS */}
      <section className="sobre-nosotros">
        <h2>Sobre Nosotros</h2>

        <div className="sobre-nosotros-contenido">
          <img src={reloj} alt="Reloj de lujo" className="sobre-nosotros-img" />

          <div className="sobre-nosotros-texto">
            <h3>Nuestra historia</h3>
            <p>
              En <strong>Men’s Time</strong>, nos apasiona ofrecer a nuestros clientes relojes de alta calidad,
              diseñados para reflejar la elegancia, el estilo y la personalidad de cada hombre.
            </p>
            <p>
              Fundada con el compromiso de brindar una experiencia de compra única, nuestra tienda online se especializa
              en ofrecer una selección exclusiva de relojes de las mejores marcas internacionales, adaptados a todos los
              gustos y necesidades.
            </p>
            <p>
              ¡Bienvenido a nuestra tienda, donde el tiempo no solo se mide, sino que se disfruta!
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER DE CONTACTO */}
      <footer className="footer-contacto">
        <div className="footer-secciones">
          {/* Sección 1 - Contacto */}
          <div className="footer-col">
            <h4>Contáctanos</h4>
            <div className="footer-line"></div>
            <p>contacto@menstime.pe</p>
            <p>+51 906670174</p>
            <p>Av. Amazonas #555 - Pucallpa</p>
          </div>

          {/* Sección 2 - Categorías Especiales */}
          <div className="footer-col">
            <h4>Categorías Especiales</h4>
            <div className="footer-line"></div>
            <ul>
              <li>Blogs</li>
              <li>Día del Padre</li>
              <li>Fiestas Patrias</li>
              <li>Black Friday</li>
              <li>Navidad</li>
            </ul>
          </div>

          {/* Sección 3 - Atención al Cliente */}
          <div className="footer-col">
            <h4>Atención al Cliente</h4>
            <div className="footer-line"></div>
            <ul>
              <li>¿Quiénes somos?</li>
              <li>Preguntas frecuentes</li>
              <li>Términos y condiciones</li>
              <li>Política de reembolso</li>
              <li>Política de privacidad</li>
              <li>Libro de reclamaciones</li>
            </ul>
          </div>

          {/* Sección 4 - Redes sociales */}
          <div className="footer-col">
            <h4>Síguenos en</h4>
            <div className="footer-line"></div>
            <div className="social-icons">
              <a href="#"><img src="/facebook.svg" alt="Facebook" /></a>
              <a href="#"><img src="/instagram.svg" alt="Instagram" /></a>
              <a href="#"><img src="/tiktok.svg" alt="TikTok" /></a>
            </div>
          </div>
        </div>

        {/* Línea inferior */}
        <div className="footer-bottom">
          <hr />
          <p>MEN’S TIME © 2025</p>
        </div>
      </footer>
    </>
  );
};

export default Contacto;