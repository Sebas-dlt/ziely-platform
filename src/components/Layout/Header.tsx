import React, { useState } from 'react';
import { Menu, X, User, LogIn, Rocket, Heart } from 'lucide-react';
import Logo from '../Logo/Logo';

interface HeaderProps {
  onOpenProjectFlow?: () => void;
  onOpenDeveloperFlow?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenProjectFlow, onOpenDeveloperFlow }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'Cómo Funciona', href: '#how-it-works' },
    { name: 'Desarrolladores', href: '#developers' },
    { name: 'Clientes', href: '#clients' },
    { name: 'Ziely for Good', href: '/ziely-for-good', special: true },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/98 backdrop-blur-lg border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <a href="/" className="flex items-center">
            <Logo size="md" showTagline={true} />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-1.5 ${
                  item.special
                    ? 'text-pink-600 hover:text-pink-700 hover:bg-pink-50'
                    : 'text-gray-600 hover:text-emerald-600 hover:bg-emerald-50'
                }`}
              >
                {item.special && <Heart className="h-3.5 w-3.5 fill-current" />}
                <span>{item.name}</span>
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-2">
            <a
              href="/login"
              className="flex items-center space-x-1.5 px-4 py-2 text-gray-600 hover:text-emerald-600 rounded-lg font-medium transition-all duration-200 text-sm"
            >
              <LogIn className="h-4 w-4" />
              <span>Ingresar</span>
            </a>
            <button
              onClick={onOpenDeveloperFlow}
              className="flex items-center space-x-1.5 px-4 py-2 border border-emerald-500 text-emerald-600 hover:bg-emerald-50 rounded-lg font-medium transition-all duration-200 text-sm"
            >
              <User className="h-4 w-4" />
              <span>Desarrollador</span>
            </button>
            <button
              onClick={onOpenProjectFlow}
              className="flex items-center space-x-1.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white px-5 py-2 rounded-lg font-semibold shadow-md shadow-emerald-500/30 transition-all duration-200 text-sm"
            >
              <Rocket className="h-4 w-4" />
              <span>Iniciar Proyecto</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-gray-700 hover:text-emerald-500 hover:bg-gray-50 rounded-lg transition-all duration-200"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="px-4 pt-3 pb-4 space-y-2">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`block px-4 py-2.5 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 ${
                  item.special
                    ? 'text-pink-600 hover:text-pink-700 hover:bg-pink-50'
                    : 'text-gray-700 hover:text-emerald-600 hover:bg-emerald-50'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.special && <Heart className="h-4 w-4 fill-current" />}
                <span>{item.name}</span>
              </a>
            ))}
            <div className="pt-3 border-t border-gray-100 space-y-2">
              <a
                href="/login"
                className="flex items-center space-x-2 w-full px-4 py-2.5 text-gray-700 hover:text-emerald-600 hover:bg-gray-50 rounded-lg font-medium transition-all duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                <LogIn className="h-4 w-4" />
                <span>Ingresar</span>
              </a>
              <button
                onClick={() => {
                  onOpenDeveloperFlow?.();
                  setIsMenuOpen(false);
                }}
                className="flex items-center space-x-2 w-full px-4 py-2.5 border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-50 rounded-lg font-medium transition-all duration-200"
              >
                <User className="h-4 w-4" />
                <span>Unirse como Desarrollador</span>
              </button>
              <button
                onClick={() => {
                  onOpenProjectFlow?.();
                  setIsMenuOpen(false);
                }}
                className="flex items-center justify-center space-x-2 w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white px-4 py-2.5 rounded-lg font-semibold shadow-lg shadow-emerald-500/30 transition-all duration-200"
              >
                <Rocket className="h-4 w-4" />
                <span>Iniciar Proyecto</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </header>
  );
};

export default Header;