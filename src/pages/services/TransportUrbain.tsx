import { Car, Clock, Shield, CheckCircle, MapPin, Users, Phone, ArrowLeft } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import PageTransition from "@/components/PageTransition";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const TransportUrbain = () => {
  const features = [
    "Réservation en ligne simple et rapide",
    "Tarifs transparents et compétitifs",
    "Chauffeurs professionnels certifiés",
    "Suivi en temps réel de votre trajet",
    "Assurance complète incluse",
    "Service disponible 24/7"
  ];

  const advantages = [
    { icon: Shield, title: "Sécurité", desc: "Véhicules entretenus et contrôlés" },
    { icon: Clock, title: "Ponctualité", desc: "Respect des horaires garantis" },
    { icon: Users, title: "Expertise", desc: "Chauffeurs formés et expérimentés" },
    { icon: MapPin, title: "Couverture", desc: "Disponible dans toute la Côte d'Ivoire" }
  ];

  return (
    <PageTransition>
      <div className="w-full">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-primary/10 via-background to-accent/20 py-20 overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
          </div>

          <div className="container mx-auto px-4 relative">
            <div className="max-w-4xl">
              <Link to="/services">
                <Button variant="ghost" className="mb-6 hover:text-primary">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Retour aux services
                </Button>
              </Link>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6"
              >
                <Car className="h-4 w-4" />
                <span>Pôle Mobilité</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-5xl lg:text-7xl font-bold mb-6"
              >
                Transport Urbain{" "}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  & Interurbain
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xl lg:text-2xl text-mayelia-grey-light leading-relaxed mb-8"
              >
                Solutions de transport modernes et écologiques pour vos déplacements quotidiens en ville et entre les villes
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Button className="bg-gradient-to-r from-primary to-accent text-white px-8 py-6 text-lg font-semibold hover:shadow-xl">
                  Réserver maintenant
                </Button>
                <Button variant="outline" className="px-8 py-6 text-lg font-semibold border-2">
                  Nous contacter
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Description */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-4xl font-bold text-mayelia-grey-dark mb-6"
              >
                À propos de ce service
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg text-mayelia-grey-light leading-relaxed mb-8"
              >
                Notre service de transport urbain et interurbain vous offre des solutions de mobilité moderne, 
                écologique et fiable. Que vous souhaitiez vous déplacer en ville ou entre différentes villes, 
                nous mettons à votre disposition une flotte moderne de véhicules électriques et hybrides 
                conduits par des chauffeurs professionnels certifiés.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="grid md:grid-cols-2 gap-6"
              >
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <span className="text-mayelia-grey-light">{feature}</span>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Avantages */}
        <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-4xl font-bold text-mayelia-grey-dark mb-6"
              >
                Pourquoi choisir notre service ?
              </motion.h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {advantages.map((advantage, index) => {
                const IconComponent = advantage.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Card className="p-6 text-center hover:shadow-xl transition-all h-full">
                      <div className="bg-gradient-to-br from-primary to-accent rounded-2xl p-4 w-fit mx-auto mb-4">
                        <IconComponent className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="font-bold text-mayelia-grey-dark mb-2">{advantage.title}</h3>
                      <p className="text-mayelia-grey-light text-sm">{advantage.desc}</p>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-gradient-to-br from-mayelia-grey-dark to-primary">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center text-white">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-4xl font-bold mb-6"
              >
                Prêt à réserver votre transport ?
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-xl mb-8 text-white/90"
              >
                Réservez votre véhicule en quelques clics et profitez d'un service de qualité
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <Button className="bg-white text-primary hover:bg-gray-100 px-10 py-6 text-lg font-semibold">
                  Réserver maintenant
                </Button>
                <Button variant="outline" className="border-2 border-white text-white hover:bg-white/10 px-10 py-6 text-lg font-semibold">
                  <Phone className="h-5 w-5 mr-2" />
                  Nous appeler
                </Button>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default TransportUrbain;




