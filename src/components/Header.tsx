import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Phone, MapPin, Building2, Shield, Calendar } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navigationLinks = [
    { name: "Accueil", href: "/" },
    { name: "À propos", href: "/a-propos" },
    { name: "Nos services", href: "/services" },
    // { name: "Actualités", href: "/actualites" }, // Hidden for now
    { name: "Carrières", href: "/carrieres" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-sm">
      {/* Top contact bar */}
      <div className="hidden sm:block bg-gradient-to-r from-mayelia-grey to-mayelia-grey-dark text-white py-2 px-4">
        <div className="container mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center space-x-6">
            
            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4" />
              <span className="font-medium">Filiale de Mayelia Participations</span>
            </div>
            
          </div>
          <div className="hidden md:flex items-center space-x-4">
            
            <div className="hidden lg:block">
              <span className="text-white/80">Mobilité • Identification • Aménagement</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <div className="relative">
              <img 
                src="/LOGO-MOBILITE.png" 
                alt="Mayelia Mobilité - Solutions innovantes pour l'Afrique" 
                className="h-12 sm:h-16 w-auto transition-transform duration-300 group-hover:scale-105"
              />
              {/* Effet de brillance au survol */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6">
            {navigationLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="text-mayelia-grey hover:text-primary transition-all duration-200 font-medium relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-200 group-hover:w-full"></span>
              </Link>
            ))}
          </div>

          {/* CTA Button - Réservation */}
          <div className="hidden lg:flex items-center">
          {/* <Link to="/booking">
              <button className="flex items-center space-x-2 px-5 py-2 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105">
                <Calendar className="h-4 w-4" />
                <span>Réservation</span>
              </button>
            </Link>*/}
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 rounded-md hover:bg-secondary transition-colors"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6 text-mayelia-grey" />
            ) : (
              <Menu className="h-6 w-6 text-mayelia-grey" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-border">
            <div className="flex flex-col space-y-4 pt-4">
              {navigationLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-mayelia-grey hover:text-primary transition-colors duration-200 font-medium py-2 block"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="mt-4 pt-4 border-t border-border">
                {/* <Link to="/booking" onClick={() => setIsMenuOpen(false)}>
                  <button className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300">
                    <Calendar className="h-4 w-4" />
                    <span>Réservation</span>
                  </button>
                </Link>*/}
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;