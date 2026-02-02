import { Shield, Car, FileCheck, Scale, Truck, Phone, CheckCircle, Clock, Calendar, ArrowRight, FileText, Building, Users, Package, Zap, Star, Globe } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import PageTransition from "@/components/PageTransition";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import inspectionHero from "@/assets/inspection-process.png";
import mobileUnit from "@/assets/mobile-inspection-unit.jpg";
import networkMap from "@/assets/network-map-modern.jpg";

const services = [
  // Pôle Mobilité
  // {
  //   icon: Car,
  //   title: "Transport Urbain",
  //   category: "Mobilité",
  //   color: "from-primary to-mayelia-turquoise-light",
  //   description: "Solutions de transport modernes pour vos déplacements quotidiens en ville et entre les villes.",
  //   features: [
  //     "Véhicules moderne",
  //     "Réservation en ligne simple",
  //     "Tarifs transparents et compétitifs",
  //     "Chauffeurs professionnels formés"
  //   ],
  //   price: "",
  //   duration: "Disponible 24/7",
  //   popular: true,
  //   slug: "transport-urbain"
  // },
  //{
    ////icon: Truck,
    //title: "Logistique ",
    //category: "Mobilité",
    //color: "from-primary to-mayelia-turquoise-light",
    //description: "Service de location de vehicule et de livraison rapide et sécurisé pour  professionnels dans toute la Côte d'Ivoire.",
    //features: [
      //"Livraison express le² jour même",
      //"Suivi en temps réel GPS",
      //"Assurance marchandises incluse",
      //"Service entreprises sur mesure"
    //],
    //price: "",
    //duration: "2h à 24h",
    //popular: false,
    //slug: "logistique-livraison"
  //},
  // {
  //   icon: Package,
  //   title: "Remorquage",
  //   category: "Mobilité",
  //   color: "from-primary to-mayelia-turquoise-light",
  //   description: "Service d'assistance remorquage disponible 24h/24, 7j/7 partout en Côte d'Ivoire.",
  //   features: [
  //     "Intervention rapide 24/7",
  //     "Équipe professionnelle",
  //     "Transport vers la station de controle technique la plus proche ",
  //     "Abonnement mensuel, trimestrielle ou annuel "

  //   ],
  //   price: "",
  //   duration: "30 min - 1h",
  //   popular: false,
  //   slug: "remorquage"
  // },

  // Pôle Identification
  {
    icon: FileText,
    title: "Demande de Carte CNI",
    category: "Identification",
    color: "from-accent to-mayelia-blue-light",
    description: "Gestion administrative des demandes de carte nationale d'identité.",
    features: [
      "Réception des demandes de carte CNI",
      "Controle des pièces justificatives",
      "Recueil des données biométriques",
      "Livraison sécurisée des cartes CNI",
      "Service VIP"
    ],
    price: "Selon frais officiels",
    popular: true,
    slug: "demande-cni"
  },
  // {
  //   icon: FileText,
  //   title: "Demande de visa",
  //   category: "Identification",
  //   color: "from-accent to-mayelia-blue-light",
  //   description: "Gestion administrative des demandes de visa",
  //   features: [
  //     "Réception des demandes visa",
  //     "Controle des pièces justificatives",
  //     "Recueil des données biométriques",
  //     "Livraison sécurisée des passeports "
  //   ],
  //   price: "Selon frais officiels",
  //   popular: false,
  //   slug: "service-visas"
  // },
  {
    icon: FileText,
    title: "Demande de Carte de résident ",
    category: "Identification",
    color: "from-accent to-mayelia-blue-light",
    description: "Gestion des demandes de carte de résident (CEDEAO, Hors CEDEAO, Religieux)",
    features: [
      "Réception des demandes de Carte de résident",
      "Controle des pièces justificatives",
      "Recueil des données biométriques",
      "Livraison sécurisée des Cartes de résident"
    ],
    price: "Sur devis",
    popular: false,
    slug: "carte-cedeao"
  },
  {
    icon: FileText,
    title: "Certificat de résidence",
    category: "Identification",
    color: "from-accent to-mayelia-blue-light",
    description: "Service de délivrance du certificat de résidence pour vos démarches administratives.",
    features: [
      "Réception des demandes",
      "Controle des justificatifs de domicile",
      "Vérification de l'identité",
      "Délivrance sécurisée"
    ],
    price: "Selon frais officiels",
    popular: false,
    slug: "certificat-residence"
  },
  // {
  //   icon: FileText,
  //   title: "Demande de Carte consulaire",
  //   category: "Identification",
  //   color: "from-accent to-mayelia-blue-light",
  //   description: "Gestion administrative des demandes de carte consulaire .",
  //   features: [
  //     "Réception des demandes de Carte consulaire",
  //     "Controle des pièces justificatives",
  //     "Recueil des données biométriques",
  //     "Livraison sécurisée des Cartes consulaire"
  //   ],
  //   price: "Selon frais officiels",
  //   popular: false,
  //   slug: "carte-consulaire"
  // },

  // Pôle Aménagement
  {
    icon: Building,
    title: "Aménagement et gestion d'espaces publics",
    category: "Aménagement",
    color: "from-mayelia-turquoise to-mayelia-turquoise-light",
    description: "Conception et modernisation d'espaces publics et commerciaux pour améliorer le cadre de vie urbain.",
    features: [
      "Design moderne et fonctionnel",
      "Sécurité renforcée",
      "Solutions d'hygiène intégrées",
      "Valorisation des infrastructures"
    ],
    price: "Sur devis",
    duration: "Variable selon projet",
    popular: true,
    slug: "amenagement-espaces"
  }
];

const Services = () => {
  const [selectedCategory, setSelectedCategory] = useState("Tous");

  const categories = ["Tous", "Mobilité", "Identification", "Aménagement"];

  const filteredServices = selectedCategory === "Tous"
    ? services
    : services.filter(service => service.category === selectedCategory);

  return (
    <PageTransition>
      <div className="w-full">
        {/* Hero Section avec Image */}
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
                <span className="text-mayelia-grey-dark">Nos</span>{" "}
                <span className="text-gradient-accent">Services</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xl lg:text-2xl text-mayelia-grey-light leading-relaxed max-w-4xl mx-auto mb-12"
              >
                Découvrez nos trois Pôles d'activités : Mobilité, Identification des document sécurisée
                et Aménagement d'espace public
              </motion.p>
            </div>
          </div>
        </section>

        {/* Filtres par Catégorie */}
        <section className="py-12 bg-gradient-to-br from-mayelia-grey/5 to-mayelia-grey-light/10">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="flex flex-wrap gap-4 justify-center">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-8 py-4 rounded-xl font-semibold transition-all duration-300 ${selectedCategory === category
                      ? 'bg-gradient-to-r from-primary to-accent text-white shadow-lg scale-105'
                      : 'bg-white text-mayelia-grey-dark border-2 border-border/30 hover:border-primary/30 hover:shadow-md'
                      }`}
                  >
                    {category === "Tous" && `${category} (${services.length})`}
                    {category !== "Tous" && `${category} (${services.filter(s => s.category === category).length})`}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Services Grid avec Animation */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8"
            >
              {filteredServices.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group"
                >
                  <Card className="bg-white/90 backdrop-blur-sm border border-border/30 hover:border-primary/20 hover:shadow-2xl transition-all duration-500 h-full overflow-hidden relative">


                    {/* Effet de fond au hover */}
                    <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        background: `linear-gradient(135deg, ${service.category === 'Mobilité' ? 'rgba(0, 168, 150, 0.05)' : service.category === 'Identification' ? 'rgba(0, 119, 192, 0.05)' : 'rgba(0, 168, 150, 0.05)'} 0%, transparent 100%)`
                      }}
                    ></div>

                    <div className="p-8 relative">
                      {/* Icône et Catégorie */}
                      <div className="flex items-start justify-between mb-6">
                        <div className={`bg-gradient-to-br ${service.color} rounded-2xl p-4 shadow-lg group-hover:scale-110 group-hover:shadow-xl transition-all duration-300`}>
                          <service.icon className="h-8 w-8 text-white" />
                        </div>
                        <div className="text-right">
                          <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-primary/10 to-accent/10 text-primary border border-primary/20">
                            {service.category}
                          </span>
                        </div>
                      </div>

                      {/* Titre et Description */}
                      <h3 className="text-2xl font-bold text-mayelia-grey-dark mb-3 group-hover:text-primary transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-mayelia-grey-light leading-relaxed mb-6">
                        {service.description}
                      </p>

                      {/* Prix et Durée */}
                      <div className="grid grid-cols-2 gap-3 mb-6">
                        <div className="bg-gradient-to-br from-primary/5 to-transparent rounded-xl p-3 border border-primary/10">
                          <div className="text-xs text-mayelia-grey-light mb-1">Tarif</div>
                          <div className="font-semibold text-primary text-sm">{service.price}</div>
                        </div>

                      </div>

                      {/* Features */}
                      <div className="space-y-3 mb-6">
                        {service.features.map((feature, featureIndex) => (
                          <motion.div
                            key={featureIndex}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3, delay: 0.5 + featureIndex * 0.1 }}
                            className="flex items-start space-x-3"
                          >
                            <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                            <span className="text-sm text-mayelia-grey-light">{feature}</span>
                          </motion.div>
                        ))}
                      </div>

                      {/* CTAs */}
                      <div className="flex flex-col gap-3 pt-4 border-t border-border/30">
                        {service.title === "Demande de Carte CNI" && (
                          <a href="https://pre-enrolement-cni.oneci.ci/formulaire?referent=mayelia" target="_blank" rel="noopener noreferrer" className="w-full">
                            <Button className="bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-red-600 hover:to-orange-600 transition-all duration-300 shadow-lg hover:shadow-xl w-full font-semibold py-3">
                              <Globe className="h-4 w-4 mr-2" />
                              Pré-enrôlement en ligne
                            </Button>
                          </a>
                        )}
                        {service.title === "Demande de Carte de résident " && (
                          <a href="https://pre-enregistrement-carte-resident.oneci.ci/mayelia/Mayelia2121" target="_blank" rel="noopener noreferrer" className="w-full">
                            <Button className="bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-red-600 hover:to-orange-600 transition-all duration-300 shadow-lg hover:shadow-xl w-full font-semibold py-3">
                              <Globe className="h-4 w-4 mr-2" />
                              Pré-enrôlement en ligne
                            </Button>
                          </a>
                        )}
                        {service.title !== "Demande de visa" && service.title !== "Remorquage" && service.title !== "Logistique " && (
                          service.category === 'Identification' ? (
                            <a href="https://rendez-vous.mayeliamobilite.com/booking/wizard" className="w-full">
                              <Button className="bg-gradient-to-r from-primary to-mayelia-turquoise-light text-white hover:from-mayelia-turquoise-dark hover:to-primary transition-all duration-300 shadow-lg hover:shadow-xl w-full font-semibold py-3">
                                <Calendar className="h-4 w-4 mr-2" />
                                Prendre rendez-vous
                              </Button>
                            </a>
                          ) : (
                            <Button className="bg-gradient-to-r from-primary to-mayelia-turquoise-light text-white hover:from-mayelia-turquoise-dark hover:to-primary transition-all duration-300 shadow-lg hover:shadow-xl w-full font-semibold py-3">
                              <Calendar className="h-4 w-4 mr-2" />
                              Réserver ce service
                            </Button>
                          )
                        )}
                        <Link to={`/services/${service.slug}`} className="w-full">
                          <Button variant="outline" className="w-full border-2 border-primary/20 hover:border-primary hover:bg-primary/5 transition-all duration-300">
                            <ArrowRight className="h-4 w-4 mr-2" />
                            En savoir plus
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>

            {/* Message si aucun service */}
            {filteredServices.length === 0 && (
              <div className="text-center py-20">
                <p className="text-xl text-mayelia-grey-light">Aucun service trouvé dans cette catégorie.</p>
              </div>
            )}
          </div>
        </section>

        {/* Section Processus avec Images */}
        {selectedCategory === "Identification" && (
          <section className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-24">
            <div className="container mx-auto px-4">
              <div className="text-center mb-16">
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="text-4xl lg:text-5xl font-bold text-mayelia-grey-dark mb-6"
                >
                  Comment ça marche ?
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-xl text-mayelia-grey-light max-w-3xl mx-auto"
                >
                  Un processus simple et efficace en 4 étapes
                </motion.p>
              </div>

              <div className="grid md:grid-cols-4 gap-8 max-w-7xl mx-auto">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="text-center group"
                >
                  <div className="relative mb-8">
                    <div className="h-24 w-24 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mx-auto text-white text-3xl font-bold shadow-xl group-hover:scale-110 transition-transform duration-300">
                      1
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-mayelia-grey-dark mb-4">Pré-enrôlement</h3>
                  <p className="text-mayelia-grey-light leading-relaxed text-sm">
                    Commencez votre démarche en effectuant votre pré-enrôlement en ligne pour gagner du temps.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-center group"
                >
                  <div className="relative mb-8">
                    <div className="h-24 w-24 bg-gradient-to-br from-accent to-mayelia-blue-light rounded-2xl flex items-center justify-center mx-auto text-white text-3xl font-bold shadow-xl group-hover:scale-110 transition-transform duration-300">
                      2
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-mayelia-grey-dark mb-4">Prise de rendez-vous</h3>
                  <p className="text-mayelia-grey-light leading-relaxed text-sm">
                    Choisissez le créneau qui vous convient pour finaliser votre dossier en agence.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="text-center group"
                >
                  <div className="relative mb-8">
                    <div className="h-24 w-24 bg-gradient-to-br from-mayelia-blue-light to-mayelia-turquoise rounded-2xl flex items-center justify-center mx-auto text-white text-3xl font-bold shadow-xl group-hover:scale-110 transition-transform duration-300">
                      3
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-mayelia-grey-dark mb-4">Application en ligne</h3>
                  <p className="text-mayelia-grey-light leading-relaxed text-sm">
                    Complétez votre demande et soumettez les documents nécessaires via notre plateforme sécurisée.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="text-center group"
                >
                  <div className="relative mb-8">
                    <div className="h-24 w-24 bg-gradient-to-br from-mayelia-turquoise to-primary rounded-2xl flex items-center justify-center mx-auto text-white text-3xl font-bold shadow-xl group-hover:scale-110 transition-transform duration-300">
                      4
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-mayelia-grey-dark mb-4">Suivi</h3>
                  <p className="text-mayelia-grey-light leading-relaxed text-sm">
                    Suivez l'avancement de votre dossier en temps réel jusqu'à la délivrance de votre document.
                  </p>
                </motion.div>
              </div>
            </div>
          </section>
        )}

        {/* Section avec Image - Pourquoi nous choisir */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
                  <img
                    src={inspectionHero}
                    alt="Services Mayelia Mobilité"
                    className="w-full h-[600px] object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

                </div>


              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="text-4xl lg:text-5xl font-bold text-mayelia-grey-dark mb-6">
                    Pourquoi Choisir <span className="text-gradient-accent">Mayelia Mobilité</span> ?
                  </h2>
                  <p className="text-xl text-mayelia-grey-light leading-relaxed">
                    Nous combinons expertise locale et technologies de pointe pour vous offrir
                    des services de qualité internationale adaptés au contexte africain.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4 p-6 bg-gradient-to-r from-primary/5 to-transparent rounded-xl border-l-4 border-primary hover:shadow-lg transition-all duration-300">
                    <div className="bg-primary rounded-xl p-3 flex-shrink-0">
                      <Shield className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-mayelia-grey-dark text-lg mb-2">Sécurité Garantie</h4>
                      <p className="text-mayelia-grey-light">Technologies biométriques de pointe et processus conformes aux normes internationales.</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4 p-6 bg-gradient-to-r from-accent/5 to-transparent rounded-xl border-l-4 border-accent hover:shadow-lg transition-all duration-300">
                    <div className="bg-accent rounded-xl p-3 flex-shrink-0">
                      <Clock className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-mayelia-grey-dark text-lg mb-2">Rapidité d'Exécution</h4>
                      <p className="text-mayelia-grey-light">Service express disponible avec intervention rapide partout en Côte d'Ivoire.</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4 p-6 bg-gradient-to-r from-mayelia-turquoise/5 to-transparent rounded-xl border-l-4 border-mayelia-turquoise hover:shadow-lg transition-all duration-300">
                    <div className="bg-mayelia-turquoise rounded-xl p-3 flex-shrink-0">
                      <Users className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-mayelia-grey-dark text-lg mb-2">Support Dédié </h4>
                      <p className="text-mayelia-grey-light">Une équipe à votre écoute  24/7.</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default Services;