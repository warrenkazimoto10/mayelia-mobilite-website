import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Shield,
  Award,
  MapPin,
  CheckCircle,
  Car,
  FileText,
  Building
} from "lucide-react";
import mImage from "@/assets/mayelia_about_v2.png";
import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Link } from "react-router-dom";

const AboutMayeliaMobiliteSection = () => {
  const { ref: sectionRef, isInView } = useScrollAnimation(0.2);

  const poles = [
    {
      icon: Car,
      title: "Pôle Mobilité",
      description: "Solutions de transport innovantes et durables pour tous vos besoins de déplacement"
    },
    {
      icon: FileText,
      title: "Pôle Identification des Documents Sécurisés ",
      description: "Documents sécurisés et services administratifs pour particuliers"
    },
    {
      icon: Building,
      title: "Pôle Aménagement et  Gestion d’espaces publics",
      description: "Gestion et modernisation d'espaces publics "
    }
  ];

  const highlights = [
    "Filiale spécialisée du groupe Mayelia Participations",
    "Expertise reconnue en Afrique de l'Ouest",
    "Innovation technologique et digitalisation des services",
    "Accompagnement personnalisé pour tous vos besoins"
  ];

  return (
    <section ref={sectionRef} className="py-12 sm:py-16 lg:py-24 bg-gradient-to-br from-primary/3 via-background to-accent/5 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Content */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-6">


              <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-mayelia-grey-dark leading-tight">
                À Propos de Mayelia {" "}
                <span className="text-gradient-accent">Mobilité</span>
              </h2>

              <p className="text-base sm:text-lg lg:text-xl text-mayelia-grey-light leading-relaxed max-w-2xl">
                MAYELIA Mobilité est une filiale du Groupe Mayelia PARTICIPATIONS, spécialisée dans la conception et la mise en œuvre de solutions innovantes visant à améliorer la mobilité, l’organisation urbaine et la gestion des services à forte valeur ajoutée. Elle se positionne comme un acteur clé dans le développement de services intégrés, sécurisés et adaptés aux besoins des états, des institutions et des citoyens.
              </p>


            </div>

            {/* Pôles d'activités */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-mayelia-grey-dark">Nos trois Pôles d'activités</h3>
              <div className="grid gap-6">
                {poles.map((pole, index) => (
                  <motion.div
                    key={index}
                    className="group flex items-start space-x-6 p-6 rounded-2xl bg-white/70 backdrop-blur-sm border border-border/30 hover:bg-white hover:shadow-xl hover:border-primary/20 transition-all duration-500 hover:scale-[1.02]"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                  >
                    <div className="h-14 w-14 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <pole.icon className="h-7 w-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-bold text-mayelia-grey-dark mb-2 group-hover:text-primary transition-colors duration-300">{pole.title}</h4>
                      <p className="text-mayelia-grey-light leading-relaxed">{pole.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>


            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-6 pt-4">
              <Button asChild className="btn-hero text-lg px-8 py-4 shadow-xl hover:shadow-2xl">
                <Link to="/services">
                  <MapPin className="h-5 w-5 mr-2" />
                  Découvrir nos services
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            className="relative h-full"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative overflow-hidden rounded-3xl shadow-2xl group h-full">
              <img
                src={mImage}
                alt="Solutions Mayelia Mobilité - Innovation et modernité"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />


            </div>

            {/* Floating Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 1, duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
            >
              <Card className="absolute -bottom-8 -left-8 p-6 bg-white shadow-2xl border-l-4 border-l-primary hover:shadow-3xl transition-all duration-300 rounded-2xl">
                <div className="flex items-center space-x-4">
                  <div className="h-14 w-14 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center shadow-lg">
                    <Award className="h-7 w-7 text-white" />
                  </div>

                </div>
              </Card>
            </motion.div>


          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutMayeliaMobiliteSection;