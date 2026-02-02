import { FileText, Clock, Shield, CheckCircle, Users, Fingerprint, Phone, ArrowLeft, Download } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import PageTransition from "@/components/PageTransition";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const CarteCedeao = () => {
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
                Carte de Résident{" "}
                <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                  CEDEAO
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xl lg:text-2xl text-mayelia-grey-light leading-relaxed mb-8"
              >
                Obtention de carte de résident CEDEAO pour les ressortissants de pays membres de la CEDEAO
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Button className="bg-gradient-to-r from-accent to-primary text-white px-8 py-6 text-lg font-semibold hover:shadow-xl">
                  Faire une demande
                </Button>
                <Button variant="outline" className="px-8 py-6 text-lg font-semibold border-2">
                  Voir les tarifs
                </Button>
              </motion.div>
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
                  Documents requis pour la Carte de Résident CEDEAO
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
                      <div className="space-y-4 pt-4">
                        <div className="border-l-4 border-accent pl-4">
                          <h4 className="font-bold text-mayelia-grey-dark mb-3">Documents à fournir :</h4>
                          <ul className="space-y-2 text-mayelia-grey-light">
                            <li>• Carte nationale d'identité du pays d'origine (OU)</li>
                            <li>• Carte consulaire (OU)</li>
                            <li>• Extrait d'acte de naissance (OU)</li>
                            <li>• Passeport du pays d'origine (OU)</li>
                            <li>• Formulaire de déclaration d'appartenance à la CEDEAO (OU)</li>
                            <li>• Pour les professions réglementées: justificatif de profession (pas de date limite exigée)</li>
                            <li>• Reçu d'enrôlement</li>
                          </ul>
                        </div>

                        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg mt-4">
                          <p className="text-sm font-semibold text-blue-800 mb-2">Information importante :</p>
                          <p className="text-sm text-blue-700">
                            Un seul des documents listés ci-dessus (CNI, carte consulaire, acte de naissance, passeport ou formulaire de déclaration) est nécessaire pour démontrer votre appartenance à la CEDEAO.
                          </p>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="renouvellement">
                    <AccordionTrigger className="text-lg font-bold text-mayelia-grey-dark hover:text-primary">
                      Renouvellement (Document lisible)
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-4 pt-4">
                        <ul className="space-y-2 text-mayelia-grey-light">
                          <li>• La Carte de Résident (CR) à renouveler ou la photocopie de la CR à renouveler</li>
                          <li>• Ou une fiche d'identité délivrée par l'ONECI</li>
                          <li>• Pour les professions réglementées: justificatif de profession (pas de date limite exigée)</li>
                          <li>• Reçu d'enrôlement</li>
                        </ul>
                      </div>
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
                          <li>• Une copie recto-verso du CR biométrique égarée ou une fiche d'identité délivrée par l'ONECI</li>
                          <li>• Ou tout autre document portant le Numéro NNI</li>
                          <li>• Reçu d'enrôlement</li>
                        </ul>
                        <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg mt-4">
                          <p className="text-sm font-semibold text-yellow-800 mb-1">Nota Bene</p>
                          <p className="text-sm text-yellow-700">
                            Le reçu de paiement du timbre RNPP est exigé pour tous les types de demande.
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
                        <li>• Le récépissé d'enrôlement ou la copie lisible de l'acte de naissance</li>
                        <li>• Ou un document portant une photo ou tout autre document portant l'identité du client</li>
                        <li>• Ou le message de retrait (contenant le N° ID/BL) reçu sur le téléphone ou pris sur le site de l'ONECI</li>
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
                Avantages de la Carte CEDEAO
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {[
                { icon: Shield, title: "Réduction des formalités", desc: "Procédure simplifiée pour les ressortissants CEDEAO" },
                { icon: Clock, title: "Traitement accéléré", desc: "Délai de traitement plus court" },
                { icon: Users, title: "Conformité CEDEAO", desc: "Document conforme aux normes de la CEDEAO" }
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
                Besoin d'aide pour votre Carte CEDEAO ?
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
                  Faire une demande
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

export default CarteCedeao;



