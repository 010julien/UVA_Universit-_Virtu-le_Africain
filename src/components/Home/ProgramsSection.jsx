import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ShieldCheckIcon,
  CpuChipIcon,
  CubeTransparentIcon,
  ChartBarIcon,
  ArrowRightIcon,
  ClockIcon,
  UserGroupIcon,
  StarIcon,
  CheckCircleIcon,
  PlayIcon
} from '@heroicons/react/24/outline';
import { useAccessibility, useIntersectionObserver } from '../../hooks/useAccessibility';
import OptimizedImage from '../common/OptimizedImage';

const ProgramsSection = () => {
  const { prefersReducedMotion } = useAccessibility();
  const [setRef, isInView] = useIntersectionObserver({ threshold: 0.1 });

  const programs = [
    {
      id: 1,
      title: "Cybersécurité Avancée",
      description: "Maîtrisez les techniques de protection des systèmes d'information et devenez un expert en sécurité numérique.",
      icon: ShieldCheckIcon,
      duration: "12 mois",
      students: "2,500+",
      rating: 4.9,
      level: "Débutant à Expert",
      price: "150,000 FCFA",
      color: "from-red-500 to-pink-600",
      href: "/programmes/cybersecurity",
      features: [
        "Ethical Hacking",
        "Forensique Numérique", 
        "Sécurité Réseau",
        "Cryptographie",
        "Audit de Sécurité"
      ]
    },
    {
      id: 2,
      title: "Intelligence Artificielle",
      description: "Explorez le machine learning, deep learning et développez des solutions IA innovantes pour l'Afrique.",
      icon: CpuChipIcon,
      duration: "18 mois",
      students: "3,200+",
      rating: 4.8,
      level: "Intermédiaire",
      color: "from-blue-500 to-purple-600",
      href: "/programmes/ai",
      features: [
        "Machine Learning",
        "Deep Learning",
        "NLP & Computer Vision",
        "IA Éthique",
        "Projets Pratiques"
      ],
      price: "50€/mois",
      certification: "Certifié IEEE"
    },
    {
      id: 3,
      title: "Blockchain & Web3",
      description: "Développez des applications décentralisées et maîtrisez les technologies blockchain émergentes.",
      icon: CubeTransparentIcon,
      duration: "10 mois",
      students: "1,800+",
      rating: 4.7,
      level: "Intermédiaire",
      color: "from-green-500 to-teal-600",
      href: "/programmes/blockchain",
      features: [
        "Smart Contracts",
        "DeFi Development",
        "NFT Creation",
        "Tokenomics",
        "Solidity & Web3.js"
      ],
      price: "75€/mois",
      certification: "Certifié Ethereum"
    },
    {
      id: 4,
      title: "Data Science",
      description: "Analysez les données, créez des modèles prédictifs et prenez des décisions basées sur les données.",
      icon: ChartBarIcon,
      duration: "14 mois",
      students: "2,100+",
      rating: 4.8,
      level: "Débutant à Avancé",
      color: "from-orange-500 to-red-600",
      href: "/programmes/data-science",
      features: [
        "Python & R",
        "Statistiques Avancées",
        "Visualisation de Données",
        "Big Data Analytics",
        "Business Intelligence"
      ],
      price: "40€/mois",
      certification: "Certifié Microsoft"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Programmes de Formation
            <span className="text-gradient block mt-2">Certifiants</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Découvrez nos programmes complets conçus pour vous préparer aux métiers du futur. 
            Formation pratique, projets réels, et certification reconnue internationalement.
          </p>
        </motion.div>

        {/* Programs Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {programs.map((program) => (
            <motion.div
              key={program.id}
              variants={cardVariants}
              whileHover={{ scale: 1.02 }}
              className="card overflow-hidden group cursor-pointer"
            >
              {/* Card Header */}
              <div className={`h-2 bg-gradient-to-r ${program.color}`} />
              
              <div className="p-8">
                {/* Program Icon and Title */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${program.color} shadow-lg`}>
                      <program.icon className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors duration-300">
                        {program.title}
                      </h3>
                      <p className="text-sm text-gray-500 mt-1">{program.level}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary-600">{program.price}</div>
                    <div className="text-xs text-gray-500">{program.certification}</div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {program.description}
                </p>

                {/* Stats */}
                <div className="flex items-center space-x-6 mb-6 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <ClockIcon className="h-4 w-4" />
                    <span>{program.duration}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <UserGroupIcon className="h-4 w-4" />
                    <span>{program.students}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <StarIcon className="h-4 w-4 text-yellow-400" />
                    <span>{program.rating}</span>
                  </div>
                </div>

                {/* Features */}
                <div className="mb-8">
                  <h4 className="font-semibold text-gray-900 mb-3">Ce que vous apprendrez :</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {program.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${program.color}`} />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <Link to={program.href}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full bg-gradient-to-r ${program.color} text-white font-semibold py-4 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2 group cursor-pointer`}
                  >
                    <span>Découvrir le Programme</span>
                    <ArrowRightIcon className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </motion.div>
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

        

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Pas sûr de quel programme choisir ?
            </h3>
            <p className="text-primary-100 mb-6 max-w-2xl mx-auto">
              Répondez à notre quiz personnalisé et découvrez le programme qui correspond le mieux à vos objectifs de carrière.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-primary-600 font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors duration-300"
            >
              Faire le Quiz d'Orientation
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProgramsSection;
