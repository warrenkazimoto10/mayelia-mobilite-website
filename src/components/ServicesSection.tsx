import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Shield,
  ArrowRight,
  CheckCircle,
  Car,
  FileText,
  Building,
  Truck,
  Users,
  LayoutGrid
} from "lucide-react";
import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Link } from "react-router-dom";

const ServicesSection = () => {
  const { ref, isInView } = useScrollAnimation(0.1);
  const services = [
    {
      icon: FileText,
      title: "Documents sécurises",
      description: "Production et gestion des documents officiels sécurisés",
      features: ["Cartes de résident", "Carte National d'identité", "Certificat de résidence"],
      color: "from-primary to-accent",
      slug: "documents-identite"
    },
    {
      icon: Users,
      title: "Demande de Visas",
      description: "Externalisation des services visas ",
      features: ["Verification et réception des demandes de visas", "recueil des données biométriques", "Services VIP", "Livraison securisé des passeports "],
      color: "from-mayelia-blue to-mayelia-blue-light",
      slug: "services-visas"
    },
    {
      icon: LayoutGrid,
      title: "Aménagement et gestion d'espaces publics",
      description: "Conception et modernisation d'espaces publics et commerciaux pour améliorer le cadre de vie urbain.",
      features: ["Design moderne et fonctionnel", "Sécurité renforcée", "Solutions d'hygiène intégrées", "Valorisation des infrastructures"],
      color: "from-mayelia-turquoise to-primary",
      slug: "amenagement-gestion-espaces-publics"
    },
    //{
      //icon: Truck,
      //title: "Logistique ",
      //description: "Location de vehicule et Assistance  remorquage pour particuliers et professionnels",
      //features: ["Location de vehicules", "Livraison express", "Remorquage 24h/24"],
      //color: "from-accent to-mayelia-blue-light",
      //slug: "logistique"
    //},
    // {
    //   icon: Car,
    //   title: "Transport Urbain",
    //   description: "Solutions de transport moderne et écologique pour vos déplacements quotidiens",
    //   features: ["Transport partagé", "Suivi en temps réel", "Réservation digitale"],
    //   color: "from-primary to-mayelia-turquoise-light",
    //   slug: "transport-urbain"
    // },
    // {
    //   icon: Building,
    //   title: "Gestion d'espaces publics",
    //   description: "Modernisation et gestion d'espaces public",
    //   features: ["Conception moderne", "Sécurité renforcée", "Digitalisation"],
    //   color: "from-mayelia-turquoise to-primary",
    //   slug: "amenagement-marches"
    // },
  ];

  return (
    <section ref={ref} className="py-10 sm:py-14 lg:py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">


          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-mayelia-grey-dark">
            Nos services  pour{" "}
            <span className="text-gradient">l'Afrique </span>
          </h2>

          <p className="text-base sm:text-lg lg:text-xl text-mayelia-grey-light max-w-3xl mx-auto">
            Découvrez nos trois Pôles d'activitéss : Mobilité, Identification des documents sécurisés, Aménagement et gestion d'espaces publics</p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: "easeOut"
                }}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.3 }
                }}
              >
                <Card className="group bg-white/90 backdrop-blur-sm border border-border/30 hover:border-primary/20 hover:shadow-2xl transition-all duration-500 h-full overflow-hidden relative">
                  {/* Background Gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>

                  {/* Content */}
                  <div className="relative z-10 p-4 sm:p-6 lg:p-8 h-full flex flex-col">
                    {/* Icon & Badge */}
                    <div className="flex items-start justify-between mb-6">
                      <div className={`h-16 w-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:shadow-xl transition-all duration-300`}>
                        <IconComponent className="h-8 w-8 text-white" />
                      </div>
                      {service.slug === "documents-identite" && (
                        <div className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full border border-primary/20">
                          {service.features.length} services
                        </div>
                      )}
                    </div>

                    {/* Title & Description */}
                    <div className="mb-6 flex-1">
                      <h3 className="text-xl font-bold text-mayelia-grey-dark mb-3 group-hover:text-primary transition-colors duration-300 leading-tight">
                        {service.title}
                      </h3>

                      <p className="text-mayelia-grey-light leading-relaxed mb-6">
                        {service.description}
                      </p>
                    </div>

                    {/* Features */}
                    <div className="space-y-3 mb-6">
                      {service.features.map((feature, idx) => (
                        <motion.div
                          key={idx}
                          className="flex items-center space-x-3 group/feature"
                          initial={{ opacity: 0, x: -10 }}
                          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                          transition={{ duration: 0.4, delay: (index * 0.1) + (idx * 0.05) }}
                        >
                          <div className="h-6 w-6 bg-primary/10 rounded-full flex items-center justify-center group-hover/feature:bg-primary/20 transition-colors duration-300">
                            <CheckCircle className="h-3 w-3 text-primary" />
                          </div>
                          <span className="text-sm text-mayelia-grey group-hover/feature:text-mayelia-grey-dark transition-colors duration-300">{feature}</span>
                        </motion.div>
                      ))}
                    </div>

                    {/* CTA Button */}
                    <div className="pt-4 border-t border-border/50">
                      <Link to={`/services/${service.slug}`}>
                        <Button
                          className="w-full bg-gradient-to-r from-primary to-mayelia-turquoise-light text-white hover:from-mayelia-turquoise-dark hover:to-primary transition-all duration-300 shadow-lg hover:shadow-xl group-hover:scale-105 font-medium py-3"
                        >
                          <span>Découvrir</span>
                          <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                        </Button>
                      </Link>
                    </div>
                  </div>

                  {/* Hover Effect Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Voir tous les services Button */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Button asChild className="bg-gradient-to-r from-primary to-accent text-white hover:shadow-xl px-8 py-6 text-lg font-semibold">
            <Link to="/services">
              Voir tous les services
              <ArrowRight className="h-5 w-5 ml-2" />
            </Link>
          </Button>
        </motion.div>

      </div>
    </section>
  );
};

export default ServicesSection;