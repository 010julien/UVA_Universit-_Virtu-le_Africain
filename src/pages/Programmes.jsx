import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheckIcon,
  CpuChipIcon,
  CubeTransparentIcon,
  ChartBarIcon,
  ClockIcon,
  UserGroupIcon,
  StarIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';

const Programmes = () => {
  const programmes = [
    {
      id: 1,
      title: "Cybersécurité Avancée",
      description: "Formation complète en sécurité informatique, ethical hacking et protection des systèmes",
      icon: ShieldCheckIcon,
      duration: "12 mois",
      students: "2,500+",
      rating: 4.9,
      level: "Débutant à Expert",
      price: "150,000 FCFA",
      modules: [
        "Fondamentaux de la cybersécurité",
        "Ethical Hacking & Penetration Testing",
        "Cryptographie et sécurité réseau",
        "Forensic numérique",
        "Gestion des incidents de sécurité"
      ],
      color: "from-red-500 to-pink-600"
    },
    {
      id: 2,
      title: "Intelligence Artificielle",
      description: "Maîtrisez l'IA, le machine learning et le deep learning pour révolutionner votre carrière",
      icon: CpuChipIcon,
      duration: "10 mois",
      students: "1,800+",
      rating: 4.8,
      level: "Intermédiaire",
      price: "180,000 FCFA",
      modules: [
        "Mathématiques pour l'IA",
        "Machine Learning fondamental",
        "Deep Learning et réseaux de neurones",
        "Computer Vision",
        "Traitement du langage naturel"
      ],
      color: "from-blue-500 to-purple-600"
    },
    {
      id: 3,
      title: "Blockchain & Cryptomonnaies",
      description: "Développement blockchain, smart contracts et création d'applications décentralisées",
      icon: CubeTransparentIcon,
      duration: "8 mois",
      students: "1,200+",
      rating: 4.7,
      level: "Intermédiaire à Expert",
      price: "120,000 FCFA",
      modules: [
        "Fondamentaux de la blockchain",
        "Développement Ethereum",
        "Smart Contracts avec Solidity",
        "DeFi et applications décentralisées",
        "Tokenisation et NFTs"
      ],
      color: "from-green-500 to-teal-600"
    },
    {
      id: 4,
      title: "Data Science & Analytics",
      description: "Analyse de données, visualisation et prise de décision basée sur les données",
      icon: ChartBarIcon,
      duration: "9 mois",
      students: "2,100+",
      rating: 4.8,
      level: "Débutant à Avancé",
      price: "140,000 FCFA",
      modules: [
        "Statistiques et probabilités",
        "Python pour la data science",
        "Visualisation de données",
        "Machine Learning appliqué",
        "Big Data et outils cloud"
      ],
      color: "from-orange-500 to-red-600"
    }
  ];

  const features = [
    {
      title: "Apprentissage Interactif",
      description: "Laboratoires virtuels et simulations en temps réel"
    },
    {
      title: "Mentoring Personnalisé",
      description: "Accompagnement individuel par des experts"
    },
    {
      title: "Projets Pratiques",
      description: "Travaillez sur des cas d'usage réels"
    },
    {
      title: "Certification Internationale",
      description: "Diplômes reconnus mondialement"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-900 to-secondary-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Nos Programmes
            </h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto mb-8">
              Découvrez nos formations d'excellence conçues pour les métiers du futur. 
              Chaque programme combine théorie avancée et pratique intensive.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center"
                >
                  <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-primary-200 text-sm">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Programmes Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {programmes.map((programme, index) => (
              <motion.div
                key={programme.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300"
              >
                <div className={`h-2 bg-gradient-to-r ${programme.color}`}></div>
                
                <div className="p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div className={`bg-gradient-to-r ${programme.color} p-3 rounded-lg`}>
                      <programme.icon className="h-8 w-8 text-white" />
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-1 mb-1">
                        <StarIcon className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-sm font-medium">{programme.rating}</span>
                      </div>
                      <p className="text-sm text-gray-500">{programme.students} étudiants</p>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{programme.title}</h3>
                  <p className="text-gray-600 mb-6">{programme.description}</p>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center space-x-2">
                      <ClockIcon className="h-5 w-5 text-gray-400" />
                      <span className="text-sm text-gray-600">{programme.duration}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <UserGroupIcon className="h-5 w-5 text-gray-400" />
                      <span className="text-sm text-gray-600">{programme.level}</span>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Modules inclus :</h4>
                    <ul className="space-y-2">
                      {programme.modules.slice(0, 3).map((module, idx) => (
                        <li key={idx} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                          <span className="text-sm text-gray-600">{module}</span>
                        </li>
                      ))}
                      {programme.modules.length > 3 && (
                        <li className="text-sm text-primary-600 font-medium">
                          +{programme.modules.length - 3} autres modules
                        </li>
                      )}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-bold text-gray-900">{programme.price}</span>
                      <span className="text-gray-500 ml-1">/ formation</span>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white px-6 py-3 rounded-lg font-medium flex items-center space-x-2 hover:shadow-lg transition-all duration-300"
                    >
                      <span>S'inscrire</span>
                      <ArrowRightIcon className="h-4 w-4" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary-600 to-secondary-600 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Prêt à transformer votre avenir ?
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              Rejoignez des milliers d'étudiants africains qui construisent leur carrière avec nous.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-primary-600 font-bold py-4 px-8 rounded-lg hover:shadow-lg transition-all duration-300"
              >
                Commencer Gratuitement
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white font-bold py-4 px-8 rounded-lg hover:bg-white hover:text-primary-600 transition-all duration-300"
              >
                Parler à un Conseiller
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Programmes;
