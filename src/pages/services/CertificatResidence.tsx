import { FileText, Clock, Shield, CheckCircle, Phone, ArrowLeft } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import PageTransition from "@/components/PageTransition";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const CertificatResidence = () => {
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
                                Certificat de{" "}
                                <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                                    Résidence
                                </span>
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.4 }}
                                className="text-xl lg:text-2xl text-mayelia-grey-light leading-relaxed mb-8"
                            >
                                Service de délivrance du certificat de résidence pour vos démarches administratives et professionnelles.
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
                                    Voir les pièces à fournir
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
                                    Documents requis
                                </h2>
                                <p className="text-lg text-mayelia-grey-light">
                                    Liste des pièces à fournir pour l'obtention de votre certificat de résidence
                                </p>
                            </motion.div>

                            <Card className="p-8 shadow-xl">
                                <Accordion type="single" collapsible className="w-full">
                                    <AccordionItem value="pieces-obligatoires">
                                        <AccordionTrigger className="text-lg font-bold text-mayelia-grey-dark hover:text-primary">
                                            Pièces de base obligatoires
                                        </AccordionTrigger>
                                        <AccordionContent>
                                            <div className="space-y-4 pt-4 text-mayelia-grey-light">
                                                <ul className="space-y-3">
                                                    <li className="flex items-start">
                                                        <CheckCircle className="h-5 w-5 text-primary mr-3 mt-0.5" />
                                                        <span>Une pièce d'identité en cours de validité (CNI, Passeport, Carte de séjour)</span>
                                                    </li>
                                                    <li className="flex items-start">
                                                        <CheckCircle className="h-5 w-5 text-primary mr-3 mt-0.5" />
                                                        <span>Un justificatif de domicile (Facture CIE/SODECI à votre nom, contrat de bail)</span>
                                                    </li>
                                                    <li className="flex items-start">
                                                        <CheckCircle className="h-5 w-5 text-primary mr-3 mt-0.5" />
                                                        <span>Deux (02) photos d'identité de même tirage en couleur</span>
                                                    </li>
                                                    <li className="flex items-start">
                                                        <CheckCircle className="h-5 w-5 text-primary mr-3 mt-0.5" />
                                                        <span>Timbre fiscal (selon tarif en vigueur)</span>
                                                    </li>
                                                </ul>
                                            </div>
                                        </AccordionContent>
                                    </AccordionItem>

                                    <AccordionItem value="cas-particuliers">
                                        <AccordionTrigger className="text-lg font-bold text-mayelia-grey-dark hover:text-primary">
                                            Cas des personnes hébergées
                                        </AccordionTrigger>
                                        <AccordionContent>
                                            <div className="space-y-4 pt-4 text-mayelia-grey-light">
                                                <ul className="space-y-3">
                                                    <li className="flex items-start">
                                                        <CheckCircle className="h-5 w-5 text-primary mr-3 mt-0.5" />
                                                        <span>Attestation d'hébergement signée par l'hébergeant</span>
                                                    </li>
                                                    <li className="flex items-start">
                                                        <CheckCircle className="h-5 w-5 text-primary mr-3 mt-0.5" />
                                                        <span>Photocopie de la pièce d'identité de l'hébergeant</span>
                                                    </li>
                                                    <li className="flex items-start">
                                                        <CheckCircle className="h-5 w-5 text-primary mr-3 mt-0.5" />
                                                        <span>Justificatif de domicile de l'hébergeant</span>
                                                    </li>
                                                </ul>
                                            </div>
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
                                { icon: Clock, title: "Délai de traitement", desc: "Délivrance immédiate ou sous 24h" },
                                { icon: Shield, title: "Validité", desc: "Document valable six (06) mois" },
                                { icon: Phone, title: "Assistance", desc: "Support disponible pour vous guider" }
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
                                Besoin de votre Certificat de Résidence ?
                            </motion.h2>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className="text-xl mb-8 text-white/90"
                            >
                                Notre équipe vous accompagne dans l'obtention rapide de vos documents administratifs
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

export default CertificatResidence;
