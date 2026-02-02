import { Building, Clock, Shield, CheckCircle, CreditCard, Users, Phone, ArrowLeft } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import PageTransition from "@/components/PageTransition";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const AmenagementMarches = () => {
  const features = [
    "Conception moderne et fonctionnelle",
    "Sécurité renforcée 24/7",
    "Solutions d'hygiène intégrées",
    "Paiement digital sécurisé",
    "Gestion intégrée des flux",
    "Valorisation des infrastructures"
  ];

  const advantages = [
    { icon: Building, title: "Modernisation", desc: "Infrastructures modernes" },
    { icon: CreditCard, title: "Digitalisation", desc: "Paiements digitaux" },
    { icon: Shield, title: "Sécurité", desc: "Protection renforcée" },
    { icon: Users, title: "Développement", desc: "Crée des opportunités" }
  ];

  return (
    <PageTransition>
      <div className="w-full">
        <section className="relative bg-gradient-to-br from-primary/10 via-background to-accent/20 py-20 overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-20 left-10 w-72 h-72 bg-mayelia-turquoise/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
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
                className="inline-flex items-center space-x-2 bg-mayelia-turquoise/10 text-mayelia-turquoise px-4 py-2 rounded-full text-sm font-medium mb-6"
              >
                <Building className="h-4 w-4" />
                <span>Pôle Aménagement</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-5xl lg:text-7xl font-bold mb-6"
              >
                Aménagement{" "}
                <span className="bg-gradient-to-r from-mayelia-turquoise to-primary bg-clip-text text-transparent">
                  de Marchés
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xl lg:text-2xl text-mayelia-grey-light leading-relaxed mb-8"
              >
                Modernisation et gestion d'espaces commerciaux et marchés avec solutions digitales
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Button className="bg-gradient-to-r from-mayelia-turquoise to-primary text-white px-8 py-6 text-lg font-semibold hover:shadow-xl">
                  Découvrir nos réalisations
                </Button>
                <Button variant="outline" className="px-8 py-6 text-lg font-semibold border-2">
                  Demander un devis
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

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
                Nous proposons des solutions complètes pour moderniser et gérer vos espaces marchands. 
                De la conception à l'exploitation, nous transformons vos marchés en espaces modernes, 
                sécurisés et connectés avec des solutions de paiement digitales innovantes.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="grid md:grid-cols-2 gap-6"
              >
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-mayelia-turquoise mt-1 flex-shrink-0" />
                    <span className="text-mayelia-grey-light">{feature}</span>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-gradient-to-br from-mayelia-turquoise/5 to-primary/5">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-4xl font-bold text-mayelia-grey-dark mb-6"
              >
                Nos avantages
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
                      <div className="bg-gradient-to-br from-mayelia-turquoise to-primary rounded-2xl p-4 w-fit mx-auto mb-4">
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

        <section className="py-24 bg-gradient-to-br from-mayelia-grey-dark to-mayelia-turquoise">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center text-white">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-4xl font-bold mb-6"
              >
                Intéressé par un projet d'aménagement ?
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-xl mb-8 text-white/90"
              >
                Contactez-nous pour discuter de votre projet et obtenir un devis personnalisé
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <Button className="bg-white text-mayelia-turquoise hover:bg-gray-100 px-10 py-6 text-lg font-semibold">
                  Demander un devis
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

export default AmenagementMarches;



