import { Card } from "@/components/ui/card";
import {
  Building2,
  Shield,
  Users,
  Award,
  Star,
  Zap,
  Globe,
  Target
} from "lucide-react";
import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const InnovationSection = () => {
  const { ref: sectionRef, isInView } = useScrollAnimation(0.2);

  const achievements = [
    {
      icon: Globe,
      title: "Innovation Africaine",
      description: "Solutions adaptées aux défis du continent africain"
    },
    {
      icon: Zap,
      title: "Technologie Avancée",
      description: "Digitalisation et modernisation des services"
    },
    {
      icon: Target,
      title: "Excellence Opérationnelle",
      description: "Performance et qualité dans tous nos services"
    },
    {
      icon: Users,
      title: "Impact Social",
      description: "Amélioration de la qualité de vie des citoyens"
    }
  ];

  return (
    <section ref={sectionRef} className="py-12 sm:py-16 lg:py-24 bg-gradient-to-br from-accent/5 via-background to-primary/5 relative overflow-hidden">
      {/* Background Pattern */}
      {/* <div className="absolute inset-0 opacity-5">
        <div className="absolute top-32 right-32 w-80 h-80 bg-accent rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 left-32 w-64 h-64 bg-primary rounded-full blur-3xl"></div>
      </div> */}

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        {/* <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >


          <h2 className="text-5xl lg:text-6xl font-bold text-mayelia-grey-dark mb-6">
            Notre Vision pour{" "}
            <span className="text-gradient-accent">l'Afrique</span>
          </h2>

          <p className="text-xl text-mayelia-grey-light max-w-3xl mx-auto leading-relaxed">
            Devenir l'acteur stratégique de référence dans la facilitation des démarches de mobilité en Côte d'Ivoire et en Afrique de l'Ouest, en proposant une solution digitale intuitive, flexible et sécurisée pour particuliers, professionnels.
          </p>
        </motion.div> */}

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {achievements.map((achievement, index) => {
            const IconComponent = achievement.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="bg-white/80 backdrop-blur-sm border border-border/30 hover:shadow-2xl transition-all duration-500 p-4 sm:p-6 lg:p-8 text-center rounded-2xl h-full group hover:scale-105">
                  <div className="mb-6">
                    <div className="h-20 w-20 bg-gradient-to-br from-accent to-primary rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="h-10 w-10 text-white" />
                    </div>

                    <h3 className="text-xl font-bold text-mayelia-grey-dark mb-3 group-hover:text-primary transition-colors duration-300">
                      {achievement.title}
                    </h3>

                    <p className="text-base text-mayelia-grey-light leading-relaxed">
                      {achievement.description}
                    </p>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default InnovationSection;





