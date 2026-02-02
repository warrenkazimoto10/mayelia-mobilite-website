import React, { useRef, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Handshake,
  Briefcase,
  Building2,
  Globe,
  Award,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useState } from "react";
import { Link } from "react-router-dom";
import logoMayeliaAcademy from "@/assets/paretenaire/LOGO-MAYELIA-ACADEMY.png";
import logoMayeliaAutomotive from "@/assets/paretenaire/LOGO-MAYELIA-AUTOMOTIVE.png";
import logoMayeliaParticipations from "@/assets/paretenaire/LOGO-MAYELIA-PARTICIPATIONS.png";
import logoSodexam from "@/assets/paretenaire/sodexam.png";
import logoSicta from "@/assets/paretenaire/sicta.png";
import logoCieria from "@/assets/paretenaire/cieria.png";

const PartnersSection = () => {
  const { ref, isInView } = useScrollAnimation(0.2);
  const [activeTab, setActiveTab] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScrollButtons = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScrollButtons();
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', checkScrollButtons);
      window.addEventListener('resize', checkScrollButtons);
      return () => {
        container.removeEventListener('scroll', checkScrollButtons);
        window.removeEventListener('resize', checkScrollButtons);
      };
    }
  }, [activeTab]);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      const cardWidth = 220; // Largeur approximative d'une carte avec gap
      scrollContainerRef.current.scrollBy({
        left: -cardWidth,
        behavior: 'smooth'
      });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      const cardWidth = 220; // Largeur approximative d'une carte avec gap
      scrollContainerRef.current.scrollBy({
        left: cardWidth,
        behavior: 'smooth'
      });
    }
  };

  const partners = [
    {
      category: "Entreprises Privées",
      icon: Briefcase,
      color: "from-mayelia-turquoise to-primary",
      partners: [
        { 
          name: "Mayelia Participations", 
          type: "Groupe", 
          country: "Côte d'Ivoire",
          logo: logoMayeliaParticipations,
          logoType: "image",
          description: "Groupe holding"
        },
        { 
          name: "Mayelia Automotive", 
          type: "Automobile", 
          country: "Côte d'Ivoire",
          logo: logoMayeliaAutomotive,
          logoType: "image",
          description: "Solutions automobiles"
        },
        { 
          name: "Mayelia Academy", 
          type: "Formation", 
          country: "Côte d'Ivoire",
          logo: logoMayeliaAcademy,
          logoType: "image",
          description: "Centre de formation"
        },
        { 
          name: "SICTA", 
          type: "Inspection", 
          country: "Côte d'Ivoire",
          logo: logoSicta,
          logoType: "image",
          description: "Services d'inspection"
        },
        { 
          name: "CIERIA", 
          type: "Énergie", 
          country: "Côte d'Ivoire",
          logo: logoCieria,
          logoType: "image",
          description: "Centre d'information énergétique"
        },
        { 
          name: "Sodexam", 
          type: "Services", 
          country: "Côte d'Ivoire",
          logo: logoSodexam,
          logoType: "image",
          description: "Services de gestion"
        }
      ]
    },
    {
      category: "Institutions publics",
      icon: Building2,
      color: "from-primary to-mayelia-turquoise-light",
      partners: []
    },
    {
      category: "Ambassades & Consulats",
      icon: Globe,
      color: "from-accent to-mayelia-blue-light",
      partners: []
    },
    {
      category: "Organisations Internationales",
      icon: Award,
      color: "from-mayelia-blue to-accent",
      partners: []
    }
  ];

  return (
    <section ref={ref} className="py-12 sm:py-16 lg:py-24 bg-gradient-to-br from-mayelia-grey/5 via-background to-primary/5 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-32 left-32 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 right-32 w-80 h-80 bg-accent rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-accent/10 to-primary/10 text-accent px-6 py-3 rounded-full text-sm font-medium border border-accent/20 mb-6">
            <Handshake className="h-4 w-4" />
            <span>Nos Partenaires</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-mayelia-grey-dark mb-6">
            Partenaires de{" "}
            <span className="text-gradient-accent">Confiance</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-mayelia-grey-light max-w-3xl mx-auto">
            Mayelia Mobilité travaille avec les plus grandes institutions, ambassades et entreprises 
            pour offrir des solutions d'excellence à nos clients.
          </p>
        </motion.div>

        {/* Tabs Navigation */}
        <motion.div 
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          {partners.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={`flex items-center space-x-3 px-6 py-4 rounded-2xl font-medium transition-all duration-300 ${
                  activeTab === index
                    ? `bg-gradient-to-r ${category.color} text-white shadow-xl scale-105`
                    : "bg-white/80 backdrop-blur-sm border border-border/30 text-mayelia-grey-dark hover:bg-white hover:shadow-lg hover:scale-102"
                }`}
              >
                <IconComponent className="h-5 w-5" />
                <span>{category.category}</span>
                <span className={`px-2 py-1 rounded-full text-xs ${
                  activeTab === index 
                    ? "bg-white/20 text-white" 
                    : "bg-primary/10 text-primary"
                }`}>
                  {category.partners.length}
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* Active Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <Card className="p-4 sm:p-6 lg:p-8 bg-white/90 backdrop-blur-sm border border-border/30 rounded-3xl">
            {/* Category Header */}
            <div className="flex items-center space-x-4 mb-8">
              <div className={`h-16 w-16 bg-gradient-to-br ${partners[activeTab].color} rounded-3xl flex items-center justify-center shadow-xl`}>
                {React.createElement(partners[activeTab].icon, { className: "h-8 w-8 text-white" })}
              </div>
              <div>
                <h3 className="text-3xl font-bold text-mayelia-grey-dark">{partners[activeTab].category}</h3>
                <p className="text-lg text-mayelia-grey-light">{partners[activeTab].partners.length} partenaires de confiance</p>
              </div>
            </div>

            {/* Partners Scrollable Row */}
            {partners[activeTab].partners.length > 0 ? (
              <div className="relative">
                {/* Bouton précédent */}
                {canScrollLeft && (
                  <button
                    onClick={scrollLeft}
                    className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white/90 backdrop-blur-sm border border-border/30 rounded-full p-3 shadow-lg hover:bg-white hover:shadow-xl transition-all duration-300 hover:scale-110 -translate-x-4"
                    aria-label="Scroll left"
                  >
                    <ChevronLeft className="h-6 w-6 text-mayelia-grey-dark" />
                  </button>
                )}

                {/* Conteneur scrollable */}
                <div
                  ref={scrollContainerRef}
                  className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory scrollbar-hide pb-4"
                  onScroll={checkScrollButtons}
                >
                  {partners[activeTab].partners.map((partner, partnerIndex) => (
                    <motion.div
                      key={partnerIndex}
                      className="group p-6 rounded-2xl bg-gradient-to-br from-background to-secondary/20 border border-border/20 hover:border-primary/30 hover:shadow-xl transition-all duration-500 hover:scale-[1.05] flex flex-col items-center justify-center text-center snap-start flex-shrink-0"
                      style={{ minWidth: '200px', maxWidth: '220px' }}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: partnerIndex * 0.05 }}
                    >
                      {partner.logoType === "image" ? (
                        <div className="h-24 flex items-center justify-center w-full">
                          <img 
                            src={partner.logo} 
                            alt={partner.name}
                            className="max-h-24 max-w-full object-contain"
                            loading="lazy"
                          />
                        </div>
                      ) : (
                        <div className="text-5xl">{partner.logo}</div>
                      )}
                    </motion.div>
                  ))}
                </div>

                {/* Bouton suivant */}
                {canScrollRight && (
                  <button
                    onClick={scrollRight}
                    className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white/90 backdrop-blur-sm border border-border/30 rounded-full p-3 shadow-lg hover:bg-white hover:shadow-xl transition-all duration-300 hover:scale-110 translate-x-4"
                    aria-label="Scroll right"
                  >
                    <ChevronRight className="h-6 w-6 text-mayelia-grey-dark" />
                  </button>
                )}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-mayelia-grey-light text-lg">
                  Aucun partenaire pour le moment dans cette catégorie.
                </p>
              </div>
            )}
          </Card>
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Card className="p-6 sm:p-8 lg:p-12 bg-gradient-to-r from-primary to-mayelia-turquoise-light text-white rounded-3xl">
            <div className="max-w-3xl mx-auto">
              <h3 className="text-3xl font-bold mb-4">
                Rejoignez notre écosystème de partenaires
              </h3>
              <p className="text-xl opacity-90 mb-8">
                Devenez partenaire de Mayelia Mobilité et bénéficiez de solutions innovantes 
                pour développer vos services et améliorer l'expérience de vos clients.
              </p>
              <div className="flex justify-center">
                <Button asChild className="bg-white text-primary hover:bg-white/90 font-semibold px-8 py-4 rounded-2xl transition-all duration-300 hover:scale-105 shadow-lg">
                  <Link to="/contact">
                    Devenir Partenaire
                  </Link>
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default PartnersSection;
