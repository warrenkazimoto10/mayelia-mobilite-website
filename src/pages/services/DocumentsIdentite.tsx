import { FileText, Clock, Shield, CheckCircle, Users, Fingerprint, Phone, ArrowLeft, Download } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import PageTransition from "@/components/PageTransition";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const DocumentsIdentite = () => {
  const features = [
    "Carte Nationale d'Identité (CNI)",
    "Cartes de résident CEDEAO et hors CEDEAO",
    "Passeport biométrique",
    "Photo et empreintes biométriques",
    "Suivi du dossier en temps réel",
    "Livraison sécurisée des documents"
  ];

  const services = [
    { title: "Demande de CNI", time: "15-30 jours", price: "Selon frais officiels" },
    { title: "Carte de Résident", time: "30-60 jours", price: "Sur devis" },
    { title: "Passeport", time: "15-30 jours", price: "Selon frais officiels" },
    { title: "Duplicata", time: "10-20 jours", price: "Selon frais officiels" }
  ];

  return (
    <PageTransition>
      <div className="w-full">
        <section className="relative bg-gradient-to-br from-primary/10 via-background to-accent/20 py-20 overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-20 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl"></div>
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
                className="inline-flex items-center space-x-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium mb-6"
              >
                <FileText className="h-4 w-4" />
                <span>Pôle Identification</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-5xl lg:text-7xl font-bold mb-6"
              >
                Documents{" "}
                <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                  d'Identité
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xl lg:text-2xl text-mayelia-grey-light leading-relaxed mb-8"
              >
                Production et gestion de documents officiels sécurisés avec technologies biométriques
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Button className="bg-gradient-to-r from-accent to-primary text-white px-8 py-6 text-lg font-semibold hover:shadow-xl">
                  Demander un document
                </Button>
                <Button variant="outline" className="px-8 py-6 text-lg font-semibold border-2">
                  Voir les tarifs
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
                Nous proposons une gamme complète de services pour la production et la gestion de documents 
                d'identité officiels. Grâce à nos technologies biométriques avancées, nous garantissons la 
                sécurité et l'authenticité de vos documents tout en respectant les normes internationales.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="grid md:grid-cols-2 gap-6"
              >
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                    <span className="text-mayelia-grey-light">{feature}</span>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-gradient-to-br from-accent/5 to-primary/5">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-4xl font-bold text-mayelia-grey-dark mb-6"
              >
                Types de documents disponibles
              </motion.h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="p-6 hover:shadow-xl transition-all">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="font-bold text-mayelia-grey-dark text-lg">{service.title}</h3>
                      <Fingerprint className="h-6 w-6 text-accent" />
                    </div>
                    <div className="grid grid-cols-2 gap-3 mt-4">
                      <div>
                        <div className="text-xs text-mayelia-grey-light mb-1">Délai</div>
                        <div className="font-semibold text-sm">{service.time}</div>
                      </div>
                      <div>
                        <div className="text-xs text-mayelia-grey-light mb-1">Tarif</div>
                        <div className="font-semibold text-sm">{service.price}</div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Section Documents à Télécharger */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center mb-12"
              >
                <h2 className="text-4xl font-bold text-mayelia-grey-dark mb-4">
                  Documents à télécharger
                </h2>
                <p className="text-lg text-mayelia-grey-light">
                  Téléchargez les formulaires et guides nécessaires
                </p>
              </motion.div>

              <div className="grid md:grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <Card className="p-6 hover:shadow-xl transition-all border-l-4 border-l-accent">
                    <div className="flex items-start space-x-4">
                      <div className="bg-accent/10 rounded-xl p-3">
                        <FileText className="h-8 w-8 text-accent" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-mayelia-grey-dark text-lg mb-2">
                          Étapes de la demande de CNI
                        </h3>
                        <p className="text-mayelia-grey-light text-sm mb-4">
                          Guide complet avec toutes les étapes pour obtenir votre CNI
                        </p>
                        <Button 
                          asChild
                          className="bg-accent hover:bg-accent/90 text-white"
                        >
                          <a href="/documents/etapes-demande-cni.pdf" download>
                            <Download className="h-4 w-4 mr-2" />
                            Télécharger le guide
                          </a>
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <Card className="p-6 hover:shadow-xl transition-all border-l-4 border-l-primary">
                    <div className="flex items-start space-x-4">
                      <div className="bg-primary/10 rounded-xl p-3">
                        <FileText className="h-8 w-8 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-mayelia-grey-dark text-lg mb-2">
                          Formulaire de demande CNI
                        </h3>
                        <p className="text-mayelia-grey-light text-sm mb-4">
                          Formulaire officiel pour la demande de Carte Nationale d'Identité
                        </p>
                        <Button 
                          asChild
                          variant="outline"
                          className="border-2 border-primary text-primary hover:bg-primary/5"
                        >
                          <a href="/documents/formulaire-cni.pdf" download>
                            <Download className="h-4 w-4 mr-2" />
                            Télécharger le formulaire
                          </a>
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  <Card className="p-6 hover:shadow-xl transition-all border-l-4 border-l-primary">
                    <div className="flex items-start space-x-4">
                      <div className="bg-primary/10 rounded-xl p-3">
                        <FileText className="h-8 w-8 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-mayelia-grey-dark text-lg mb-2">
                          Guide des professions spécifiques
                        </h3>
                        <p className="text-mayelia-grey-light text-sm mb-4">
                          Liste des professions réglementées nécessitant des justificatifs spécifiques
                        </p>
                        <Button 
                          asChild
                          variant="outline"
                          className="border-2 border-primary text-primary hover:bg-primary/5"
                        >
                          <a href="/documents/professions-specifiques.pdf" download>
                            <Download className="h-4 w-4 mr-2" />
                            Télécharger la liste
                          </a>
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  <Card className="p-6 hover:shadow-xl transition-all border-l-4 border-l-mayelia-turquoise">
                    <div className="flex items-start space-x-4">
                      <div className="bg-mayelia-turquoise/10 rounded-xl p-3">
                        <FileText className="h-8 w-8 text-mayelia-turquoise" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-mayelia-grey-dark text-lg mb-2">
                          Fiche de demande de modification
                        </h3>
                        <p className="text-mayelia-grey-light text-sm mb-4">
                          Pour les modifications de données sur une CNI existante
                        </p>
                        <Button 
                          asChild
                          variant="outline"
                          className="border-2 border-mayelia-turquoise text-mayelia-turquoise hover:bg-mayelia-turquoise/5"
                        >
                          <a href="/documents/fiche-modification.pdf" download>
                            <Download className="h-4 w-4 mr-2" />
                            Télécharger la fiche
                          </a>
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Documents Requis pour CNI */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center mb-12"
              >
                <h2 className="text-4xl font-bold text-mayelia-grey-dark mb-4">
                  Documents requis pour la demande de CNI
                </h2>
                <p className="text-lg text-mayelia-grey-light">
                  Liste complète des documents à fournir selon votre situation
                </p>
              </motion.div>

              <Card className="p-8 shadow-xl">
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="premiere-demande">
                    <AccordionTrigger className="text-lg font-bold text-mayelia-grey-dark hover:text-primary">
                      Première demande (Document lisible)
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-6 pt-4">
                        {/* Cas a */}
                        <div className="border-l-4 border-accent pl-4">
                          <h4 className="font-bold text-mayelia-grey-dark mb-3">a) Cas d'une personne née en Côte d'Ivoire</h4>
                          <ul className="space-y-2 text-mayelia-grey-light">
                            <li>• Copie intégrale/Extrait d'acte de naissance ou Acte de notoriété portant la mention « en vue de l'établissement de la CNI» datant de moins de deux (02) ans</li>
                            <li>• Certificat de nationalité datant de moins de deux (02) ans</li>
                            <li>• Reçu d'enrôlement</li>
                          </ul>
                          <div className="mt-4 p-3 bg-accent/10 rounded-lg">
                            <p className="text-sm font-semibold text-accent mb-2">Pour femme mariée :</p>
                            <ul className="space-y-1 text-sm">
                              <li>• Copie intégrale/Extrait d'acte de naissance portant la mention du mariage</li>
                              <li>• Ou copie intégrale/Extrait d'acte de mariage</li>
                              <li>• Ou copie du livret de mariage</li>
                            </ul>
                          </div>
                        </div>

                        {/* Cas b */}
                        <div className="border-l-4 border-accent pl-4">
                          <h4 className="font-bold text-mayelia-grey-dark mb-3">b) Cas d'une personne née hors Côte d'Ivoire</h4>
                          <ul className="space-y-2 text-mayelia-grey-light">
                            <li>• Copie intégrale/Extrait d'acte de naissance délivré par l'ambassade de Côte d'Ivoire dans le pays de naissance</li>
                            <li>• Ou copie intégrale/Extrait d'acte de naissance délivré par le Ministère en charge des Affaires Étrangères en Côte d'Ivoire</li>
                            <li>• Certificat de nationalité</li>
                            <li>• Reçu d'enrôlement</li>
                          </ul>
                          <div className="mt-4 p-3 bg-accent/10 rounded-lg">
                            <p className="text-sm font-semibold text-accent mb-2">Pour femme mariée :</p>
                            <ul className="space-y-1 text-sm">
                              <li>• Copie intégrale/Extrait d'acte de naissance portant la mention du mariage</li>
                              <li>• Ou copie intégrale/Extrait d'acte de mariage</li>
                              <li>• Ou copie du livret de mariage</li>
                            </ul>
                          </div>
                        </div>

                        {/* Cas c */}
                        <div className="border-l-4 border-accent pl-4">
                          <h4 className="font-bold text-mayelia-grey-dark mb-3">c) Personne naturalisée ou ayant acquis la nationalité ivoirienne</h4>
                          <ul className="space-y-2 text-mayelia-grey-light">
                            <li>• Copie intégrale/Extrait d'acte de naissance délivré en Côte d'Ivoire si elle y est née</li>
                            <li>• Ou copie intégrale/Extrait d'acte de naissance de son pays de naissance en français ou accompagné de sa traduction certifiée</li>
                            <li>• Copie du décret de naturalisation</li>
                            <li>• Certificat de nationalité</li>
                            <li>• Reçu d'enrôlement</li>
                          </ul>
                          <div className="mt-4 p-3 bg-accent/10 rounded-lg">
                            <p className="text-sm font-semibold text-accent mb-2">Pour femme mariée :</p>
                            <ul className="space-y-1 text-sm">
                              <li>• Copie intégrale/Extrait d'acte de naissance portant la mention du mariage</li>
                              <li>• Ou copie intégrale/Extrait d'acte de mariage</li>
                              <li>• Ou copie du livret de mariage</li>
                            </ul>
                          </div>
                        </div>

                        {/* Cas d */}
                        <div className="border-l-4 border-accent pl-4">
                          <h4 className="font-bold text-mayelia-grey-dark mb-3">d) Cas d'une personne ayant acquis la nationalité par mariage</h4>
                          <ul className="space-y-2 text-mayelia-grey-light">
                            <li>• Copie intégrale/Extrait d'acte de naissance délivré en Côte d'Ivoire si elle y est née</li>
                            <li>• Ou copie intégrale/Extrait d'acte de naissance de son pays de naissance en français ou accompagné de sa traduction certifiée</li>
                            <li>• Copie de la CNI RNPP du conjoint(e) ivoirien(ne)</li>
                            <li>• Certificat de nationalité</li>
                            <li>• Reçu d'enrôlement</li>
                          </ul>
                          <div className="mt-4 p-3 bg-accent/10 rounded-lg">
                            <p className="text-sm font-semibold text-accent mb-2">Pour femme mariée :</p>
                            <ul className="space-y-1 text-sm">
                              <li>• Copie intégrale/Extrait d'acte de mariage enregistré l'état civil Ivoirien</li>
                              <li>• Lettre de non-opposition authentifiée à la DACP</li>
                              <li>• Ou lettre de non-déclination authentifiée à la DACP</li>
                              <li>• Ou acquisition de la nationalité ivoirienne par mariage authentifiée à la DACP</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="renouvellement">
                    <AccordionTrigger className="text-lg font-bold text-mayelia-grey-dark hover:text-primary">
                      Renouvellement (Document lisible)
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="space-y-2 text-mayelia-grey-light pt-4">
                        <li>• La Carte Nationale d'Identité (CNI) à renouveler ou la photocopie de la CNI à renouveler</li>
                        <li>• Ou une fiche d'identité délivrée par l'ONECI</li>
                        <li>• Ou tout autre document comportant le numéro de la CNI à renouveler</li>
                        <li>• Un justificatif de la profession (profession spécifique)</li>
                        <li>• Un certificat de nationalité datant de moins de (02) ans</li>
                        <li>• Une copie intégrale de l'acte de naissance ou un extrait d'acte de naissance document original datant de moins de (02) ans</li>
                        <li>• Reçu d'enrôlement</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="renouvellement-modification">
                    <AccordionTrigger className="text-lg font-bold text-mayelia-grey-dark hover:text-primary">
                      Renouvellement avec modification
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="space-y-2 text-mayelia-grey-light pt-4">
                        <li>• Remplir la fiche de demande de modification sur le site de l'ONECI</li>
                        <li>• Reçu d'enrôlement</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="duplicata">
                    <AccordionTrigger className="text-lg font-bold text-mayelia-grey-dark hover:text-primary">
                      Duplicata
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="space-y-2 text-mayelia-grey-light pt-4">
                        <li>• Une attestation de déclaration de perte de sa carte délivrée par les autorités compétentes</li>
                        <li>• Une copie recto-verso de la CNI biométrique égarée ou une fiche d'identité délivrée par l'ONECI ou tout autre document portant le Numéro NNI</li>
                        <li>• Une copie intégrale de l'acte de naissance ou un extrait d'acte de naissance</li>
                        <li>• Reçu d'enrôlement</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="retrait">
                    <AccordionTrigger className="text-lg font-bold text-mayelia-grey-dark hover:text-primary">
                      Retrait
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="space-y-2 text-mayelia-grey-light pt-4">
                        <li>• Le récépissé d'enrôlement ou une copie lisible de l'acte de naissance</li>
                        <li>• Ou une attestation d'identité ou un document portant une photo ou tout autre document portant l'identité du client</li>
                        <li>• Le message de retrait (contenant le N° ID/BL) reçu sur le téléphone ou pris sur le site de l'ONECI</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-24 bg-gradient-to-br from-mayelia-grey-dark to-accent">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center text-white">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-4xl font-bold mb-6"
              >
                Besoin d'un document d'identité ?
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-xl mb-8 text-white/90"
              >
                Lancez votre demande maintenant avec notre accompagnement complet
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <Button className="bg-white text-accent hover:bg-gray-100 px-10 py-6 text-lg font-semibold">
                  Faire une demande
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

export default DocumentsIdentite;

