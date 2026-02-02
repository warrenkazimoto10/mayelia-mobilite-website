import { Building, Clock, Shield, CheckCircle, Users, MapPin, Phone, ArrowLeft } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import PageTransition from "@/components/PageTransition";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const AmenagementEspaces = () => {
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
                  d'Espaces
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xl lg:text-2xl text-mayelia-grey-light leading-relaxed mb-8"
              >
                Conception et modernisation d'espaces publics et commerciaux pour améliorer le cadre de vie urbain
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Button className="bg-gradient-to-r from-mayelia-turquoise to-primary text-white px-8 py-6 text-lg font-semibold hover:shadow-xl">
                  Demander un devis
                </Button>
                <Button variant="outline" className="px-8 py-6 text-lg font-semibold border-2">
                  Voir nos réalisations
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-gradient-to-br from-mayelia-grey-dark to-primary">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center text-white">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-4xl font-bold mb-6"
              >
                Projet d'aménagement en tête ?
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-xl mb-8 text-white/90"
              >
                Contactez-nous pour discuter de votre projet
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

export default AmenagementEspaces;




