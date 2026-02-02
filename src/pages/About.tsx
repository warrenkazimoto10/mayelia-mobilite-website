import { Shield, Users, Award, Globe, Calendar, CheckCircle, Car, FileText, Building, Target, Heart, Lightbulb, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import PageTransition from "@/components/PageTransition";
import aboutHero from "@/assets/about-hero.png";
import mobileUnit from "@/assets/mobile-inspection-unit.jpg";
import networkMap from "@/assets/network-map-modern.jpg";
import esmelleImg from "@/assets/equipe/esmelle.png";
import juleImg from "@/assets/equipe/jule.png";
import keitaImg from "@/assets/equipe/keita.png";


import esmelleImgs from "@/assets/equipe/esmelle.jpeg";
import juleImgs from "@/assets/equipe/jule.jpeg";
import keitaImgs from "@/assets/equipe/penda.jpeg";
const About = () => {
  return (
    <PageTransition>
      <div className="w-full">
        {/* Hero Section - Centered Design like Services */}
        <section className="relative bg-gradient-to-br from-primary/10 via-background to-accent/20 py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5"></div>
          <div className="absolute top-20 left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-32 h-32 bg-accent/10 rounded-full blur-3xl"></div>

          <div className="container mx-auto px-4 relative">
            <div className="max-w-5xl mx-auto text-center">


              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-5xl lg:text-7xl font-bold mb-8"
              >
                <span className="text-mayelia-grey-dark">Solutions Innovantes pour</span>{" "}
                <span className="text-gradient-accent">l'Afrique</span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="space-y-6 mb-12"
              >
                <p className="text-xl lg:text-2xl text-mayelia-grey-light leading-relaxed max-w-4xl mx-auto">
                  MAYELIA Mobilité est une filiale du Groupe Mayelia PARTICIPATIONS, spécialisée dans la conception et la mise en œuvre de solutions innovantes visant à améliorer la mobilité, l’organisation urbaine et la gestion des services à forte valeur ajoutée.
                </p>

                <div className="flex flex-wrap justify-center gap-4 mt-8">
                  <div className="flex items-center space-x-2 bg-white/50 px-4 py-2 rounded-full border border-primary/10">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                    <span className="text-mayelia-grey-dark font-medium">Pôle Mobilité</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-white/50 px-4 py-2 rounded-full border border-primary/10">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                    <span className="text-mayelia-grey-dark font-medium">Pôle Identification</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-white/50 px-4 py-2 rounded-full border border-primary/10">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                    <span className="text-mayelia-grey-dark font-medium">Pôle Aménagement</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col sm:flex-row justify-center gap-4"
              >
                <Link to="/services" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg flex items-center justify-center">
                  Découvrir nos services
                  <Zap className="ml-2 h-5 w-5" />
                </Link>
                <Link to="/contact" className="bg-white text-mayelia-grey-dark border-2 border-border/30 hover:border-primary/30 hover:bg-gray-50 px-8 py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center">
                  Nous contacter
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Notre Mission & Nos Valeurs */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="text-4xl lg:text-5xl font-bold text-mayelia-grey-dark mb-6"
                >
                  Notre Vision & Nos Valeurs
                </motion.h2>
              </div>

              <div className="grid lg:grid-cols-2 gap-12 items-start">
                {/* Notre Mission */}
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  <Card className="bg-white/80 backdrop-blur-sm border border-border/30 p-8 hover:shadow-2xl transition-all duration-500 h-full">
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="bg-gradient-to-br from-primary to-accent rounded-2xl p-3">
                        <Target className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-mayelia-grey-dark">Notre Vision</h3>
                    </div>
                    <p className="text-mayelia-grey-light leading-relaxed mb-4">
                      Devenir un acteur clé de la mobilité urbaine, de l'identification des documents securisées et de l'amenagement et gestion d'espaces publics en Afrique en offrant des solutions sécurisées et durables qui améliorent la qualité de vie des populations, tout en soutenant la modernisation des services publics et privés, des ambassades et des institutions.
                    </p>

                  </Card>
                </motion.div>

                {/* Nos Valeurs */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  <Card className="bg-white/80 backdrop-blur-sm border border-border/30 p-8 hover:shadow-2xl transition-all duration-500 h-full">
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="bg-gradient-to-br from-accent to-primary rounded-2xl p-3">
                        <Heart className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-mayelia-grey-dark">Nos Valeurs</h3>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                        <span className="text-mayelia-grey-light">Innovation et excellence technologique</span>
                      </div>
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                        <span className="text-mayelia-grey-light">Développement durable et responsabilité sociale</span>
                      </div>
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                        <span className="text-mayelia-grey-light">Transparence et confiance mutuelle</span>
                      </div>
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                        <span className="text-mayelia-grey-light">Excellence du service client</span>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Notre Équipe */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-16"
              >

                <h2 className="text-4xl lg:text-5xl font-bold text-mayelia-grey-dark mb-6">
                  Notre Équipe
                </h2>
                {/* <p className="text-xl text-mayelia-grey-light leading-relaxed max-w-3xl mx-auto">
                  Une équipe d'experts dédiée à votre réussite
                </p> */}
              </motion.div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
                {/* David Fofana */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="group"
                >
                  <Card className="bg-white border border-border/30 hover:shadow-2xl transition-all duration-500 overflow-hidden h-full relative">
                    <div className="aspect-[3/4] bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden relative">
                      <img src={esmelleImgs} alt="Membre de l'équipe" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      {/* Overlay qui apparaît au hover */}
                      <div className="absolute inset-0 bg-gradient-to-t from-mayelia-grey-dark via-mayelia-grey-dark/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end">
                        <div className="p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                          <h3 className="text-xl font-bold mb-2">DOMINIQUE ESMEL</h3>
                          <p className="text-sm text-white/90 mb-3 leading-relaxed">
                            Dotée d'une maîtrise des enjeux liés à la mobilité, l'externalisation des services visa, la gestion des documents sécurisés (Carte de résident, Cartes Nationale d'identité, certificat de résidence). Elle assure la direction opérationnelle globale de MAYELIA MOBILITÉ, en garantissant la performance, la qualité de service et la rentabilité des activités. Elle veille à la mise en œuvre des orientations stratégiques définies par la Direction Générale du Groupe et à la coordination efficace des services opérationnels, techniques et commerciaux.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="p-6 group-hover:hidden transition-opacity duration-300">
                      <h3 className="text-lg font-bold text-primary mb-2">DOMINIQUE ESMEL</h3>
                      <p className="text-sm text-mayelia-grey-light leading-relaxed">
                        CHEFFE DE DEPARTEMENT OPÉRATIONS


                      </p>
                    </div>
                  </Card>
                </motion.div>

                {/* Moustapha Traoré */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="group"
                >
                  <Card className="bg-white border border-border/30 hover:shadow-2xl transition-all duration-500 overflow-hidden h-full relative">
                    <div className="aspect-[3/4] bg-gradient-to-br from-accent/20 to-primary/20 overflow-hidden relative">
                      <img src={juleImgs} alt="Jule Blanchard Kamonou" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      {/* Overlay qui apparaît au hover */}
                      <div className="absolute inset-0 bg-gradient-to-t from-mayelia-grey-dark via-mayelia-grey-dark/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end">
                        <div className="p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                          <h3 className="text-xl font-bold mb-2">JULES KAMONOU</h3>
                          <p className="text-sm text-white/90 mb-3 leading-relaxed">
                            Fort de son expérience dans le transport urbain et gestion des documents sécurisés, il assure la planification, la coordination et le pilotage global des activités opérationnelles en veillant à l'efficacité, la qualité de service, la rentabilité et la satisfaction client. Il traduit les orientations stratégiques de la Direction Générale en plans d'actions opérationnels et supervise leur exécution.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="p-6 group-hover:hidden transition-opacity duration-300">
                      <h3 className="text-lg font-bold text-primary mb-2">JULES KAMONOU</h3>
                      <p className="text-sm text-mayelia-grey-light leading-relaxed">
                        RESPONSABLE DES OPÉRATIONS
                      </p>
                    </div>
                  </Card>
                </motion.div>

                {/* Dominique Gouvernayre */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="group"
                >
                  <Card className="bg-white border border-border/30 hover:shadow-2xl transition-all duration-500 overflow-hidden h-full relative">
                    <div className="aspect-[3/4] bg-gradient-to-br from-mayelia-turquoise/20 to-primary/20 overflow-hidden relative">
                      <img src={keitaImgs} alt="KEITA epse DOUMOUYA Peinda" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      {/* Overlay qui apparaît au hover */}
                      <div className="absolute inset-0 bg-gradient-to-t from-mayelia-grey-dark via-mayelia-grey-dark/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end">
                        <div className="p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                          <h3 className="text-xl font-bold mb-2">PEINDA DOUMOUYA </h3>
                          <p className="text-sm text-white/90 mb-3 leading-relaxed">
                            Dotée d'une bonne expérience en administration, elle est un véritable point focal entre la filiale et les directions supports. Elle assure la gestion administrative, humaine, financière et logistique afin de garantir le bon fonctionnement des services, la conformité des procédures internes et la fluidité des opérations administratives.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="p-6 group-hover:hidden transition-opacity duration-300">
                      <h3 className="text-lg font-bold text-primary mb-2">PEINDA DOUMOUYA</h3>
                      <p className="text-sm text-mayelia-grey-light leading-relaxed">
                        RESPONSABLE ADMINISTRATIVE
                      </p>
                    </div>
                  </Card>
                </motion.div>

                {/* Aya Moukala */}
                {/* Removed the Aya Moukala card per user request */}
              </div>
            </div>
          </div>
        </section>

        {/* Nos trois Pôles d'activitéssvité */}
        <section className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-24 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-40 h-40 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-3xl"></div>

          <div className="container mx-auto px-4 relative">
            <div className="text-center mb-16">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-4xl lg:text-5xl font-bold text-mayelia-grey-dark mb-6"
              >
                Nos trois Pôles d'activités
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-xl text-mayelia-grey-light max-w-4xl mx-auto"
              >
                Des solutions pour répondre aux défis de l'Afrique moderne
              </motion.p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Pôle Mobilité */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="group"
              >
                <Card className="bg-white/90 backdrop-blur-sm border border-border/30 hover:border-primary/20 hover:shadow-2xl transition-all duration-500 h-full overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="p-8 relative">
                    <div className="bg-gradient-to-br from-primary to-mayelia-turquoise-light rounded-2xl p-4 w-fit mb-6 group-hover:scale-110 transition-transform duration-300">
                      <Car className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-mayelia-grey-dark mb-4">Pôle Mobilité</h3>
                    <p className="text-mayelia-grey-light leading-relaxed mb-6">
                      Développement et exploitation de solutions de transport urbain et interurbain. Mise en place de plateformes de gestion de flux de mobilité. Accompagnement des collectivités dans la planification et l’optimisation de leurs systèmes de mobilité. Solutions digitales pour faciliter les déplacements (applications, billettique, suivi en temps réel).

                    </p>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                        <span className="text-sm text-mayelia-grey-light">Transport urbain </span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                        <span className="text-sm text-mayelia-grey-light">Logistique </span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                        <span className="text-sm text-mayelia-grey-light">Solutions digitales</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>

              {/* Pôle Identification */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="group"
              >
                <Card className="bg-white/90 backdrop-blur-sm border border-border/30 hover:border-accent/20 hover:shadow-2xl transition-all duration-500 h-full overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="p-8 relative">
                    <div className="bg-gradient-to-br from-accent to-mayelia-blue-light rounded-2xl p-4 w-fit mb-6 group-hover:scale-110 transition-transform duration-300">
                      <FileText className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-mayelia-grey-dark mb-4">Pôle Identification des documents sécurisés</h3>
                    <p className="text-mayelia-grey-light leading-relaxed mb-6">
                      Gestion administrative des documents d’identité et de titres sécurisés (cartes de résident, CNI, certificat de résidence, cartes consulaires).Solutions technologiques de biométrie et d’identification électronique. Externalisation des services administratifs pour les ambassades, institutions, etc…..

                    </p>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                        <span className="text-sm text-mayelia-grey-light">Documents d'identité sécurisés</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                        <span className="text-sm text-mayelia-grey-light">Externalisation  de Services Visas</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                        <span className="text-sm text-mayelia-grey-light">Biométrie et Sécurisation des données personnelles</span>
                      </div>

                    </div>
                  </div>
                </Card>
              </motion.div>

              {/* Pôle Aménagement */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="group"
              >
                <Card className="bg-white/90 backdrop-blur-sm border border-border/30 hover:border-mayelia-turquoise/20 hover:shadow-2xl transition-all duration-500 h-full overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-mayelia-turquoise/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="p-8 relative">
                    <div className="bg-gradient-to-br from-mayelia-turquoise to-mayelia-turquoise-light rounded-2xl p-4 w-fit mb-6 group-hover:scale-110 transition-transform duration-300">
                      <Building className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-mayelia-grey-dark mb-4">Pôle Aménagement et  Gestion d'espaces publics</h3>
                    <p className="text-mayelia-grey-light leading-relaxed mb-6">
                      Aménagement et modernisation d’espaces publics et commerciaux. Conception et gestion de marchés modernes (sécurité, hygiène, digitalisation des paiements).Développement de solutions de gestion intégrée des espaces marchands et de stationnement. Valorisation des infrastructures urbaines pour un meilleur cadre de vie.
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-mayelia-turquoise flex-shrink-0" />
                        <span className="text-sm text-mayelia-grey-light">Aménagement des espaces publics</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-mayelia-turquoise flex-shrink-0" />
                        <span className="text-sm text-mayelia-grey-light">Gestion d'espaces publics</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-mayelia-turquoise flex-shrink-0" />
                        <span className="text-sm text-mayelia-grey-light">Digitalisation</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>


      </div>
    </PageTransition>
  );
};

export default About;