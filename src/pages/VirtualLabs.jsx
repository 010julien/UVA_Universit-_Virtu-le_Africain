import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BeakerIcon,
  ShieldCheckIcon,
  CpuChipIcon,
  CubeIcon,
  ServerIcon,
  PlayIcon,
  ClockIcon,
  UserGroupIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  ComputerDesktopIcon
} from '@heroicons/react/24/outline';

const VirtualLabs = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const labCategories = [
    { id: 'all', name: 'Tous les Labs', icon: BeakerIcon },
    { id: 'cybersecurity', name: 'Cybersécurité', icon: ShieldCheckIcon },
    { id: 'ai', name: 'Intelligence Artificielle', icon: CpuChipIcon },
    { id: 'blockchain', name: 'Blockchain', icon: CubeIcon },
    { id: 'cloud', name: 'Cloud Computing', icon: ServerIcon }
  ];

  const labs = [
    {
      id: 1,
      title: "Penetration Testing Lab",
      description: "Environnement sécurisé pour apprendre les techniques de test d'intrusion éthique sur des systèmes vulnérables.",
      category: "cybersecurity",
      difficulty: "Intermédiaire",
      duration: "2-3 heures",
      participants: "1,250+",
      tools: ["Kali Linux", "Metasploit", "Nmap", "Burp Suite"],
      objectives: [
        "Identifier les vulnérabilités système",
        "Exploiter les failles de sécurité",
        "Rédiger un rapport de pentest",
        "Proposer des mesures correctives"
      ],
      prerequisites: "Connaissances Linux de base",
      status: "available",
      color: "from-red-500 to-pink-600",
      image: "/api/placeholder/600/300"
    },
    {
      id: 2,
      title: "Machine Learning Playground",
      description: "Expérimentez avec des algorithmes ML sur des datasets réels et développez vos premiers modèles prédictifs.",
      category: "ai",
      difficulty: "Débutant",
      duration: "1-2 heures",
      participants: "2,100+",
      tools: ["Python", "Jupyter", "Scikit-learn", "TensorFlow"],
      objectives: [
        "Comprendre les algorithmes ML",
        "Préprocesser des données",
        "Entraîner des modèles",
        "Évaluer les performances"
      ],
      prerequisites: "Python de base",
      status: "available",
      color: "from-blue-500 to-purple-600",
      image: "/api/placeholder/600/300"
    },
    {
      id: 3,
      title: "Smart Contract Development",
      description: "Développez et déployez vos premiers smart contracts sur une blockchain de test Ethereum.",
      category: "blockchain",
      difficulty: "Intermédiaire",
      duration: "3-4 heures",
      participants: "850+",
      tools: ["Solidity", "Remix IDE", "Web3.js", "Ganache"],
      objectives: [
        "Écrire des smart contracts",
        "Tester sur blockchain locale",
        "Déployer sur testnet",
        "Interagir via Web3"
      ],
      prerequisites: "Programmation orientée objet",
      status: "available",
      color: "from-green-500 to-teal-600",
      image: "/api/placeholder/600/300"
    },
    {
      id: 4,
      title: "Deep Learning Vision Lab",
      description: "Créez des modèles de vision par ordinateur pour la reconnaissance d'images et d'objets.",
      category: "ai",
      difficulty: "Avancé",
      duration: "4-5 heures",
      participants: "650+",
      tools: ["PyTorch", "OpenCV", "CUDA", "Matplotlib"],
      objectives: [
        "Construire des CNN",
        "Transfer Learning",
        "Détection d'objets",
        "Optimisation GPU"
      ],
      prerequisites: "ML intermédiaire, Python avancé",
      status: "available",
      color: "from-indigo-500 to-blue-600",
      image: "/api/placeholder/600/300"
    },
    {
      id: 5,
      title: "Forensique Numérique",
      description: "Analysez des preuves numériques et menez des investigations sur des incidents de sécurité.",
      category: "cybersecurity",
      difficulty: "Avancé",
      duration: "3-4 heures",
      participants: "420+",
      tools: ["Autopsy", "Volatility", "Wireshark", "FTK Imager"],
      objectives: [
        "Acquisition de preuves",
        "Analyse de malware",
        "Investigation réseau",
        "Rapport forensique"
      ],
      prerequisites: "Cybersécurité intermédiaire",
      status: "maintenance",
      color: "from-yellow-500 to-orange-600",
      image: "/api/placeholder/600/300"
    },
    {
      id: 6,
      title: "AWS Cloud Architecture",
      description: "Concevez et déployez des architectures cloud scalables sur Amazon Web Services.",
      category: "cloud",
      difficulty: "Intermédiaire",
      duration: "2-3 heures",
      participants: "1,100+",
      tools: ["AWS Console", "CloudFormation", "EC2", "S3", "Lambda"],
      objectives: [
        "Architecture multi-tier",
        "Auto-scaling",
        "Load balancing",
        "Monitoring CloudWatch"
      ],
      prerequisites: "Concepts cloud de base",
      status: "available",
      color: "from-orange-500 to-red-600",
      image: "/api/placeholder/600/300"
    }
  ];

  const filteredLabs = selectedCategory === 'all' 
    ? labs 
    : labs.filter(lab => lab.category === selectedCategory);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'available':
        return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
      case 'maintenance':
        return <ExclamationTriangleIcon className="h-5 w-5 text-yellow-500" />;
      default:
        return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'available':
        return 'Disponible';
      case 'maintenance':
        return 'Maintenance';
      default:
        return 'Disponible';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-6">
            <div className="bg-gradient-to-r from-primary-600 to-secondary-600 p-4 rounded-2xl">
              <BeakerIcon className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Laboratoires Virtuels
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Expérimentez en toute sécurité avec nos environnements virtuels. 
            Pratiquez sur des infrastructures réelles sans risque et développez vos compétences techniques.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12"
        >
          {[
            { label: "Labs Disponibles", value: "25+", icon: BeakerIcon },
            { label: "Heures d'Expérimentation", value: "10K+", icon: ClockIcon },
            { label: "Étudiants Actifs", value: "5K+", icon: UserGroupIcon },
            { label: "Taux de Réussite", value: "94%", icon: CheckCircleIcon }
          ].map((stat, index) => (
            <div key={stat.label} className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="bg-primary-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                <stat.icon className="h-6 w-6 text-primary-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap gap-4 mb-8 justify-center"
        >
          {labCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                selectedCategory === category.id
                  ? 'bg-primary-600 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-primary-50 hover:text-primary-600 border border-gray-200'
              }`}
            >
              <category.icon className="h-5 w-5" />
              <span>{category.name}</span>
            </button>
          ))}
        </motion.div>

        {/* Labs Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {filteredLabs.map((lab, index) => (
            <motion.div
              key={lab.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
            >
              {/* Lab Header */}
              <div className={`h-48 bg-gradient-to-r ${lab.color} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                  <div className="flex items-center space-x-2 bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
                    {getStatusIcon(lab.status)}
                    <span className="text-white text-sm font-medium">
                      {getStatusText(lab.status)}
                    </span>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
                    <span className="text-white text-sm font-medium">{lab.difficulty}</span>
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-2xl font-bold text-white mb-2">{lab.title}</h3>
                  <div className="flex items-center space-x-4 text-white/90 text-sm">
                    <div className="flex items-center space-x-1">
                      <ClockIcon className="h-4 w-4" />
                      <span>{lab.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <UserGroupIcon className="h-4 w-4" />
                      <span>{lab.participants}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Lab Content */}
              <div className="p-6">
                <p className="text-gray-600 mb-6 leading-relaxed">{lab.description}</p>

                {/* Tools */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Outils utilisés :</h4>
                  <div className="flex flex-wrap gap-2">
                    {lab.tools.map((tool, toolIndex) => (
                      <span
                        key={toolIndex}
                        className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Objectives */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Objectifs d'apprentissage :</h4>
                  <ul className="space-y-2">
                    {lab.objectives.slice(0, 3).map((objective, objIndex) => (
                      <li key={objIndex} className="flex items-center space-x-2 text-sm text-gray-600">
                        <CheckCircleIcon className="h-4 w-4 text-green-500 flex-shrink-0" />
                        <span>{objective}</span>
                      </li>
                    ))}
                    {lab.objectives.length > 3 && (
                      <li className="text-sm text-gray-500 ml-6">
                        +{lab.objectives.length - 3} autres objectifs
                      </li>
                    )}
                  </ul>
                </div>

                {/* Prerequisites */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Prérequis :</h4>
                  <p className="text-sm text-gray-600">{lab.prerequisites}</p>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={lab.status === 'maintenance'}
                    className={`flex-1 font-semibold py-3 px-4 rounded-lg shadow-lg transition-all duration-300 flex items-center justify-center space-x-2 ${
                      lab.status === 'maintenance'
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : `bg-gradient-to-r ${lab.color} text-white hover:shadow-xl`
                    }`}
                  >
                    <PlayIcon className="h-5 w-5" />
                    <span>{lab.status === 'maintenance' ? 'En Maintenance' : 'Lancer le Lab'}</span>
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-6 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200 flex items-center space-x-2"
                  >
                    <ComputerDesktopIcon className="h-5 w-5 text-gray-600" />
                    <span className="text-gray-600 font-medium">Aperçu</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Besoin d'un Lab Personnalisé ?
            </h3>
            <p className="text-primary-100 mb-6 max-w-2xl mx-auto">
              Contactez notre équipe pour créer un environnement virtuel adapté à vos besoins spécifiques 
              ou pour organiser des sessions de formation en groupe.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-primary-600 font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors duration-300"
            >
              Demander un Lab Personnalisé
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default VirtualLabs;
