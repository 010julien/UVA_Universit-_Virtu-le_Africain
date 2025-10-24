import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  ComputerDesktopIcon,
  BeakerIcon,
  BookOpenIcon,
  RocketLaunchIcon,
  GlobeAltIcon,
  AcademicCapIcon,
  UsersIcon,
  LightBulbIcon
} from '@heroicons/react/24/outline';

gsap.registerPlugin(ScrollTrigger);

const FeaturesSection = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate cards on scroll
      cardsRef.current.forEach((card, index) => {
        if (card) {
          gsap.fromTo(card, 
            {
              y: 100,
              opacity: 0,
              scale: 0.8
            },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 80%",
                end: "bottom 20%",
                toggleActions: "play none none reverse"
              },
              delay: index * 0.1
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const features = [
    {
      icon: ComputerDesktopIcon,
      title: "Plateforme E-Learning Immersive",
      description: "Interface moderne avec réalité augmentée, simulations 3D et environnements d'apprentissage interactifs.",
      color: "from-blue-500 to-cyan-500",
      stats: "98% satisfaction"
    },
    {
      icon: BeakerIcon,
      title: "Laboratoires Virtuels",
      description: "Expérimentez en toute sécurité avec nos labs virtuels : pentesting, développement IA, blockchain.",
      color: "from-purple-500 to-pink-500",
      stats: "24/7 disponible"
    },
    {
      icon: BookOpenIcon,
      title: "Bibliothèque Numérique",
      description: "Accès illimité à plus de 50,000 ressources : ebooks, articles de recherche, vidéos et podcasts.",
      color: "from-green-500 to-emerald-500",
      stats: "50K+ ressources"
    },
    {
      icon: RocketLaunchIcon,
      title: "Incubateur de Projets",
      description: "Transformez vos idées en startups avec notre accompagnement, mentorat et financement.",
      color: "from-orange-500 to-red-500",
      stats: "200+ projets lancés"
    },
    {
      icon: GlobeAltIcon,
      title: "Réseau Panafricain",
      description: "Connectez-vous avec des étudiants et professionnels de toute l'Afrique dans notre communauté.",
      color: "from-teal-500 to-blue-500",
      stats: "15+ pays"
    },
    {
      icon: AcademicCapIcon,
      title: "Certifications Reconnues",
      description: "Obtenez des certifications validées par l'industrie et reconnues internationalement.",
      color: "from-indigo-500 to-purple-500",
      stats: "ISO certifié"
    },
    {
      icon: UsersIcon,
      title: "Mentorat Personnalisé",
      description: "Bénéficiez d'un accompagnement individuel par des experts de l'industrie.",
      color: "from-pink-500 to-rose-500",
      stats: "1:1 mentoring"
    },
    {
      icon: LightBulbIcon,
      title: "Innovation Continue",
      description: "Restez à la pointe avec nos programmes mis à jour selon les dernières tendances tech.",
      color: "from-yellow-500 to-orange-500",
      stats: "Mise à jour mensuelle"
    }
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 text-primary-600 mb-6"
          >
            <LightBulbIcon className="h-5 w-5 mr-2" />
            <span className="text-sm font-medium">Fonctionnalités Innovantes</span>
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Une Expérience d'Apprentissage
            <span className="text-gradient block mt-2">Révolutionnaire</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Découvrez notre écosystème éducatif complet, conçu pour maximiser votre apprentissage 
            et accélérer votre carrière dans les technologies émergentes.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              ref={el => cardsRef.current[index] = el}
              className="group cursor-pointer"
            >
              <motion.div
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-primary-200 h-full"
              >
                {/* Icon */}
                <div className="relative mb-6">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.color} p-4 shadow-lg group-hover:shadow-xl transition-all duration-300`}>
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 bg-white rounded-full px-2 py-1 text-xs font-semibold text-primary-600 shadow-md">
                    {feature.stats}
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {feature.description}
                </p>

                {/* Hover Effect */}
                <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <div className={`h-1 w-full bg-gradient-to-r ${feature.color} rounded-full`} />
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl p-12 text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: `
                  radial-gradient(circle at 25% 25%, #3B82F6 0%, transparent 50%),
                  radial-gradient(circle at 75% 75%, #8B5CF6 0%, transparent 50%)
                `
              }} />
            </div>

            <div className="relative z-10">
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold mb-6"
              >
                Prêt à Transformer Votre Avenir ?
              </motion.h3>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto"
              >
                Rejoignez des milliers d'étudiants africains qui façonnent déjà l'avenir technologique du continent.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-gray-900 font-bold py-4 px-8 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300"
                >
                  Commencer Gratuitement
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-white text-white font-bold py-4 px-8 rounded-full hover:bg-white hover:text-gray-900 transition-all duration-300"
                >
                  Planifier une Démo
                </motion.button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
