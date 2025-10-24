import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BeakerIcon,
  ComputerDesktopIcon,
  ShieldCheckIcon,
  CpuChipIcon,
  CubeTransparentIcon,
  PlayIcon,
  ClockIcon,
  UserGroupIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  EyeIcon,
  XMarkIcon,
  StarIcon,
  ExclamationTriangleIcon,
  ArrowDownTrayIcon,
  HeartIcon,
  ShareIcon
} from '@heroicons/react/24/outline';

const Laboratoires = () => {
  const [activeTab, setActiveTab] = useState('cybersecurity');
  const [selectedLab, setSelectedLab] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const labs = {
    cybersecurity: [
      {
        id: 1,
        title: "Lab Penetration Testing",
        description: "Environnement sécurisé pour apprendre les techniques d'ethical hacking",
        duration: "2-4 heures",
        difficulty: "Intermédiaire",
        participants: "1,250+",
        rating: 4.8,
        status: "available",
        tools: ["Kali Linux", "Metasploit", "Nmap", "Wireshark", "Burp Suite", "John the Ripper"],
        objectives: [
          "Identifier les vulnérabilités système",
          "Exploiter les failles de sécurité",
          "Rédiger un rapport de pentest",
          "Proposer des mesures correctives"
        ],
        prerequisites: [
          "Bases Linux/Unix",
          "Concepts réseaux TCP/IP",
          "Notions de sécurité informatique"
        ],
        detailedDescription: "Ce laboratoire vous plonge dans l'univers de l'ethical hacking avec des environnements réalistes. Vous apprendrez à identifier, exploiter et documenter les vulnérabilités de sécurité dans un cadre légal et éthique. Le lab inclut des machines virtuelles vulnérables, des outils professionnels et des scénarios basés sur des cas réels.",
        learningOutcomes: [
          "Maîtriser les outils de reconnaissance et d'énumération",
          "Exploiter les vulnérabilités web et système",
          "Comprendre les techniques de post-exploitation",
          "Rédiger des rapports professionnels de pentest"
        ],
        image: "/api/placeholder/400/250"
      },
      {
        id: 2,
        title: "Lab Forensic Numérique",
        description: "Investigation numérique et analyse de preuves digitales",
        duration: "3-5 heures",
        difficulty: "Avancé",
        participants: "890+",
        tools: ["Autopsy", "Volatility", "FTK Imager", "Sleuth Kit"],
        objectives: [
          "Analyser des images disque",
          "Récupérer des données supprimées",
          "Tracer les activités malveillantes",
          "Constituer un dossier de preuves"
        ],
        image: "/api/placeholder/400/250"
      }
    ],
    ai: [
      {
        id: 3,
        title: "Lab Machine Learning",
        description: "Développement et entraînement de modèles d'apprentissage automatique",
        duration: "2-3 heures",
        difficulty: "Intermédiaire",
        participants: "2,100+",
        tools: ["Python", "TensorFlow", "Scikit-learn", "Jupyter"],
        objectives: [
          "Créer des modèles prédictifs",
          "Optimiser les hyperparamètres",
          "Évaluer les performances",
          "Déployer en production"
        ],
        image: "/api/placeholder/400/250"
      },
      {
        id: 4,
        title: "Lab Computer Vision",
        description: "Traitement d'images et reconnaissance visuelle par IA",
        duration: "3-4 heures",
        difficulty: "Avancé",
        participants: "1,650+",
        tools: ["OpenCV", "PyTorch", "YOLO", "CNN"],
        objectives: [
          "Détecter des objets en temps réel",
          "Classifier des images",
          "Segmenter des régions d'intérêt",
          "Créer des filtres intelligents"
        ],
        image: "/api/placeholder/400/250"
      }
    ],
    blockchain: [
      {
        id: 5,
        title: "Lab Smart Contracts",
        description: "Développement et déploiement de contrats intelligents",
        duration: "2-4 heures",
        difficulty: "Intermédiaire",
        participants: "980+",
        tools: ["Solidity", "Remix", "Truffle", "Ganache"],
        objectives: [
          "Écrire des smart contracts",
          "Tester la sécurité du code",
          "Déployer sur testnet",
          "Interagir avec les contrats"
        ],
        image: "/api/placeholder/400/250"
      },
      {
        id: 6,
        title: "Lab DeFi Development",
        description: "Création d'applications financières décentralisées",
        duration: "4-6 heures",
        difficulty: "Expert",
        participants: "720+",
        tools: ["Web3.js", "Uniswap", "Compound", "Aave"],
        objectives: [
          "Créer des pools de liquidité",
          "Implémenter le yield farming",
          "Développer des DEX",
          "Gérer les protocoles de prêt"
        ],
        image: "/api/placeholder/400/250"
      }
    ]
  };

  const tabCategories = [
    { id: 'cybersecurity', name: 'Cybersécurité', icon: ShieldCheckIcon, color: 'text-red-600' },
    { id: 'ai', name: 'Intelligence Artificielle', icon: CpuChipIcon, color: 'text-blue-600' },
    { id: 'blockchain', name: 'Blockchain', icon: CubeTransparentIcon, color: 'text-green-600' }
  ];

  const features = [
    {
      icon: ComputerDesktopIcon,
      title: "Environnements Réalistes",
      description: "Simulations fidèles aux conditions professionnelles"
    },
    {
      icon: BeakerIcon,
      title: "Expérimentation Libre",
      description: "Testez vos idées sans risque ni limitation"
    },
    {
      icon: UserGroupIcon,
      title: "Collaboration",
      description: "Travaillez en équipe sur des projets complexes"
    },
    {
      icon: CheckCircleIcon,
      title: "Validation Automatique",
      description: "Feedback instantané sur vos réalisations"
    }
  ];

  // Fonctions de gestion des modals
  const openLabModal = (lab) => {
    setSelectedLab(lab);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedLab(null);
  };

  const startLab = (lab) => {
    if (lab.status === 'available') {
      alert(`🚀 Lancement du laboratoire "${lab.title}"...\n\n✅ Environnement virtuel en cours de préparation\n⏱️ Temps estimé: 30 secondes\n\nVous allez être redirigé vers l'interface du lab.`);
      // Ici on pourrait rediriger vers l'environnement réel
      // window.open(`/lab-environment/${lab.id}`, '_blank');
    } else {
      alert(`❌ Le laboratoire "${lab.title}" n'est pas disponible actuellement.\n\nStatut: ${lab.status === 'maintenance' ? 'En maintenance' : 'Complet'}`);
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Débutant': return 'bg-green-100 text-green-800';
      case 'Intermédiaire': return 'bg-yellow-100 text-yellow-800';
      case 'Avancé': return 'bg-orange-100 text-orange-800';
      case 'Expert': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'available': return 'bg-green-100 text-green-800';
      case 'maintenance': return 'bg-orange-100 text-orange-800';
      case 'full': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'available': return 'Disponible';
      case 'maintenance': return 'Maintenance';
      case 'full': return 'Complet';
      default: return 'Inconnu';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-800 text-white py-20">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="flex justify-center mb-6">
              <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md">
                <BeakerIcon className="h-16 w-16" />
              </div>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Laboratoires Virtuels
            </h1>
            
            <p className="text-xl md:text-2xl text-purple-100 mb-8 max-w-4xl mx-auto leading-relaxed">
              Expérimentez avec les dernières technologies dans nos environnements virtuels sécurisés. 
              Accès 24/7 à des labs de pointe en cybersécurité, IA, blockchain et data science.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold">50+</div>
                <div className="text-purple-200">Laboratoires</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">24/7</div>
                <div className="text-purple-200">Accès</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">5,000+</div>
                <div className="text-purple-200">Étudiants</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">98%</div>
                <div className="text-purple-200">Satisfaction</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Labs Section */}
      <section className="py-20">
        <div className="container-custom">
          {/* Tab Navigation */}
          <div className="flex flex-wrap justify-center mb-12">
            {tabCategories.map((category) => (
              <motion.button
                key={category.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(category.id)}
                className={`flex items-center space-x-2 px-6 py-3 mx-2 mb-4 rounded-lg font-medium transition-all duration-300 ${
                  activeTab === category.id
                    ? 'bg-purple-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
                }`}
              >
                <category.icon className={`h-5 w-5 ${activeTab === category.id ? 'text-white' : category.color}`} />
                <span>{category.name}</span>
              </motion.button>
            ))}
          </div>

          {/* Labs Grid */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            {labs[activeTab].map((lab, index) => (
              <motion.div
                key={lab.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300"
              >
                <div className="h-48 bg-gradient-to-r from-gray-400 to-gray-600 relative">
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="bg-white/20 backdrop-blur-sm rounded-full p-4 hover:bg-white/30 transition-all duration-300"
                    >
                      <PlayIcon className="h-8 w-8 text-white" />
                    </motion.button>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      lab.difficulty === 'Débutant' ? 'bg-green-100 text-green-800' :
                      lab.difficulty === 'Intermédiaire' ? 'bg-yellow-100 text-yellow-800' :
                      lab.difficulty === 'Avancé' ? 'bg-orange-100 text-orange-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {lab.difficulty}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{lab.title}</h3>
                  <p className="text-gray-600 mb-4">{lab.description}</p>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center space-x-2">
                      <ClockIcon className="h-5 w-5 text-gray-400" />
                      <span className="text-sm text-gray-600">{lab.duration}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <UserGroupIcon className="h-5 w-5 text-gray-400" />
                      <span className="text-sm text-gray-600">{lab.participants} participants</span>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Outils utilisés :</h4>
                    <div className="flex flex-wrap gap-2">
                      {lab.tools.map((tool, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-xs font-medium"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Objectifs :</h4>
                    <ul className="space-y-2">
                      {lab.objectives.map((objective, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <CheckCircleIcon className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-600">{objective}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => openLabModal(lab)}
                      className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors duration-200 flex items-center justify-center space-x-2"
                      title="Voir les détails"
                    >
                      <EyeIcon className="h-4 w-4" />
                      <span>Détails</span>
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => startLab(lab)}
                      disabled={lab.status !== 'available'}
                      className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all duration-300 flex items-center justify-center space-x-2 ${
                        lab.status === 'available'
                          ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      <PlayIcon className="h-4 w-4" />
                      <span>{lab.status === 'available' ? 'Lancer' : 'Indisponible'}</span>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Prêt à expérimenter ?
            </h2>
            <p className="text-xl text-purple-100 mb-8">
              Accédez à tous nos laboratoires virtuels et développez vos compétences pratiques.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-purple-600 font-bold py-4 px-8 rounded-lg hover:shadow-lg transition-all duration-300"
            >
              Commencer Maintenant
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Modal détaillé du laboratoire */}
      {isModalOpen && selectedLab && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto"
          >
            {/* Header du modal */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-4">
                <div className="bg-purple-100 p-3 rounded-lg">
                  <BeakerIcon className="h-8 w-8 text-purple-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{selectedLab.title}</h2>
                  <div className="flex items-center space-x-4 mt-1">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getDifficultyColor(selectedLab.difficulty)}`}>
                      {selectedLab.difficulty}
                    </span>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(selectedLab.status)}`}>
                      {getStatusText(selectedLab.status)}
                    </span>
                    <div className="flex items-center space-x-1">
                      <StarIcon className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium">{selectedLab.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
              <button
                onClick={closeModal}
                className="text-gray-400 hover:text-gray-600 p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>

            {/* Contenu du modal */}
            <div className="p-6">
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Colonne principale */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Description détaillée */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Description du Laboratoire</h3>
                    <p className="text-gray-700 leading-relaxed">
                      {selectedLab.detailedDescription || selectedLab.description}
                    </p>
                  </div>

                  {/* Objectifs d'apprentissage */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Objectifs d'Apprentissage</h3>
                    <ul className="space-y-2">
                      {(selectedLab.learningOutcomes || selectedLab.objectives).map((outcome, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <CheckCircleIcon className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Prérequis */}
                  {selectedLab.prerequisites && (
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Prérequis</h3>
                      <ul className="space-y-2">
                        {selectedLab.prerequisites.map((prereq, idx) => (
                          <li key={idx} className="flex items-start space-x-2">
                            <ExclamationTriangleIcon className="h-5 w-5 text-yellow-500 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700">{prereq}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Outils et Technologies */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Outils et Technologies</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                      {selectedLab.tools.map((tool, idx) => (
                        <div key={idx} className="bg-purple-100 text-purple-800 px-3 py-2 rounded-lg text-center text-sm font-medium">
                          {tool}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                  {/* Informations du lab */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-3">Informations</h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Durée :</span>
                        <span className="font-medium">{selectedLab.duration}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Participants :</span>
                        <span className="font-medium">{selectedLab.participants}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Note :</span>
                        <div className="flex items-center space-x-1">
                          <StarIcon className="h-4 w-4 text-yellow-400 fill-current" />
                          <span className="font-medium">{selectedLab.rating}/5</span>
                        </div>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Statut :</span>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(selectedLab.status)}`}>
                          {getStatusText(selectedLab.status)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="space-y-3">
                    <button
                      onClick={() => {
                        startLab(selectedLab);
                        closeModal();
                      }}
                      disabled={selectedLab.status !== 'available'}
                      className={`w-full py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2 ${
                        selectedLab.status === 'available'
                          ? 'bg-purple-600 text-white hover:bg-purple-700'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      <PlayIcon className="h-5 w-5" />
                      <span>{selectedLab.status === 'available' ? 'Lancer le Lab' : 'Indisponible'}</span>
                    </button>

                    <button
                      onClick={() => alert('📋 Lab ajouté à vos favoris !')}
                      className="w-full bg-red-50 text-red-600 py-3 px-4 rounded-lg font-medium hover:bg-red-100 transition-colors flex items-center justify-center space-x-2"
                    >
                      <HeartIcon className="h-5 w-5" />
                      <span>Ajouter aux favoris</span>
                    </button>

                    <button
                      onClick={() => alert('🔗 Lien du lab copié dans le presse-papiers !')}
                      className="w-full bg-gray-50 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2"
                    >
                      <ShareIcon className="h-5 w-5" />
                      <span>Partager</span>
                    </button>
                  </div>

                  {/* Conseils */}
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-blue-900 mb-2">💡 Conseils</h4>
                    <ul className="text-sm text-blue-700 space-y-1">
                      <li>• Prenez des notes pendant le lab</li>
                      <li>• Sauvegardez vos configurations</li>
                      <li>• N'hésitez pas à expérimenter</li>
                      <li>• Consultez la documentation</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Laboratoires;
