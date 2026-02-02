import { Calendar, Tag, ArrowRight, Clock, Eye, TrendingUp, Shield, Car, FileText, Building } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import PageTransition from "@/components/PageTransition";
import { motion } from "framer-motion";
import { useState } from "react";

const newsCategories = ["Tous", "Mobilité", "Identification", "Aménagement", "Entreprise"];

const allNews = [
  {
    id: 1,
    title: "Lorem Ipsum Dolor Sit Amet Consectetur",
    excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    date: "2024-12-20",
    author: "Mayelia Mobilité",
    category: "Entreprise",
    readTime: "3 min",
    views: "2,456",
    featured: true,
    icon: Shield,
    gradient: "from-primary to-mayelia-turquoise-light",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200&h=600&fit=crop"
  },
  {
    id: 2,
    title: "Lorem Ipsum Dolor Sit Amet Consectetur Adipiscing",
    excerpt: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.",
    date: "2024-12-18",
    author: "Pôle Mobilité",
    category: "Mobilité",
    readTime: "2 min",
    views: "1,834",
    featured: false,
    icon: Car,
    gradient: "from-primary to-mayelia-turquoise",
    image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=600&h=400&fit=crop"
  },
  {
    id: 3,
    title: "Lorem Ipsum Dolor Sit Amet Consectetur Elit",
    excerpt: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore.",
    date: "2024-12-15",
    author: "Pôle Identification",
    category: "Identification",
    readTime: "4 min",
    views: "1,567",
    featured: false,
    icon: FileText,
    gradient: "from-accent to-mayelia-blue-light",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&h=400&fit=crop"
  },
  {
    id: 4,
    title: "Lorem Ipsum Dolor Sit Amet Consectetur",
    excerpt: "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias.",
    date: "2024-12-12",
    author: "Pôle Aménagement",
    category: "Aménagement",
    readTime: "3 min",
    views: "1,234",
    featured: false,
    icon: Building,
    gradient: "from-mayelia-turquoise to-accent",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop"
  },
  {
    id: 5,
    title: "Lorem Ipsum Dolor Sit Amet Consectetur",
    excerpt: "Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae.",
    date: "2024-12-10",
    author: "Pôle Mobilité",
    category: "Mobilité",
    readTime: "2 min",
    views: "987",
    featured: false,
    icon: Car,
    gradient: "from-primary to-accent",
    image: "https://images.unsplash.com/photo-1584777504524-2a9e12780337?w=600&h=400&fit=crop"
  },
  {
    id: 6,
    title: "Lorem Ipsum Dolor Sit Amet Consectetur",
    excerpt: "Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat.",
    date: "2024-12-08",
    author: "Direction Générale",
    category: "Entreprise",
    readTime: "3 min",
    views: "756",
    featured: false,
    icon: Shield,
    gradient: "from-primary to-mayelia-turquoise-light",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop"
  },
  {
    id: 7,
    title: "Lorem Ipsum Dolor Sit Amet Consectetur",
    excerpt: "Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est.",
    date: "2024-12-05",
    author: "Pôle Identification",
    category: "Identification",
    readTime: "2 min",
    views: "654",
    featured: false,
    icon: FileText,
    gradient: "from-accent to-mayelia-blue",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop"
  },
  {
    id: 8,
    title: "Lorem Ipsum Dolor Sit Amet Consectetur",
    excerpt: "Omnis dolor repellendus. Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae.",
    date: "2024-12-01",
    author: "Pôle Aménagement",
    category: "Aménagement",
    readTime: "4 min",
    views: "543",
    featured: false,
    icon: Building,
    gradient: "from-mayelia-turquoise to-primary",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=400&fit=crop"
  }
];

const News = () => {
  const [selectedCategory, setSelectedCategory] = useState("Tous");

  const filteredNews = selectedCategory === "Tous" 
    ? allNews 
    : allNews.filter(news => news.category === selectedCategory);

  const featuredNews = allNews.find(n => n.featured);
  const regularNews = allNews.filter(n => !n.featured);

  return (
    <PageTransition>
      <div className="w-full">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
          <div className="absolute inset-0">
            <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
          </div>

          <div className="container mx-auto px-4 relative">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-6 py-3 rounded-full text-sm font-semibold mb-8"
              >
                <Calendar className="h-5 w-5" />
                <span>Actualités Mayelia Mobilité</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-5xl lg:text-7xl font-bold mb-6"
              >
                <span className="text-mayelia-grey-dark">Dernières </span>
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Actualités</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xl lg:text-2xl text-mayelia-grey-light leading-relaxed max-w-3xl mx-auto"
              >
                Découvrez nos innovations, nos partenariats et nos projets pour transformer l'Afrique
              </motion.p>
            </div>
          </div>
        </section>

        {/* Featured Article */}
        {featuredNews && (
          <section className="py-16 lg:py-24">
            <div className="container mx-auto px-4">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <Card className="overflow-hidden border-0 shadow-2xl group">
                  <div className="grid lg:grid-cols-2 gap-0">
                    <div className="relative h-96 lg:h-[500px] overflow-hidden">
                      <img
                        src={featuredNews.image}
                        alt={featuredNews.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                      
                      <div className="absolute top-6 left-6">
                        <span className="px-4 py-2 bg-primary text-white text-sm font-semibold rounded-full">
                          {featuredNews.category}
                        </span>
                      </div>
                      
                      <div className="absolute bottom-6 left-6 right-6 text-white">
                        <div className="flex items-center space-x-6 text-sm mb-4">
                          <div className="flex items-center space-x-2">
                            <Clock className="h-4 w-4" />
                            <span>{featuredNews.readTime}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Eye className="h-4 w-4" />
                            <span>{featuredNews.views} vues</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-8 lg:p-12 flex flex-col justify-center bg-white">
                      <featuredNews.icon className={`h-12 w-12 bg-gradient-to-br ${featuredNews.gradient} text-white p-3 rounded-2xl mb-6`} />
                      
                      <h2 className="text-3xl lg:text-4xl font-bold text-mayelia-grey-dark mb-6 leading-tight">
                        {featuredNews.title}
                      </h2>

                      <p className="text-lg text-mayelia-grey-light mb-8 leading-relaxed">
                        {featuredNews.excerpt}
                      </p>

                      <div className="flex items-center space-x-4 text-sm text-mayelia-grey-light mb-8 pb-8 border-b border-gray-100">
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4" />
                          <span>{new Date(featuredNews.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span>Par {featuredNews.author}</span>
                        </div>
                      </div>

                      <Button className="btn-hero w-fit group">
                        Lire l'article complet
                        <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </div>
          </section>
        )}

        {/* Category Filter */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="flex flex-wrap gap-3">
                {newsCategories.map((category, index) => (
                  <motion.button
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
                      selectedCategory === category
                        ? 'bg-gradient-to-r from-primary to-accent text-white shadow-lg scale-105'
                        : 'bg-white text-mayelia-grey border-2 border-gray-200 hover:border-primary/40 hover:scale-105'
                    }`}
                  >
                    {category}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* News Grid */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredNews.map((article, index) => (
                  <motion.div
                    key={article.id}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Card className="overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 group h-full flex flex-col">
                      <div className="relative h-56 overflow-hidden">
                        <img
                          src={article.image}
                          alt={article.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
                        
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1.5 bg-primary text-white text-xs font-semibold rounded-full">
                            {article.category}
                          </span>
                        </div>

                        <div className="absolute bottom-4 left-4 right-4">
                          <article.icon className={`h-8 w-8 text-white drop-shadow-lg`} />
                        </div>
                      </div>

                      <div className="p-6 flex-1 flex flex-col">
                        <h3 className="text-xl font-bold text-mayelia-grey-dark mb-3 leading-tight group-hover:text-primary transition-colors line-clamp-2">
                          {article.title}
                        </h3>

                        <p className="text-mayelia-grey-light text-sm mb-6 leading-relaxed flex-1 line-clamp-3">
                          {article.excerpt}
                        </p>

                        <div className="flex items-center justify-between text-xs text-mayelia-grey-light pt-4 border-t border-gray-100">
                          <div className="flex items-center space-x-3">
                            <div className="flex items-center space-x-1">
                              <Clock className="h-3 w-3" />
                              <span>{article.readTime}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Eye className="h-3 w-3" />
                              <span>{article.views}</span>
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 pt-4 border-t border-gray-100">
                          <Button variant="ghost" className="w-full justify-start p-0 h-auto text-primary hover:text-primary/80 group">
                            Lire la suite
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

        {/* Newsletter Section */}
        <section className="py-16 lg:py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-mayelia-turquoise"></div>
          <div className="container mx-auto px-4 relative">
            <div className="max-w-4xl mx-auto text-center text-white">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <Shield className="h-16 w-16 mx-auto mb-6 text-white" />
                <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                  Restez informé de nos actualités
                </h2>
                <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
                  Abonnez-vous à notre newsletter pour recevoir nos dernières actualités, innovations et offres spéciales.
                </p>
                
                <div className="max-w-lg mx-auto flex gap-3">
                  <input
                    type="email"
                    placeholder="Votre adresse email"
                    className="flex-1 px-6 py-4 rounded-xl text-mayelia-grey-dark focus:ring-4 focus:ring-white/50 focus:outline-none transition-all"
                  />
                  <Button className="bg-white text-primary hover:bg-gray-100 px-8 py-4 text-lg font-semibold shadow-2xl group">
                    S'abonner
                    <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default News;
