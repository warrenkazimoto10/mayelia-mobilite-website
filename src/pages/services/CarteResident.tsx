import { FileText, Clock, Shield, CheckCircle, Users, Fingerprint, Phone, ArrowLeft, Download, CreditCard } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PageTransition from "@/components/PageTransition";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const CarteResident = () => {
    return (
        <PageTransition>
            <div className="w-full">
                {/* Hero Section */}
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
                                Carte de Résident
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.4 }}
                                className="text-xl lg:text-2xl text-mayelia-grey-light leading-relaxed mb-8"
                            >
                                Service complet de gestion des demandes de carte de résident pour les ressortissants CEDEAO et Hors CEDEAO.
                            </motion.p>
                        </div>
                    </div>
                </section>

                <section className="py-12 bg-white">
                    <div className="container mx-auto px-4">
                        <Tabs defaultValue="cedeao" className="w-full">
                            <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-2 mb-12 h-auto p-2 bg-gray-100 rounded-full">
                                <TabsTrigger
                                    value="cedeao"
                                    className="rounded-full py-3 text-lg font-medium data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-md transition-all"
                                >
                                    Carte CEDEAO
                                </TabsTrigger>
                                <TabsTrigger
                                    value="hors-cedeao"
                                    className="rounded-full py-3 text-lg font-medium data-[state=active]:bg-white data-[state=active]:text-accent data-[state=active]:shadow-md transition-all"
                                >
                                    Carte Hors CEDEAO
                                </TabsTrigger>
                            </TabsList>

                            {/* Contenu CEDEAO */}
                            <TabsContent value="cedeao" className="space-y-12 animate-in fade-in-50 slide-in-from-bottom-4 duration-500">
                                {/* Intro CEDEAO */}
                                <div className="text-center max-w-3xl mx-auto mb-12">
                                    <h2 className="text-3xl font-bold text-mayelia-grey-dark mb-4">Pour les ressortissants CEDEAO</h2>
                                    <p className="text-lg text-mayelia-grey-light">
                                        Obtention de carte de résident CEDEAO pour les ressortissants de pays membres de la CEDEAO.
                                    </p>
                                </div>

                                {/* Documents Requis CEDEAO */}
                                <div className="max-w-5xl mx-auto">
                                    <h3 className="text-2xl font-bold text-mayelia-grey-dark mb-6 text-center">Documents requis</h3>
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

                                {/* Avantages CEDEAO */}
                                <div className="max-w-5xl mx-auto">
                                    <h3 className="text-2xl font-bold text-mayelia-grey-dark mb-6 text-center">Avantages</h3>
                                    <div className="grid md:grid-cols-3 gap-6">
                                        {[
                                            { icon: Shield, title: "Réduction des formalités", desc: "Procédure simplifiée pour les ressortissants CEDEAO" },
                                            { icon: Clock, title: "Traitement accéléré", desc: "Délai de traitement plus court" },
                                            { icon: Users, title: "Conformité CEDEAO", desc: "Document conforme aux normes de la CEDEAO" }
                                        ].map((item, index) => {
                                            const IconComponent = item.icon;
                                            return (
                                                <Card key={index} className="p-6 text-center hover:shadow-xl transition-all h-full">
                                                    <div className="bg-gradient-to-br from-accent to-primary rounded-2xl p-4 w-fit mx-auto mb-4">
                                                        <IconComponent className="h-8 w-8 text-white" />
                                                    </div>
                                                    <h3 className="font-bold text-mayelia-grey-dark mb-2">{item.title}</h3>
                                                    <p className="text-mayelia-grey-light text-sm">{item.desc}</p>
                                                </Card>
                                            );
                                        })}
                                    </div>
                                </div>
                            </TabsContent>

                            {/* Contenu Hors CEDEAO */}
                            <TabsContent value="hors-cedeao" className="space-y-12 animate-in fade-in-50 slide-in-from-bottom-4 duration-500">
                                {/* Intro Hors CEDEAO */}
                                <div className="text-center max-w-3xl mx-auto mb-12">
                                    <h2 className="text-3xl font-bold text-mayelia-grey-dark mb-4">Pour les ressortissants Hors CEDEAO</h2>
                                    <p className="text-lg text-mayelia-grey-light">
                                        Gestion des demandes de carte de résident pour les non-CEDEAO avec accompagnement complet.
                                    </p>
                                </div>

                                {/* Documents Requis Hors CEDEAO */}
                                <div className="max-w-5xl mx-auto">
                                    <h3 className="text-2xl font-bold text-mayelia-grey-dark mb-6 text-center">Documents requis</h3>
                                    <Card className="p-8 shadow-xl">
                                        <Accordion type="single" collapsible className="w-full">
                                            <AccordionItem value="premiere-demande">
                                                <AccordionTrigger className="text-lg font-bold text-mayelia-grey-dark hover:text-primary">
                                                    Première demande (Document lisible)
                                                </AccordionTrigger>
                                                <AccordionContent>
                                                    <div className="space-y-6 pt-4">
                                                        {/* Documents généraux */}
                                                        <div className="border-l-4 border-accent pl-4">
                                                            <h4 className="font-bold text-mayelia-grey-dark mb-3">Documents obligatoires :</h4>
                                                            <ul className="space-y-2 text-mayelia-grey-light">
                                                                <li>• Une copie de la page d'identité du passeport ou de la carte consulaire en cours de validité</li>
                                                                <li>• Une copie du visa</li>
                                                                <li>• Une copie du cachet d'entrée</li>
                                                                <li>• Un extrait du casier judiciaire</li>
                                                                <li>• Récépissé de pré-enrôlement en ligne</li>
                                                                <li>• Le reçu d'enrôlement</li>
                                                                <li>• L'extrait d'acte de naissance ou tout autre document en tenant lieu</li>
                                                                <li>• L'original du certificat de résidence datant de moins de six (06) mois délivré dans une agence ONECI</li>
                                                                <li>• Le reçu de paiement délivré dans une agence Versus Bank</li>
                                                            </ul>
                                                        </div>

                                                        {/* Documents selon le cas */}
                                                        <div className="border-l-4 border-primary pl-4">
                                                            <h4 className="font-bold text-mayelia-grey-dark mb-3">Joindre selon votre situation :</h4>
                                                            <ul className="space-y-2 text-mayelia-grey-light">
                                                                <li>• <strong>Travailleurs :</strong> L'attestation de travail</li>
                                                                <li>• <strong>Religieux :</strong> L'attestation de vie religieuse</li>
                                                                <li>• <strong>Commerçants :</strong> Le registre de commerce</li>
                                                                <li>• <strong>Coopérants français :</strong> L'attestation administrative</li>
                                                                <li>• <strong>Retraités :</strong> Le bulletin de pension de retraite</li>
                                                                <li>• <strong>Élèves et étudiants :</strong> L'attestation de fréquentation, le reçu d'inscription ou la carte d'étudiant de l'année académique en cours</li>
                                                                <li>• <strong>Artisans :</strong> Le certificat d'aptitude professionnelle ou tout autre document en tenant lieu</li>
                                                                <li>• <strong>Copie de visa :</strong> À joindre</li>
                                                            </ul>
                                                        </div>

                                                        {/* Enfant mineur */}
                                                        <div className="border-l-4 border-mayelia-turquoise pl-4">
                                                            <h4 className="font-bold text-mayelia-grey-dark mb-3">Pour l'enfant mineur de moins de 16 ans :</h4>
                                                            <ul className="space-y-2 text-mayelia-grey-light">
                                                                <li>• Une copie de la page d'identité du passeport ou de la carte consulaire en cours de validité</li>
                                                                <li>• Une copie du visa</li>
                                                                <li>• Une copie du cachet d'entrée</li>
                                                                <li>• Un extrait du casier judiciaire</li>
                                                                <li>• L'original du certificat de résidence de moins de 06 mois délivré par l'ONECI</li>
                                                                <li>• Récépissé de pré-enrôlement en ligne</li>
                                                                <li>• Le reçu d'enrôlement</li>
                                                                <li>• Une autorisation parentale légalisée</li>
                                                                <li>• Une copie de la carte de résident ou du récépissé à photo en cours de validité du père ou de la mère ou du tuteur (si étranger)</li>
                                                                <li>• Une copie de la CNI ou de l'attestation d'identité en cours de validité et l'attestation de travail du tuteur (si Ivoirien)</li>
                                                                <li>• Une attestation de fréquentation ou Carte scolaire ou Carte d'étudiant de l'année académique en cours (pour les élèves et étudiants)</li>
                                                                <li>• Le reçu d'enrôlement</li>
                                                            </ul>
                                                        </div>

                                                        {/* Conjoint */}
                                                        <div className="border-l-4 border-accent pl-4">
                                                            <h4 className="font-bold text-mayelia-grey-dark mb-3">Pour le conjoint pris en charge :</h4>
                                                            <p className="text-sm text-mayelia-grey-light mb-3">En plus des documents de première demande cités plus haut :</p>
                                                            <ul className="space-y-2 text-mayelia-grey-light">
                                                                <li>• Une attestation de prise en charge légalisée</li>
                                                                <li>• Une copie de la carte de résident ou du récépissé à photo en cours de validité du conjoint (si étranger)</li>
                                                                <li>• L'original de l'attestation de travail (pour travailleurs) ou attestation de vie religieuse (pour religieux) ou copie du registre de commerce (commerçants) ou attestation administrative (coopérants français) ou bulletin de pension (retraités) ou attestation de fréquentation/carte d'étudiant (élèves et étudiants) ou CAP (artisans)</li>
                                                            </ul>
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
                                                        <div className="border-l-4 border-primary pl-4">
                                                            <h4 className="font-bold text-mayelia-grey-dark mb-3">Documents obligatoires :</h4>
                                                            <ul className="space-y-2 text-mayelia-grey-light">
                                                                <li>• Une copie de la page d'identité du passeport ou de la carte consulaire en cours de validité</li>
                                                                <li>• Une copie de l'ancienne carte de résident (à défaut, fournir une fiche d'identification délivrée par l'ONECI)</li>
                                                                <li>• Récépissé de pré-enrôlement en ligne</li>
                                                                <li>• Un certificat de résidence de moins de six (6) mois délivré par l'ONECI</li>
                                                                <li>• Un casier judiciaire de moins de trois (3) mois</li>
                                                                <li>• Le reçu d'enrôlement</li>
                                                            </ul>
                                                        </div>

                                                        <div className="border-l-4 border-accent pl-4">
                                                            <h4 className="font-bold text-mayelia-grey-dark mb-3">Joindre selon votre situation :</h4>
                                                            <ul className="space-y-2 text-mayelia-grey-light">
                                                                <li>• <strong>Travailleurs :</strong> L'original de l'attestation de travail</li>
                                                                <li>• <strong>Religieux :</strong> L'attestation de vie religieuse</li>
                                                                <li>• <strong>Commerçants :</strong> Le registre de commerce</li>
                                                                <li>• <strong>Coopérants français :</strong> L'attestation administrative</li>
                                                                <li>• <strong>Retraités :</strong> Le bulletin de pension de retraite</li>
                                                                <li>• <strong>Élèves et étudiants :</strong> L'attestation de fréquentation ou la carte scolaire ou la carte d'étudiant</li>
                                                            </ul>
                                                        </div>

                                                        <div className="p-4 bg-accent/10 rounded-lg mt-4">
                                                            <p className="text-sm text-accent font-semibold">
                                                                NB: Pour l'enfant mineur à partir de seize (16) ans et le conjoint pris en charge,
                                                                les pièces à fournir sont les mêmes que celles citées dans la procédure de nouvelle demande.
                                                            </p>
                                                        </div>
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
                                                        <li>• Le reçu d'enrôlement</li>
                                                        <li>• Le reçu de paiement dans une agence Versus Bank</li>
                                                    </ul>
                                                </AccordionContent>
                                            </AccordionItem>

                                            <AccordionItem value="duplicata">
                                                <AccordionTrigger className="text-lg font-bold text-mayelia-grey-dark hover:text-primary">
                                                    Duplicata (En cas de perte)
                                                </AccordionTrigger>
                                                <AccordionContent>
                                                    <ul className="space-y-2 text-mayelia-grey-light pt-4">
                                                        <li>• Une attestation de déclaration de perte délivrée par les autorités compétentes</li>
                                                        <li>• Une copie de l'ancienne carte de résident (à défaut, fournir une fiche d'identification délivrée par l'ONECI)</li>
                                                        <li>• Le reçu de paiement dans une agence Versus Bank</li>
                                                    </ul>
                                                </AccordionContent>
                                            </AccordionItem>

                                            <AccordionItem value="modification">
                                                <AccordionTrigger className="text-lg font-bold text-mayelia-grey-dark hover:text-primary">
                                                    Modification
                                                </AccordionTrigger>
                                                <AccordionContent>
                                                    <ul className="space-y-2 text-mayelia-grey-light pt-4">
                                                        <li>• Remplir la fiche de demande de modification sur le site de l'ONECI (www.oneci.ci)</li>
                                                        <li>• Le reçu d'enrôlement</li>
                                                        <li>• Le reçu de paiement dans une agence Versus Bank</li>
                                                    </ul>
                                                </AccordionContent>
                                            </AccordionItem>
                                        </Accordion>
                                    </Card>
                                </div>

                                {/* Tarification Hors CEDEAO */}
                                <div className="max-w-5xl mx-auto">
                                    <h3 className="text-2xl font-bold text-mayelia-grey-dark mb-6 text-center">Tarification</h3>
                                    <div className="grid md:grid-cols-3 gap-6 mb-12">
                                        <Card className="p-6 border-l-4 border-l-primary">
                                            <div className="flex items-center space-x-3 mb-4">
                                                <CreditCard className="h-8 w-8 text-primary" />
                                                <h3 className="text-xl font-bold text-mayelia-grey-dark">Première demande</h3>
                                            </div>
                                            <ul className="space-y-2 text-mayelia-grey-light">
                                                <li>• Hors CEDEAO: <strong className="text-primary">300 000 FCFA</strong></li>
                                                <li>• Français: <strong className="text-primary">150 000 FCFA</strong></li>
                                                <li>• Religieux/Coopérants français: <strong className="text-primary">35 000 FCFA</strong></li>
                                            </ul>
                                        </Card>

                                        <Card className="p-6 border-l-4 border-l-accent">
                                            <div className="flex items-center space-x-3 mb-4">
                                                <CreditCard className="h-8 w-8 text-accent" />
                                                <h3 className="text-xl font-bold text-mayelia-grey-dark">Renouvellement</h3>
                                            </div>
                                            <ul className="space-y-2 text-mayelia-grey-light">
                                                <li>• Hors CEDEAO: <strong className="text-accent">300 000 FCFA</strong></li>
                                                <li>• Français: <strong className="text-accent">150 000 FCFA</strong></li>
                                                <li>• Religieux/Coopérants: <strong className="text-accent">35 000 FCFA</strong></li>
                                                <li>• Service VIP: <strong className="text-accent">15 000 FCFA</strong></li>
                                            </ul>
                                        </Card>

                                        <Card className="p-6 border-l-4 border-l-mayelia-turquoise">
                                            <div className="flex items-center space-x-3 mb-4">
                                                <CreditCard className="h-8 w-8 text-mayelia-turquoise" />
                                                <h3 className="text-xl font-bold text-mayelia-grey-dark">Livraison</h3>
                                            </div>
                                            <ul className="space-y-2 text-mayelia-grey-light">
                                                <li>• Abidjan: <strong className="text-mayelia-turquoise">7 500 FCFA</strong></li>
                                                <li>• Intérieur: <strong className="text-mayelia-turquoise">15 000 FCFA</strong></li>
                                            </ul>
                                        </Card>
                                    </div>

                                    <Card className="p-8 bg-gradient-to-r from-red-50 to-orange-50 border-l-4 border-l-orange-500">
                                        <div className="flex items-start space-x-3">
                                            <Shield className="h-6 w-6 text-orange-600 mt-1" />
                                            <div>
                                                <h4 className="font-bold text-mayelia-grey-dark mb-2">Pénalités</h4>
                                                <ul className="space-y-1 text-sm text-mayelia-grey-light">
                                                    <li>• Tout ressortissant vivant régulièrement en Côte d'Ivoire au-delà de 3 mois depuis la date d'entrée</li>
                                                    <li>• Tout ressortissant n'ayant pas renouvelé son Titre Provisoire de Séjour (TPS) expiré</li>
                                                </ul>
                                                <div className="mt-4">
                                                    <p className="text-xs text-mayelia-grey-light">
                                                        Les pénalités augmentent chaque année (1ère année à 5ème année) selon le tableau de pénalités.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </Card>
                                </div>
                            </TabsContent>
                        </Tabs>
                    </div>
                </section>

                {/* CTA Global */}
                <section className="py-24 bg-gradient-to-br from-mayelia-grey-dark to-accent">
                    <div className="container mx-auto px-4">
                        <div className="max-w-4xl mx-auto text-center text-white">
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                                className="text-4xl font-bold mb-6"
                            >
                                Besoin d'aide pour votre Carte de Résident ?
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

export default CarteResident;
