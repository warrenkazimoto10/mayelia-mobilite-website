import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, CheckCircle, Zap, Globe, Building2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import PageTransition from "@/components/PageTransition";

const Contact = () => {
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    telephone: "",
    sujet: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulation d'envoi
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        nom: "",
        email: "",
        telephone: "",
        sujet: "",
        message: ""
      });
      
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Adresse",
      details: [
        "Marcory Zone 4C, Rue Abli Mathieu 716",
        "26 BP 233 Abidjan 26 – Côte d'Ivoire"
      ],
      color: "from-primary to-mayelia-turquoise-light",
      action: "Voir sur la carte"
    },
    {
      icon: Phone,
      title: "Téléphone",
      details: [
        "+225 07 89 24 60 85",
        "Call center : +225 27 21 35 39 39 / 07 05 39 39 39"
      ],
      color: "from-accent to-mayelia-blue-light",
      action: "Appeler"
    },
    {
      icon: Mail,
      title: "Email",
      details: ["infos.mobilite@mayelia.com"],
      color: "from-mayelia-turquoise to-primary",
      action: "Envoyer un email"
    },
    {
      icon: Clock,
      title: "Horaires",
      details: ["Lundi - Vendredi: 8h00 - 17h00"],
      color: "from-mayelia-blue to-accent",
      action: "Voir les horaires"
    }
  ];

  // Google Maps Embed - Localisation Mayelia Mobilité
  // Nouveau Siège Mayelia - Marcory Zone 4C, Rue Abli Mathieu 716, Abidjan
  const mapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d444.92380091254466!2d-3.9770184959531796!3d5.2920557055919835!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfc1ef0057928965%3A0x58f5bf62646c724f!2sNouveau%20Si%C3%A8ge%20Mayelia!5e0!3m2!1sfr!2sci!4v1762348865766!5m2!1sfr!2sci";
  const googleMapsLink = "https://www.google.com/maps/search/?api=1&query=Nouveau+Siège+Mayelia,+Marcory+Zone+4C,+Rue+Abli+Mathieu+716,+Abidjan";

  return (
    <PageTransition>
      <div className="w-full">
        {/* Hero Section - Modern Design */}
        <section className="relative min-h-[70vh] flex items-center overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
          {/* Animated Background Elements */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"
              animate={{
                x: [0, 100, 0],
                y: [0, 50, 0],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
            />
            <motion.div
              className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl"
              animate={{
                x: [0, -80, 0],
                y: [0, -60, 0],
              }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              
              
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-5xl lg:text-7xl font-bold mb-6"
              >
                <span className="text-mayelia-grey-dark">Contactez</span>{" "}
                <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
                nous
                </span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xl lg:text-2xl text-mayelia-grey-light leading-relaxed max-w-3xl mx-auto mb-8"
              >
                Une question ? Un besoin spécifique ? Notre équipe est à votre écoute pour vous accompagner dans toutes vos démarches.
              </motion.p>
              
              

              {/* Quick Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-wrap justify-center gap-4"
              >
                <Button className="bg-gradient-to-r from-primary to-accent text-white hover:shadow-2xl px-6 py-3 rounded-full transition-all duration-300 hover:scale-105">
                  <Phone className="h-5 w-5 mr-2" />
                  Appelez maintenant
                </Button>
                <Button variant="outline" className="border-2 border-primary/30 hover:border-primary px-6 py-3 rounded-full transition-all duration-300 hover:scale-105">
                  <Mail className="h-5 w-5 mr-2" />
                  Envoyer un email
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Contact Section - Modern Layout */}
        <section className="py-16 lg:py-24 relative">
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              {/* Contact Info Cards - Horizontal Scroll */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="mb-12"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {contactInfo.map((info, index) => {
                    const IconComponent = info.icon;
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        whileHover={{ y: -5, scale: 1.02 }}
                      >
                        <Card className="p-6 bg-white/80 backdrop-blur-md border border-border/30 hover:shadow-2xl transition-all duration-500 h-full group cursor-pointer">
                          <div className="flex flex-col items-start">
                            <div className={`h-14 w-14 bg-gradient-to-br ${info.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                              <IconComponent className="h-7 w-7 text-white" />
                            </div>
                            <h3 className="font-bold text-mayelia-grey-dark mb-3 text-lg">
                              {info.title}
                            </h3>
                            {info.details.map((detail, idx) => (
                              <p key={idx} className="text-mayelia-grey-light mb-2 text-sm leading-relaxed">
                                {detail}
                              </p>
                            ))}
                            <span className="text-primary text-xs font-medium mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              {info.action} →
                            </span>
                          </div>
                        </Card>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>

              {/* Form and Map Section */}
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Contact Form - Glassmorphism */}
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                  <Card className="p-8 lg:p-10 bg-white/90 backdrop-blur-lg border border-border/30 shadow-2xl rounded-3xl relative overflow-hidden">
                    {/* Background Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-50"></div>
                    
                    <div className="relative z-10">
                      <div className="flex items-center space-x-3 mb-6">
                        <div className="h-12 w-12 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center">
                          <Send className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h2 className="text-3xl font-bold text-mayelia-grey-dark">
                            Envoyez-nous un message
                          </h2>
                          <p className="text-mayelia-grey-light text-sm">
                            Remplissez le formulaire ci-dessous
                          </p>
                        </div>
                      </div>

                      {isSuccess && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="mb-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl flex items-center space-x-3 shadow-lg"
                        >
                          <div className="h-10 w-10 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                            <CheckCircle className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <p className="text-green-800 font-semibold">
                              Message envoyé avec succès !
                            </p>
                            <p className="text-green-600 text-sm">
                              Nous vous répondrons dans les plus brefs délais.
                            </p>
                          </div>
                        </motion.div>
                      )}

                      <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <motion.div
                            whileFocus={{ scale: 1.02 }}
                            transition={{ duration: 0.2 }}
                          >
                            <Label htmlFor="nom" className="text-mayelia-grey-dark font-medium mb-2 block">
                              Nom complet *
                            </Label>
                            <Input
                              id="nom"
                              name="nom"
                              value={formData.nom}
                              onChange={handleChange}
                              placeholder="Votre nom"
                              required
                              className="bg-white/80 backdrop-blur-sm border-2 border-border/30 focus:border-primary transition-all duration-300"
                            />
                          </motion.div>
                          <motion.div
                            whileFocus={{ scale: 1.02 }}
                            transition={{ duration: 0.2 }}
                          >
                            <Label htmlFor="email" className="text-mayelia-grey-dark font-medium mb-2 block">
                              Email *
                            </Label>
                            <Input
                              id="email"
                              name="email"
                              type="email"
                              value={formData.email}
                              onChange={handleChange}
                              placeholder="votre@email.com"
                              required
                              className="bg-white/80 backdrop-blur-sm border-2 border-border/30 focus:border-primary transition-all duration-300"
                            />
                          </motion.div>
                        </div>

                        <motion.div
                          whileFocus={{ scale: 1.02 }}
                          transition={{ duration: 0.2 }}
                        >
                          <Label htmlFor="telephone" className="text-mayelia-grey-dark font-medium mb-2 block">
                            Téléphone
                          </Label>
                          <Input
                            id="telephone"
                            name="telephone"
                            type="tel"
                            value={formData.telephone}
                            onChange={handleChange}
                            placeholder="+225 XX XX XX XX"
                            className="bg-white/80 backdrop-blur-sm border-2 border-border/30 focus:border-primary transition-all duration-300"
                          />
                        </motion.div>

                        <motion.div
                          whileFocus={{ scale: 1.02 }}
                          transition={{ duration: 0.2 }}
                        >
                          <Label htmlFor="sujet" className="text-mayelia-grey-dark font-medium mb-2 block">
                            Sujet *
                          </Label>
                          <Input
                            id="sujet"
                            name="sujet"
                            value={formData.sujet}
                            onChange={handleChange}
                            placeholder="Objet de votre message"
                            required
                            className="bg-white/80 backdrop-blur-sm border-2 border-border/30 focus:border-primary transition-all duration-300"
                          />
                        </motion.div>

                        <motion.div
                          whileFocus={{ scale: 1.02 }}
                          transition={{ duration: 0.2 }}
                        >
                          <Label htmlFor="message" className="text-mayelia-grey-dark font-medium mb-2 block">
                            Message *
                          </Label>
                          <Textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Votre message..."
                            rows={6}
                            required
                            className="bg-white/80 backdrop-blur-sm border-2 border-border/30 focus:border-primary transition-all duration-300 resize-none"
                          />
                        </motion.div>

                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                          <Button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_auto] text-white hover:shadow-2xl py-6 text-lg font-semibold rounded-xl transition-all duration-300 hover:bg-[length:100%_auto] disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {isSubmitting ? (
                              <span className="flex items-center justify-center">
                                <motion.div
                                  className="h-5 w-5 border-2 border-white border-t-transparent rounded-full mr-2"
                                  animate={{ rotate: 360 }}
                                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                />
                                Envoi en cours...
                              </span>
                            ) : (
                              <>
                                Envoyer le message
                                <Send className="h-5 w-5 ml-2" />
                              </>
                            )}
                          </Button>
                        </motion.div>
                      </form>
                    </div>
                  </Card>
                </motion.div>

                {/* Map Section */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="space-y-6"
                >
                  <Card className="overflow-hidden border border-border/30 shadow-2xl rounded-3xl bg-white/90 backdrop-blur-lg">
                    <div className="h-[500px] lg:h-[600px] relative">
                      {/* Google Maps Embed */}
                      <iframe
                        src={mapUrl}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="absolute inset-0"
                        title="Localisation Mayelia Mobilité"
                      />
                      {/* Overlay avec informations */}
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/60 to-transparent p-6">
                        <div className="flex items-center space-x-3 text-white">
                          <div className="h-12 w-12 bg-primary rounded-xl flex items-center justify-center flex-shrink-0">
                            <MapPin className="h-6 w-6" />
                          </div>
                          <div>
                            <p className="font-bold text-lg mb-1">
                              Mayelia Mobilité
                            </p>
                            <p className="text-sm text-white/90">
                              Marcory Zone 4C, Rue Abli Mathieu 716
                            </p>
                            <p className="text-xs text-white/80">
                              26 BP 233 Abidjan 26 – Côte d'Ivoire
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>

                  {/* Additional Info Card */}
                  <Card className="p-6 bg-gradient-to-br from-primary/10 via-accent/5 to-primary/10 border border-primary/20 rounded-2xl">
                    <div className="flex items-start space-x-4">
                      <div className="h-12 w-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center flex-shrink-0">
                        <Building2 className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-mayelia-grey-dark mb-2">
                          Visitez nos bureaux
                        </h3>
                        <p className="text-mayelia-grey-light text-sm leading-relaxed mb-4">
                          Nous sommes situés dans le quartier de Marcory, facilement accessible en transport en commun ou en voiture.
                        </p>
                        <a href={googleMapsLink} target="_blank" rel="noopener noreferrer">
                          <Button variant="outline" size="sm" className="border-primary/30 hover:border-primary">
                            <Globe className="h-4 w-4 mr-2" />
                            Ouvrir dans Google Maps
                          </Button>
                        </a>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section - Enhanced */}
        <section className="py-16 lg:py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-primary/10"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-md text-primary px-6 py-3 rounded-full text-sm font-medium mb-6 shadow-lg border border-primary/20">
                  <Zap className="h-4 w-4" />
                  <span>Besoin d'aide immédiate ?</span>
                </div>
                <h2 className="text-4xl lg:text-5xl font-bold text-mayelia-grey-dark mb-6">
                  Notre équipe est à votre écoute
                </h2>
                <p className="text-xl text-mayelia-grey-light mb-8 leading-relaxed">
                  Support disponible du lundi au vendredi de 8h à 17h et le samedi de 8h à 12h.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button className="bg-gradient-to-r from-primary to-accent text-white hover:shadow-2xl px-8 py-6 text-lg font-semibold rounded-full">
                      <Phone className="h-5 w-5 mr-2" />
                      Appelez maintenant
                    </Button>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button variant="outline" className="border-2 border-primary/30 hover:border-primary px-8 py-6 text-lg font-semibold rounded-full">
                      <Mail className="h-5 w-5 mr-2" />
                      Envoyer un email
                    </Button>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default Contact;
