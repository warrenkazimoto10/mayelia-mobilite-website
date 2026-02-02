import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Facebook, 
  Twitter, 
  Linkedin,
  Instagram,
  Shield,
  Building2,
  Download,
  Users,
  Award,
  Calendar,
  Target
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-mayelia-grey-dark via-mayelia-grey to-mayelia-grey-light text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-accent rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Main Footer Content */}
        <div className="py-10 sm:py-14 lg:py-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center space-x-4">
              <img 
                src="/LOGO-MOBILITE.png" 
                alt="Mayelia Mobilité Logo" 
                className="h-16 w-auto"
              />
            </div>
            
            <p className="text-gray-300 leading-relaxed text-lg text-justify">
              MAYELIA Mobilité est une filiale du Groupe Mayelia PARTICIPATIONS spécialisée du groupe Mayelia Participations, 
              qui offre des solutions innovantes pour la mobilité, l'identification documents securisés et l'aménagement 
              et gestion des espaces publics.
            </p>
            
            <div className="flex items-center space-x-2 text-sm text-gray-300">
              <Building2 className="h-4 w-4" />
              <span>Filiale Mayelia Participations</span>
            </div>
            
            <div className="flex space-x-4">
              <Button size="sm" className="bg-white/10 hover:bg-white/20 text-white p-2">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button size="sm" className="bg-white/10 hover:bg-white/20 text-white p-2">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button size="sm" className="bg-white/10 hover:bg-white/20 text-white p-2">
                <Linkedin className="h-4 w-4" />
              </Button>
              <Button size="sm" className="bg-white/10 hover:bg-white/20 text-white p-2">
                <Instagram className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-white">Nos Pôles d'activités</h3>
            <ul className="space-y-4">
              <li>
                <Link to="/services/transport-urbain" className="text-gray-300 hover:text-primary transition-colors flex items-center space-x-3">
                  <Target className="h-4 w-4 text-primary flex-shrink-0" />
                  <span>Pôle Mobilité</span>
                </Link>
              </li>
              <li>
                <Link to="/services/documents-identite" className="text-gray-300 hover:text-primary transition-colors flex items-center space-x-3">
                  <Target className="h-4 w-4 text-primary flex-shrink-0" />
                  <span>Pôle Identification des documents sécurisés</span>
                </Link>
              </li>
              <li>
                <Link to="/services/documents-identite" className="text-gray-300 hover:text-primary transition-colors flex items-center space-x-3">
                  <Target className="h-4 w-4 text-primary flex-shrink-0" />
                  <span>Pôle Aménagement et Gestion d'espaces publics</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-white">Contact</h3>
            <div className="space-y-6">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-gray-300">
                    Marcory Zone 4C, Rue Abli Mathieu 716<br />
                    26 BP 233 Abidjan 26 – Côte d’Ivoire
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <div>
                  <p className="text-gray-300">+225 07 89 24 60 85</p>
                  <p className="text-gray-300">Call center : +225 27 21 35 39 39 / 07 05 39 39 39</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <div>
                  <p className="text-gray-300">infos.mobilite@mayelia.com</p>
                  <p className="text-sm text-gray-400">Support général</p>
                </div>
              </div>
              
              
              
              <div className="flex items-start space-x-3">
                <Clock className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-gray-300">
                    Lun - Ven: 7h30 - 17h30<br />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-600 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © {currentYear} Mayelia Mobilité - Solutions innovantes pour l'Afrique. 
              Tous droits réservés.
            </div>
            
            <div className="flex space-x-6 text-sm">
              <Link to="/privacy" className="text-gray-400 hover:text-primary transition-colors">
                Politique de confidentialité
              </Link>
              <Link to="/terms" className="text-gray-400 hover:text-primary transition-colors">
                Conditions d'utilisation
              </Link>
              <Link to="/legal" className="text-gray-400 hover:text-primary transition-colors">
                Mentions légales
              </Link>
            </div>
          </div>
          
          <div className="mt-6 pt-6 border-t border-gray-700 text-center">
            <p className="text-gray-400 text-sm">
              Une société du groupe <span className="text-primary font-medium">Mayelia Participations</span> • 
              Innovation Africaine • Solutions pour l'Afrique moderne
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;