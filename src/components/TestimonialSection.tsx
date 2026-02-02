import { Star, User, Quote, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";
import customerTestimonials from "@/assets/customer-testimonials.jpg";
import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const testimonials = [
  {
    name: "Kouadio Adjoua",
    position: "Commerçante",
    company: "Marché d'Adjamé",
    content: "Les services de transport de Mayelia Mobilité ont révolutionné mes livraisons. Service rapide, fiable et prix compétitif. Mes clients sont ravis !",
    rating: 5,
    location: "Abidjan",
    service: "Transport & Logistique"
  },
  {
    name: "Mamadou Traoré", 
    position: "Directeur",
    company: "Entreprise de Services",
    content: "Grâce à Mayelia Mobilité, nos demandes de visas sont traitées rapidement et efficacement. Un partenaire de confiance pour nos besoins internationaux.",
    rating: 5,
    location: "Yamoussoukro",
    service: "Services Visas"
  },
  {
    name: "Marie-Claire Assoumou",
    position: "Gestionnaire",
    company: "Marché Central",
    content: "L'aménagement de notre marché par Mayelia Mobilité a transformé l'expérience des commerçants et clients. Espace moderne, sécurisé et bien organisé.",
    rating: 5,
    location: "San Pedro",
    service: "Aménagement d'Espaces"
  },
  {
    name: "Jean-Baptiste Koné",
    position: "Fonctionnaire",
    company: "Ministère des Affaires Étrangères",
    content: "Mayelia Mobilité excelle dans la gestion des documents d'identité. Processus sécurisé, personnel qualifié et respect des délais. Un partenaire institutionnel de choix.",
    rating: 5,
    location: "Abidjan",
    service: "Documents d'Identité"
  }
];

const TestimonialSection = () => {
  const { ref, isInView } = useScrollAnimation(0.2);
  
  return (
    <section ref={ref} className="py-12 sm:py-16 lg:py-24 bg-gradient-to-br from-primary/5 via-background to-accent/5 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-accent rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary/10 to-accent/10 text-primary px-6 py-3 rounded-full text-sm font-medium border border-primary/20 mb-6">
            <Quote className="h-4 w-4" />
            <span>Témoignages Clients</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-mayelia-grey-dark mb-6">
            Ce que disent{" "}
            <span className="text-gradient-accent">nos clients</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-mayelia-grey-light max-w-3xl mx-auto">
            Découvrez les témoignages de nos clients satisfaits à travers nos trois Pôles d'activitéssvité
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="p-4 sm:p-6 lg:p-8 bg-white/80 backdrop-blur-sm border border-border/30 hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] rounded-3xl relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full -translate-y-16 translate-x-16"></div>
                
                <Quote className="h-8 w-8 text-primary/30 absolute top-6 right-6" />
                
                {/* Service Badge */}
                <div className="inline-flex items-center px-3 py-1 bg-gradient-to-r from-primary/10 to-accent/10 rounded-full text-xs font-medium text-primary mb-4 border border-primary/20">
                  {testimonial.service}
                </div>
                
                <div className="flex items-center space-x-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                  ))}
                </div>
                
                <p className="text-mayelia-grey-light mb-6 italic leading-relaxed text-lg">
                  "{testimonial.content}"
                </p>
                
                <div className="flex items-center space-x-4 pt-4 border-t border-border/30">
                  <div className="h-12 w-12 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center shadow-lg">
                    <User className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-mayelia-grey-dark text-lg">{testimonial.name}</div>
                    <div className="text-mayelia-grey-light">{testimonial.position}</div>
                    <div className="text-sm text-mayelia-grey-light flex items-center mt-1">
                      <MapPin className="h-3 w-3 mr-1" />
                      {testimonial.company} • {testimonial.location}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div 
          className="grid grid-cols-2 lg:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {[
            { value: "98%", label: "Clients satisfaits", color: "text-primary" },
            { value: "24h", label: "Traitement express", color: "text-accent" },
            { value: "4.9/5", label: "Note moyenne", color: "text-mayelia-turquoise" },
            { value: "1000+", label: "Projets réalisés", color: "text-mayelia-blue" }
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="text-center group"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <Card className="p-6 bg-white/70 backdrop-blur-sm border border-border/30 hover:shadow-xl transition-all duration-300 rounded-2xl group-hover:bg-white">
                <div className={`text-4xl font-bold ${stat.color} mb-2`}>
                  {stat.value}
                </div>
                <div className="text-mayelia-grey-light font-medium">
                  {stat.label}
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialSection;