import { FileText, Clock, Shield, CheckCircle, Users, Fingerprint, Phone, ArrowLeft, Download } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import PageTransition from "@/components/PageTransition";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const DemandeCni = () => {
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
                Demande de{" "}
                <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                  Carte Nationale d'Identité
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xl lg:text-2xl text-mayelia-grey-light leading-relaxed mb-8"
              >
                Guide complet pour faire votre demande de Carte Nationale d'Identité en Côte d'Ivoire
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Button className="bg-gradient-to-r from-accent to-primary text-white px-8 py-6 text-lg font-semibold hover:shadow-xl">
                  Démarrer ma demande
                </Button>
                <Button variant="outline" className="px-8 py-6 text-lg font-semibold border-2">
                  Voir les tarifs
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Guide PDF */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center mb-12"
              >
                <h2 className="text-4xl font-bold text-mayelia-grey-dark mb-4">
                  Guide des étapes de la demande de CNI
                </h2>
                <p className="text-lg text-mayelia-grey-light">
                  Document complet avec toutes les étapes à suivre
                </p>
              </motion.div>

              <Card className="p-8 shadow-2xl hover:shadow-3xl transition-all">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                  <div className="bg-gradient-to-br from-accent to-primary rounded-2xl p-6">
                    <FileText className="h-16 w-16 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-mayelia-grey-dark mb-3">
                      Étapes de la demande de CNI
                    </h3>
                    <p className="text-mayelia-grey-light mb-4 leading-relaxed">
                      Ce guide complet vous explique toutes les étapes pour obtenir votre Carte Nationale d'Identité, 
                      du dépôt de la demande au retrait de votre document.
                    </p>
                    <div className="flex flex-wrap gap-4 mb-4">
                      <div className="flex items-center space-x-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span className="text-mayelia-grey-light">Étapes détaillées</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span className="text-mayelia-grey-light">Documents requis</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span className="text-mayelia-grey-light">Informations pratiques</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <Button 
                      asChild
                      size="lg"
                      className="bg-gradient-to-r from-accent to-primary text-white hover:shadow-xl px-8 py-6"
                    >
                      <a href="/documents/etapes-demande-cni.pdf" download>
                        <Download className="h-5 w-5 mr-2" />
                        Télécharger le guide
                      </a>
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Documents Requis */}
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
                  Documents requis pour la CNI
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
                            <li>• Pour les professions réglementées: justificatif de profession (pas de date limite exigée)</li>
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
                        <div className="border-l-4 border-primary pl-4">
                          <h4 className="font-bold text-mayelia-grey-dark mb-3">b) Cas d'une personne née hors Côte d'Ivoire</h4>
                          <ul className="space-y-2 text-mayelia-grey-light">
                            <li>• Copie intégrale/Extrait d'acte de naissance délivré par l'ambassade de Côte d'Ivoire dans le pays de naissance</li>
                            <li>• Ou copie intégrale/Extrait d'acte de naissance délivré par le Ministère en charge des Affaires Étrangères en Côte d'Ivoire</li>
                            <li>• Certificat de nationalité</li>
                            <li>• Reçu d'enrôlement</li>
                            <li>• Pour les professions réglementées: justificatif de profession</li>
                          </ul>
                          <div className="mt-4 p-3 bg-primary/10 rounded-lg">
                            <p className="text-sm font-semibold text-primary mb-2">Pour femme mariée :</p>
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
                            <li>• Pour les professions réglementées: justificatif de profession</li>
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
                        <div className="border-l-4 border-primary pl-4">
                          <h4 className="font-bold text-mayelia-grey-dark mb-3">d) Cas d'une personne ayant acquis la nationalité par mariage</h4>
                          <ul className="space-y-2 text-mayelia-grey-light">
                            <li>• Copie intégrale/Extrait d'acte de naissance délivré en Côte d'Ivoire si elle y est née</li>
                            <li>• Ou copie intégrale/Extrait d'acte de naissance de son pays de naissance en français ou accompagné de sa traduction certifiée</li>
                            <li>• Copie de la CNI RNPP du conjoint(e) ivoirien(ne)</li>
                            <li>• Certificat de nationalité</li>
                            <li>• Reçu d'enrôlement</li>
                            <li>• Pour les professions réglementées: justificatif de profession</li>
                          </ul>
                          <div className="mt-4 p-3 bg-primary/10 rounded-lg">
                            <p className="text-sm font-semibold text-primary mb-2">Pour femme mariée :</p>
                            <ul className="space-y-1 text-sm">
                              <li>• Copie intégrale/Extrait d'acte de mariage enregistré l'état civil Ivoirien</li>
                              <li>• Lettre de non-opposition authentifiée à la DACP</li>
                              <li>• Ou lettre de non-déclination authentifiée à la DACP</li>
                              <li>• Ou acquisition de la nationalité ivoirienne par mariage authentifiée à la DACP</li>
                              <li>• Pour les professions réglementées: justificatif de profession (pas de date limite exigée)</li>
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
                        <li>• La Carte Nationale d'Identité (CNI) à renouveler ou la photocopie</li>
                        <li>• Ou une fiche d'identité délivrée par l'ONECI</li>
                        <li>• Ou tout autre document comportant le numéro de la CNI à renouveler</li>
                        <li>• Un justificatif de la profession (profession spécifique)</li>
                        <li>• Un certificat de nationalité datant de moins de (02) ans. De préférence le certificat obtenu en ligne sur e-justice.ci</li>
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
                      <div className="space-y-4 pt-4">
                        <ul className="space-y-2 text-mayelia-grey-light">
                          <li>• Une attestation de déclaration de perte de sa carte délivrée par les autorités compétentes</li>
                          <li>• Une copie recto-verso de la CNI biométrique égarée ou une fiche d'identité délivrée par l'ONECI</li>
                          <li>• Ou tout autre document portant le Numéro NNI</li>
                          <li>• Une copie intégrale de l'acte de naissance ou un extrait d'acte de naissance</li>
                          <li>• Reçu d'enrôlement</li>
                        </ul>
                        <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg mt-4">
                          <p className="text-sm font-semibold text-yellow-800 mb-1">Nota Bene</p>
                          <p className="text-sm text-yellow-700">
                            Le reçu de paiement du timbre RNPP est exigé pour la délivrance de la CNI.
                          </p>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="retrait">
                    <AccordionTrigger className="text-lg font-bold text-mayelia-grey-dark hover:text-primary">
                      Retrait
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="space-y-2 text-mayelia-grey-light pt-4">
                        <li>• Le récépissé d'enrôlement ou une copie lisible de l'acte de naissance</li>
                        <li>• Ou une attestation d'identité ou un document portant une photo</li>
                        <li>• Ou tout autre document portant l'identité du client</li>
                        <li>• Le message de retrait (contenant le N° ID/BL) reçu sur le téléphone ou pris sur le site de l'ONECI</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </Card>
            </div>
          </div>
        </section>

        {/* Informations pratiques */}
        <section className="py-24 bg-gradient-to-br from-accent/5 to-primary/5">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-mayelia-grey-dark mb-6">
                Informations pratiques
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {[
                { icon: Clock, title: "Délai de traitement", desc: "15 à 30 jours après dépôt" },
                { icon: Shield, title: "Sécurité garantie", desc: "Document biométrique sécurisé" },
                { icon: Users, title: "Service d'accompagnement", desc: "Assistance complète disponible" }
              ].map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Card className="p-6 text-center hover:shadow-xl transition-all h-full">
                      <div className="bg-gradient-to-br from-accent to-primary rounded-2xl p-4 w-fit mx-auto mb-4">
                        <IconComponent className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="font-bold text-mayelia-grey-dark mb-2">{item.title}</h3>
                      <p className="text-mayelia-grey-light text-sm">{item.desc}</p>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-gradient-to-br from-mayelia-grey-dark to-accent">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center text-white">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-4xl font-bold mb-6"
              >
                Besoin d'aide pour votre demande de CNI ?
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-xl mb-8 text-white/90"
              >
                Notre équipe est là pour vous accompagner dans toutes vos démarches
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <Button className="bg-white text-accent hover:bg-gray-100 px-10 py-6 text-lg font-semibold">
                  Démarrer ma demande
                </Button>
                <Button variant="outline" className="border-2 border-white text-white hover:bg-white/10 px-10 py-6 text-lg font-semibold">
                  <Phone className="h-5 w-5 mr-2" />
                  Nous contacter
                </Button>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default DemandeCni;

