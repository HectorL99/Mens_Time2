import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white shadow-lg">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img 
              src="/logo.png" 
              alt="Men's Time Logo" 
              className="h-10 w-10 object-contain"
            />
            <h2 className="text-xl font-bold tracking-wide">MEN'S TIME</h2>
          </div>

          <ul className="hidden md:flex items-center space-x-8">
            <li>
              <Link 
                to="/" 
                className="hover:text-gray-300 transition-colors duration-200"
              >
                Inicio
              </Link>
            </li>
            <li>
              <Link 
                to="/catalogo" 
                className="hover:text-gray-300 transition-colors duration-200"
              >
                Catálogo
              </Link>
            </li>
            <li>
              <Link 
                to="/contacto" 
                className="hover:text-gray-300 transition-colors duration-200"
              >
                Contacto
              </Link>
            </li>
            <li>
              <Link 
                to="/mi-cuenta" 
                className="hover:text-gray-300 transition-colors duration-200"
              >
                Mi cuenta
              </Link>
            </li>
          </ul>

          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center bg-white rounded-full overflow-hidden">
              <input 
                type="text" 
                placeholder="Buscar..." 
                className="px-4 py-2 text-gray-800 focus:outline-none w-48"
              />
              <img 
                src="/icon-search.png" 
                alt="Buscar" 
                className="h-5 w-5 mr-3 cursor-pointer"
              />
            </div>

            {/* Cart Icon */}
            <img 
              src="/icon-cart.png" 
              alt="Carrito" 
              className="h-6 w-6 cursor-pointer hover:opacity-80 transition-opacity"
            />
          </div>
        </div>
      </div>
    </nav>
  );
}