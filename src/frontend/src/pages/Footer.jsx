export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Contáctanos */}
        <div>
          <h4 className="text-xl font-bold mb-4">Contáctanos</h4>
          <p className="text-gray-300 mb-2">contacto@menstime.pe</p>
          <p className="text-gray-300 mb-2">+51 906670174</p>
          <p className="text-gray-300">Av. Amazonas #555 - Pucallpa</p>
        </div>

        {/* Categorías Especiales */}
        <div>
          <h4 className="text-xl font-bold mb-4">Categorías Especiales</h4>
          <ul className="space-y-2">
            <li className="text-gray-300 hover:text-white cursor-pointer transition-colors">
              Blogs
            </li>
            <li className="text-gray-300 hover:text-white cursor-pointer transition-colors">
              Día del padre
            </li>
            <li className="text-gray-300 hover:text-white cursor-pointer transition-colors">
              Fiestas Patrias
            </li>
            <li className="text-gray-300 hover:text-white cursor-pointer transition-colors">
              Black Friday
            </li>
            <li className="text-gray-300 hover:text-white cursor-pointer transition-colors">
              Navidad
            </li>
          </ul>
        </div>

        {/* Atención al Cliente */}
        <div>
          <h4 className="text-xl font-bold mb-4">Atención al Cliente</h4>
          <ul className="space-y-2">
            <li className="text-gray-300 hover:text-white cursor-pointer transition-colors">
              ¿Quiénes somos?
            </li>
            <li className="text-gray-300 hover:text-white cursor-pointer transition-colors">
              Preguntas frecuentes
            </li>
            <li className="text-gray-300 hover:text-white cursor-pointer transition-colors">
              Términos y condiciones
            </li>
            <li className="text-gray-300 hover:text-white cursor-pointer transition-colors">
              Política de reembolso
            </li>
            <li className="text-gray-300 hover:text-white cursor-pointer transition-colors">
              Política de privacidad
            </li>
            <li className="text-gray-300 hover:text-white cursor-pointer transition-colors">
              Libro de reclamaciones
            </li>
          </ul>
        </div>

        {/* Síguenos en */}
        <div>
          <h4 className="text-xl font-bold mb-4">Síguenos en</h4>
          <div className="flex space-x-4 text-gray-300">
            <a 
              href="#" 
              className="hover:text-white transition-colors"
              aria-label="Facebook"
            >
              Facebook
            </a>
            <span>|</span>
            <a 
              href="#" 
              className="hover:text-white transition-colors"
              aria-label="Instagram"
            >
              Instagram
            </a>
            <span>|</span>
            <a 
              href="#" 
              className="hover:text-white transition-colors"
              aria-label="TikTok"
            >
              TikTok
            </a>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="border-t border-gray-700 mt-8 pt-6 text-center">
        <p className="text-gray-400">
          MEN'S TIME © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}