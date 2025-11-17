import reloj from "../assets/imgSobreNosotros.png"; 
import Navbar from "./Navbar";
import Footer from "./Footer";

const Contacto = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* NAVBAR */}
      <Navbar />

      {/* SECCIÓN SOBRE NOSOTROS */}
      <section className="py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          {/* TÍTULO PRINCIPAL */}
          <h2 className="text-5xl font-bold text-center text-gray-800 mb-16">
            Sobre Nosotros
          </h2>

          {/* CONTENIDO CON IMAGEN Y TEXTO */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* IMAGEN */}
            <div className="order-2 lg:order-1">
              <img 
                src={reloj} 
                alt="Reloj de lujo" 
                className="w-full h-auto rounded-lg shadow-2xl hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* TEXTO */}
            <div className="order-1 lg:order-2 space-y-6">
              <h3 className="text-3xl font-bold text-gray-800 mb-6">
                Nuestra historia
              </h3>
              
              <p className="text-lg text-gray-700 leading-relaxed">
                En <strong className="text-gray-900">Men's Time</strong>, nos apasiona ofrecer a nuestros clientes relojes de alta calidad,
                diseñados para reflejar la elegancia, el estilo y la personalidad de cada hombre.
              </p>
              
              <p className="text-lg text-gray-700 leading-relaxed">
                Fundada con el compromiso de brindar una experiencia de compra única, nuestra tienda online se especializa
                en ofrecer una selección exclusiva de relojes de las mejores marcas internacionales, adaptados a todos los
                gustos y necesidades.
              </p>
              
              <p className="text-lg text-gray-700 leading-relaxed font-semibold">
                ¡Bienvenido a nuestra tienda, donde el tiempo no solo se mide, sino que se disfruta!
              </p>

              {/* BOTÓN OPCIONAL */}
              <div className="pt-6">
                <button className="bg-gray-900 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
                  Explorar Catálogo
                </button>
              </div>
            </div>
          </div>

          {/* VALORES O MISIÓN (OPCIONAL) */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="text-4xl mb-4">⌚</div>
              <h4 className="text-xl font-bold text-gray-800 mb-3">Calidad Premium</h4>
              <p className="text-gray-600">
                Seleccionamos cuidadosamente cada reloj para garantizar la más alta calidad y durabilidad.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="text-4xl mb-4">🚚</div>
              <h4 className="text-xl font-bold text-gray-800 mb-3">Envío Seguro</h4>
              <p className="text-gray-600">
                Entrega rápida y segura en todo el país, con empaque especial para proteger tu compra.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="text-4xl mb-4">💎</div>
              <h4 className="text-xl font-bold text-gray-800 mb-3">Exclusividad</h4>
              <p className="text-gray-600">
                Acceso a marcas exclusivas y ediciones limitadas que reflejan tu estilo único.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </div>
  );
};

export default Contacto;