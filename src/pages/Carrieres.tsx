import { Briefcase, MapPin, Clock, CheckCircle, ArrowRight, Building, Car, FileText, Shield, Zap, Users, Heart, GraduationCap, Award } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import PageTransition from "@/components/PageTransition";
import { motion } from "framer-motion";
import { useState } from "react";

const allJobs = [
  {
    id: 1,
    title: "Chauffeur Coursier Moto",
    pole: "Pôle Mobilité",
    location: "Abidjan - Marcory",
    type: "CDD",
    deadline: "05/10/2025",
    icon: Car,
    gradient: "from-primary to-mayelia-turquoise",
    profil: {
      education: "Avoir un niveau BEPC",
      permis: "Avoir un permis de conduire A",
      skills: "Savoir parfaitement conduire une moto, lire et écrire",
      experience: "Avoir au minimum 01 année d'expérience professionnelle à un poste similaire"
    },
    missions: {
      titre: "Le Chauffeur coursier moto à pour mission d'assurer les différentes livraisons programmées ainsi que l'entretien de la moto à sa charge.",
      responsabilites: [
        {
          titre: "1. Assurer les différentes livraisons",
          taches: [
            "Effectuer les différentes livraisons programmées",
            "Transmettre fidèlement les colis et courriers aux destinataires et s'assurer de l'effectivité des décharges",
            "Transmettre les décharges aux entités dédiées",
            "Exécuter toutes missions demandées à Abidjan et en provinces",
            "Participer aux tâches administratives sous la supervision du responsable des opérations"
          ]
        },
        {
          titre: "2. Assurer l'entretien de la moto à sa charge",
          taches: [
            "Respecter le code de la route et les règles de conduite",
            "Assurer l'entretien de premier niveau de la moto à charge",
            "Prendre soin de la moto comme sa propriété",
            "Vérifier quotidiennement l'état de marche de la moto",
            "Veiller à la validité des pièces de la moto",
            "Assurer la surveillance des réparations de la moto"
          ]
        }
      ]
    },
    competences: {
      techniques: [
        "Savoir Conduire avec sécurité",
        "Savoir-faire l'entretien de 1er niveau d'une moto",
        "Savoir anticiper les problèmes de circulation en ville et gérer le stress au volant",
        "Maîtriser le code de la route et avoir une bonne connaissance des règles de sécurité",
        "Avoir une bonne expression écrite et orale en français",
        "Bonne connaissance de la ville d'Abidjan"
      ],
      personnelles: [
        "Discipline",
        "Ponctualité et adaptabilité",
        "Bon relationnel (sens du contact)",
        "Sang-froid et rigueur",
        "Autonomie et résistance au stress",
        "Grand sens de la discrétion et de la confidentialité",
        "Bonne présentation",
        "Capacité d'écoute"
      ]
    }
  }
];

const poles = [
  { name: "Tous les pôles", value: "Tous", icon: Building, count: allJobs.length },
  { name: "Pôle Mobilité", value: "Pôle Mobilité", icon: Car, count: allJobs.filter(j => j.pole === "Pôle Mobilité").length }
];

const Carrieres = () => {
  const [selectedPole, setSelectedPole] = useState("Tous");
  const [selectedJob, setSelectedJob] = useState<typeof allJobs[0] | null>(null);
  const [isApplyDialogOpen, setIsApplyDialogOpen] = useState(false);

  const filteredJobs = selectedPole === "Tous"
    ? allJobs
    : allJobs.filter(job => job.pole === selectedPole);

  const handlePostuler = (job: typeof allJobs[0]) => {
    setSelectedJob(job);
    setIsApplyDialogOpen(true);
  };

  return (
    <PageTransition>
      <div className="w-full">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10">
          <div className="absolute inset-0">
            <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
          </div>

          <div className="container mx-auto px-4 relative">
            <div className="max-w-4xl mx-auto text-center">


              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-5xl lg:text-7xl font-bold mb-6"
              >
                <span className="text-mayelia-grey-dark">Rejoignez </span>
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">notre équipe</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xl lg:text-2xl text-mayelia-grey-light leading-relaxed max-w-3xl mx-auto"
              >
                Développez votre carrière avec nous et participez à la transformation de l'Afrique
              </motion.p>
            </div>
          </div>
        </section>

        {/* Why Join Section */}
        {/* <section className="py-16 lg:py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16"
              >
                <h2 className="text-4xl lg:text-5xl font-bold text-mayelia-grey-dark mb-6">
                  Pourquoi rejoindre Mayelia Mobilité ?
                </h2>
                <p className="text-xl text-mayelia-grey-light max-w-3xl mx-auto">
                  Une opportunité unique de contribuer à l'innovation africaine avec des avantages compétitifs
                </p>
              </motion.div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { icon: Heart, title: "Environnement bienveillant", desc: "Culture d'entreprise inclusive" },
                  { icon: GraduationCap, title: "Formation continue", desc: "Développement de vos compétences" },
                  { icon: Award, title: "Reconnaissance", desc: "Carrière avec progression rapide" },
                  { icon: Shield, title: "Stabilité", desc: "CDI et avantages sociaux" }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Card className="p-8 text-center hover:shadow-xl transition-all duration-300 h-full">
                      <item.icon className={`h-12 w-12 mx-auto mb-4 text-primary`} />
                      <h3 className="text-xl font-bold text-mayelia-grey-dark mb-3">{item.title}</h3>
                      <p className="text-mayelia-grey-light text-sm">{item.desc}</p>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section> */}

        {/* Filter Poles - Masqué car une seule offre */}
        {/* <section className="py-8 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="flex flex-wrap gap-3">
                {poles.map((pole, index) => (
                  <motion.button
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    onClick={() => setSelectedPole(pole.value)}
                    className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 flex items-center space-x-2 ${
                      selectedPole === pole.value
                        ? 'bg-gradient-to-r from-primary to-accent text-white shadow-lg scale-105'
                        : 'bg-white text-mayelia-grey border-2 border-gray-200 hover:border-primary/40 hover:scale-105'
                    }`}
                  >
                    <pole.icon className="h-4 w-4" />
                    <span>{pole.name} ({pole.count})</span>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </section> */}

        {/* Jobs Grid */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              {/* View Toggle - Masqué car une seule offre */}
              <div className="flex justify-between items-center mb-8">
                <div className="text-mayelia-grey-light">
                  <span className="font-semibold text-mayelia-grey-dark">{filteredJobs.length}</span> poste{filteredJobs.length > 1 ? 's' : ''} disponible{filteredJobs.length > 1 ? 's' : ''}
                </div>
              </div>

              {/* Card View */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredJobs.map((job, index) => (
                  <motion.div
                    key={job.id}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Card className="overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 group h-full flex flex-col">
                      <div className={`h-2 bg-gradient-to-r ${job.gradient}`}></div>

                      <div className="p-8 flex-1 flex flex-col">
                        <div className="flex items-start justify-between mb-4">
                          <job.icon className={`h-10 w-10 bg-gradient-to-br ${job.gradient} text-white p-2 rounded-xl`} />
                          <span className="px-3 py-1 text-xs font-semibold bg-primary/10 text-primary rounded-full">
                            {job.type}
                          </span>
                        </div>

                        <h3 className="text-xl font-bold text-mayelia-grey-dark mb-4 leading-tight group-hover:text-primary transition-colors line-clamp-2">
                          {job.title}
                        </h3>

                        <div className="space-y-3 mb-6">
                          <div className="flex items-center space-x-2 text-sm text-mayelia-grey-light">
                            <MapPin className="h-4 w-4" />
                            <span>{job.location}</span>
                          </div>
                          <div className="flex items-center space-x-2 text-sm text-mayelia-grey-light">
                            <Clock className="h-4 w-4" />
                            <span>Date limite : {job.deadline}</span>
                          </div>
                          <div className="flex items-center space-x-2 text-sm text-mayelia-grey-light font-semibold text-primary">
                            <span>Contrat : {job.type}</span>
                          </div>
                        </div>

                        <div className="flex-1">
                          <h4 className="text-sm font-semibold text-mayelia-grey-dark mb-3">Profil requis :</h4>
                          <ul className="space-y-2 mb-4">
                            <li className="flex items-start space-x-2 text-sm text-mayelia-grey-light">
                              <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                              <span>{job.profil.education}</span>
                            </li>
                            <li className="flex items-start space-x-2 text-sm text-mayelia-grey-light">
                              <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                              <span>{job.profil.permis}</span>
                            </li>
                          </ul>
                        </div>

                        <div className="pt-6 border-t border-gray-100">
                          <Button
                            onClick={() => handlePostuler(job)}
                            className="w-full bg-gradient-to-r from-primary to-accent text-white hover:shadow-lg group"
                          >
                            Postuler
                            <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Spontaneous Application */}
        <section className="py-16 lg:py-24 relative overflow-hidden bg-gradient-to-br from-mayelia-grey-dark to-primary">
          <div className="container mx-auto px-4 relative">
            <div className="max-w-4xl mx-auto text-center text-white">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <Briefcase className="h-16 w-16 mx-auto mb-6 text-white" />
                <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                  Aucun poste ne correspond à votre profil ?
                </h2>
                <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
                  Envoyez-nous votre candidature spontanée. Nous vous contacterons dès qu'un poste correspondant à votre profil sera disponible.
                </p>

                <Button className="bg-white text-primary hover:bg-gray-100 px-10 py-5 text-lg font-semibold shadow-2xl group">
                  Candidature spontanée
                  <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Apply Dialog */}
        <Dialog open={isApplyDialogOpen} onOpenChange={setIsApplyDialogOpen}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-2xl">Postuler pour : {selectedJob?.title}</DialogTitle>
              <DialogDescription className="text-base">
                {selectedJob?.location} • Date limite : {selectedJob?.deadline} • Contrat : {selectedJob?.type}
              </DialogDescription>
            </DialogHeader>

            {selectedJob && (
              <div className="space-y-6 py-4 border-b border-gray-200 mb-6">
                {/* Profil du candidat */}
                <div>
                  <h3 className="text-lg font-bold text-mayelia-grey-dark mb-3">Profil du candidat</h3>
                  <ul className="space-y-2 text-sm text-mayelia-grey-light">
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>{selectedJob.profil.education} ; {selectedJob.profil.permis} ; {selectedJob.profil.skills}</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>{selectedJob.profil.experience}</span>
                    </li>
                  </ul>
                </div>

                {/* Missions et Activités */}
                <div>
                  <h3 className="text-lg font-bold text-mayelia-grey-dark mb-3">Missions et Activités du poste</h3>
                  <p className="text-sm text-mayelia-grey-light mb-4">{selectedJob.missions.titre}</p>

                  <div className="space-y-4">
                    {selectedJob.missions.responsabilites.map((resp, idx) => (
                      <div key={idx}>
                        <h4 className="font-semibold text-mayelia-grey-dark mb-2">{resp.titre}</h4>
                        <ul className="space-y-2 text-sm text-mayelia-grey-light ml-4">
                          {resp.taches.map((tache, tIdx) => (
                            <li key={tIdx} className="flex items-start space-x-2">
                              <span className="text-primary mt-0.5">–</span>
                              <span>{tache}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Compétences requises */}
                <div>
                  <h3 className="text-lg font-bold text-mayelia-grey-dark mb-3">Compétences requises</h3>

                  <div className="mb-4">
                    <h4 className="font-semibold text-mayelia-grey-dark mb-2 text-sm">Compétences techniques</h4>
                    <ul className="space-y-2 text-sm text-mayelia-grey-light ml-4">
                      {selectedJob.competences.techniques.map((comp, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <span className="text-primary mt-0.5">*</span>
                          <span>{comp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-mayelia-grey-dark mb-2 text-sm">Compétences personnelles</h4>
                    <ul className="space-y-2 text-sm text-mayelia-grey-light ml-4">
                      {selectedJob.competences.personnelles.map((comp, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <span className="text-primary mt-0.5">*</span>
                          <span>{comp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            <form className="space-y-6 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="nom">Nom *</Label>
                  <Input id="nom" placeholder="Votre nom" required />
                </div>
                <div>
                  <Label htmlFor="prenom">Prénom *</Label>
                  <Input id="prenom" placeholder="Votre prénom" required />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input id="email" type="email" placeholder="votre@email.com" required />
                </div>
                <div>
                  <Label htmlFor="telephone">Téléphone *</Label>
                  <Input id="telephone" type="tel" placeholder="+225 XX XX XX XX" required />
                </div>
              </div>

              <div>
                <Label htmlFor="experience">Expérience professionnelle *</Label>
                <Textarea
                  id="experience"
                  placeholder="Décrivez votre expérience professionnelle pertinente"
                  rows={4}
                  required
                />
              </div>

              <div>
                <Label htmlFor="motivation">Lettre de motivation *</Label>
                <Textarea
                  id="motivation"
                  placeholder="Pourquoi souhaitez-vous rejoindre Mayelia Mobilité ?"
                  rows={4}
                  required
                />
              </div>

              <div>
                <Label htmlFor="cv">CV (PDF ou Word)</Label>
                <Input id="cv" type="file" accept=".pdf,.doc,.docx" />
                <p className="text-sm text-mayelia-grey-light mt-1">Taille max : 5 MB</p>
              </div>

              <div>
                <Label htmlFor="lettre">Lettre de motivation (PDF ou Word)</Label>
                <Input id="lettre" type="file" accept=".pdf,.doc,.docx" />
                <p className="text-sm text-mayelia-grey-light mt-1">Taille max : 5 MB</p>
              </div>

              <div className="flex items-start space-x-2">
                <input type="checkbox" id="consent" required className="mt-1" />
                <Label htmlFor="consent" className="text-sm">
                  J'autorise Mayelia Mobilité à utiliser mes données à des fins de recrutement. *
                </Label>
              </div>

              <DialogFooter className="gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsApplyDialogOpen(false)}
                >
                  Annuler
                </Button>
                <Button
                  type="submit"
                  className="bg-gradient-to-r from-primary to-accent text-white hover:shadow-lg"
                  onClick={(e) => {
                    e.preventDefault();
                    alert("Votre candidature a été envoyée avec succès !");
                    setIsApplyDialogOpen(false);
                  }}
                >
                  Envoyer ma candidature
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </PageTransition>
  );
};

export default Carrieres;
