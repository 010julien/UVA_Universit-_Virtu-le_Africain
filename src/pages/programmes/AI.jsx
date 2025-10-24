import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  CpuChipIcon,
  ClockIcon,
  UserGroupIcon,
  StarIcon,
  CheckCircleIcon,
  PlayIcon,
  DocumentTextIcon,
  AcademicCapIcon,
  BriefcaseIcon,
  CurrencyDollarIcon,
  ArrowRightIcon,
  BeakerIcon,
  ChartBarIcon,
  EyeIcon,
  BoltIcon
} from '@heroicons/react/24/outline';

const AI = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const programStats = {
    duration: '10 mois',
    students: '1,800+',
    rating: 4.8,
    level: 'Intermédiaire à Expert',
    price: '180,000 FCFA',
    certification: 'TensorFlow + Google AI'
  };

  const curriculum = [
    {
      module: 1,
      title: 'Fondamentaux de l\'IA et Machine Learning',
      duration: '3 semaines',
      topics: [
        'Introduction à l\'Intelligence Artificielle',
        'Types d\'apprentissage automatique',
        'Mathématiques pour l\'IA (algèbre, statistiques)',
        'Python pour l\'IA et les bibliothèques'
      ]
    },
    {
      module: 2,
      title: 'Machine Learning Supervisé',
      duration: '4 semaines',
      topics: [
        'Algorithmes de régression',
        'Classification et arbres de décision',
        'Ensemble methods (Random Forest, XGBoost)',
        'Évaluation et validation des modèles'
      ]
    },
    {
      module: 3,
      title: 'Deep Learning et Réseaux de Neurones',
      duration: '5 semaines',
      topics: [
        'Perceptrons et réseaux multicouches',
        'TensorFlow et Keras',
        'Réseaux convolutionnels (CNN)',
        'Réseaux récurrents (RNN, LSTM)'
      ]
    },
    {
      module: 4,
      title: 'Computer Vision',
      duration: '4 semaines',
      topics: [
        'Traitement d\'images avec OpenCV',
        'Détection et reconnaissance d\'objets',
        'Segmentation d\'images',
        'Applications pratiques (reconnaissance faciale)'
      ]
    },
    {
      module: 5,
      title: 'Natural Language Processing',
      duration: '4 semaines',
      topics: [
        'Prétraitement de texte',
        'Modèles de langage (BERT, GPT)',
        'Analyse de sentiment',
        'Chatbots et assistants virtuels'
      ]
    },
    {
      module: 6,
      title: 'IA Éthique et Projet Final',
      duration: '6 semaines',
      topics: [
        'Biais algorithmiques et équité',
        'IA responsable et explicable',
        'Projet capstone complet',
        'Déploiement en production'
      ]
    }
  ];

  const instructors = [
    {
      name: 'Prof. Amina Diallo',
      title: 'PhD en Machine Learning',
      experience: '12+ ans',
      speciality: 'Deep Learning',
      certifications: ['Google AI', 'TensorFlow', 'AWS ML'],
      image: '/api/placeholder/150/150'
    },
    {
      name: 'Dr. Kwame Nkrumah',
      title: 'Chercheur en IA',
      experience: '15+ ans',
      speciality: 'Computer Vision',
      certifications: ['NVIDIA DLI', 'Microsoft AI', 'PyTorch'],
      image: '/api/placeholder/150/150'
    },
    {
      name: 'Sarah Okonkwo',
      title: 'Data Scientist Senior',
      experience: '10+ ans',
      speciality: 'NLP & MLOps',
      certifications: ['Coursera ML', 'Databricks', 'Hugging Face'],
      image: '/api/placeholder/150/150'
    }
  ];

  const careerPaths = [
    {
      title: 'Data Scientist',
      salary: '900,000 - 1,800,000 FCFA/an',
      description: 'Analyse de données complexes et développement de modèles prédictifs',
      skills: ['Python/R', 'Machine Learning', 'Statistics', 'SQL']
    },
    {
      title: 'ML Engineer',
      salary: '1,000,000 - 2,000,000 FCFA/an',
      description: 'Déploiement et maintenance de modèles ML en production',
      skills: ['MLOps', 'Docker', 'Kubernetes', 'Cloud Platforms']
    },
    {
      title: 'AI Research Scientist',
      salary: '1,200,000 - 2,500,000 FCFA/an',
      description: 'Recherche et développement de nouveaux algorithmes d\'IA',
      skills: ['Research', 'Publications', 'Deep Learning', 'Mathematics']
    },
    {
      title: 'Computer Vision Engineer',
      salary: '800,000 - 1,600,000 FCFA/an',
      description: 'Développement d\'applications de vision par ordinateur',
      skills: ['OpenCV', 'CNN', 'Image Processing', 'Edge Computing']
    }
  ];

  const projects = [
    {
      name: 'Système de Diagnostic Médical',
      description: 'IA pour détecter des maladies à partir d\'images médicales',
      tech: ['TensorFlow', 'CNN', 'Medical Imaging'],
      impact: 'Amélioration de 40% de la précision diagnostique'
    },
    {
      name: 'Assistant Virtuel Multilingue',
      description: 'Chatbot intelligent supportant les langues africaines',
      tech: ['NLP', 'Transformers', 'Multi-language'],
      impact: '10,000+ utilisateurs actifs'
    },
    {
      name: 'Prédiction Agricole',
      description: 'Modèle de prédiction des rendements agricoles',
      tech: ['Time Series', 'Satellite Data', 'IoT'],
      impact: 'Augmentation de 25% des rendements'
    }
  ];

  const tools = [
    { name: 'Python', category: 'Langage', level: 'Expert' },
    { name: 'TensorFlow', category: 'Framework', level: 'Avancé' },
    { name: 'PyTorch', category: 'Framework', level: 'Avancé' },
    { name: 'Jupyter', category: 'Environnement', level: 'Expert' },
    { name: 'Docker', category: 'DevOps', level: 'Intermédiaire' },
    { name: 'AWS/GCP', category: 'Cloud', level: 'Avancé' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-purple-900 text-white py-20">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-blue-500 p-3 rounded-lg">
                  <CpuChipIcon className="h-8 w-8" />
                </div>
                <span className="bg-blue-500/20 px-4 py-2 rounded-full text-sm font-medium">
                  Programme Avancé
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Intelligence Artificielle & Machine Learning
              </h1>

              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                Maîtrisez l'IA et le Machine Learning pour créer des solutions innovantes. 
                Formation pratique avec projets réels et certification internationale.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="text-center">
                  <div className="text-2xl font-bold">{programStats.duration}</div>
                  <div className="text-blue-200 text-sm">Durée</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">{programStats.students}</div>
                  <div className="text-blue-200 text-sm">Étudiants</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">{programStats.rating}/5</div>
                  <div className="text-blue-200 text-sm">Note</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">92%</div>
                  <div className="text-blue-200 text-sm">Emploi</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/register"
                  className="btn-primary inline-flex items-center justify-center"
                >
                  S'inscrire Maintenant
                  <ArrowRightIcon className="ml-2 h-5 w-5" />
                </Link>
                <button className="btn-outline inline-flex items-center justify-center">
                  <PlayIcon className="mr-2 h-5 w-5" />
                  Voir la Démo
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
                <h3 className="text-2xl font-bold mb-6">Informations du Programme</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center">
                      <ClockIcon className="h-5 w-5 mr-2" />
                      Durée
                    </span>
                    <span className="font-semibold">{programStats.duration}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="flex items-center">
                      <AcademicCapIcon className="h-5 w-5 mr-2" />
                      Niveau
                    </span>
                    <span className="font-semibold">{programStats.level}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="flex items-center">
                      <CurrencyDollarIcon className="h-5 w-5 mr-2" />
                      Prix
                    </span>
                    <span className="font-semibold">{programStats.price}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="flex items-center">
                      <CheckCircleIcon className="h-5 w-5 mr-2" />
                      Certification
                    </span>
                    <span className="font-semibold">{programStats.certification}</span>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-green-500/20 rounded-lg border border-green-400/30">
                  <div className="flex items-center text-green-300">
                    <CheckCircleIcon className="h-5 w-5 mr-2" />
                    <span className="font-medium">Accès GPU Cloud Inclus</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="bg-white shadow-sm sticky top-0 z-40">
        <div className="container-custom">
          <nav className="flex space-x-8 overflow-x-auto py-4">
            {[
              { id: 'overview', label: 'Vue d\'ensemble' },
              { id: 'curriculum', label: 'Programme' },
              { id: 'projects', label: 'Projets' },
              { id: 'instructors', label: 'Instructeurs' },
              { id: 'careers', label: 'Carrières' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`nav-link whitespace-nowrap ${
                  activeTab === tab.id ? 'active' : ''
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-16">
        <div className="container-custom">
          {activeTab === 'overview' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-12"
            >
              {/* Compétences */}
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-8">Compétences Développées</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    {
                      icon: BeakerIcon,
                      title: 'Machine Learning',
                      description: 'Algorithmes supervisés et non-supervisés, feature engineering'
                    },
                    {
                      icon: BoltIcon,
                      title: 'Deep Learning',
                      description: 'Réseaux de neurones, CNN, RNN avec TensorFlow/PyTorch'
                    },
                    {
                      icon: EyeIcon,
                      title: 'Computer Vision',
                      description: 'Traitement d\'images, détection d\'objets, reconnaissance'
                    },
                    {
                      icon: DocumentTextIcon,
                      title: 'NLP',
                      description: 'Traitement du langage naturel, chatbots, analyse de sentiment'
                    },
                    {
                      icon: ChartBarIcon,
                      title: 'Data Science',
                      description: 'Analyse exploratoire, visualisation, statistiques avancées'
                    },
                    {
                      icon: CpuChipIcon,
                      title: 'MLOps',
                      description: 'Déploiement, monitoring et maintenance des modèles ML'
                    }
                  ].map((skill, index) => (
                    <motion.div
                      key={skill.title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="card p-6"
                    >
                      <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                        <skill.icon className="h-6 w-6 text-blue-600" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{skill.title}</h3>
                      <p className="text-gray-600">{skill.description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Outils et Technologies */}
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-8">Outils et Technologies</h2>
                <div className="grid md:grid-cols-3 gap-6">
                  {tools.map((tool, index) => (
                    <motion.div
                      key={tool.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="card p-4 flex items-center justify-between"
                    >
                      <div>
                        <h3 className="font-semibold text-gray-900">{tool.name}</h3>
                        <p className="text-sm text-gray-600">{tool.category}</p>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        tool.level === 'Expert' ? 'bg-green-100 text-green-800' :
                        tool.level === 'Avancé' ? 'bg-blue-100 text-blue-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {tool.level}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'curriculum' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Programme Détaillé</h2>
              
              <div className="space-y-6">
                {curriculum.map((module, index) => (
                  <motion.div
                    key={module.module}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="card p-6"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                            Module {module.module}
                          </span>
                          <span className="text-gray-500 text-sm">{module.duration}</span>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900">{module.title}</h3>
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      {module.topics.map((topic, topicIndex) => (
                        <div key={topicIndex} className="flex items-center space-x-2">
                          <CheckCircleIcon className="h-4 w-4 text-green-500 flex-shrink-0" />
                          <span className="text-gray-700">{topic}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'projects' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Projets Réels</h2>
              
              <div className="grid md:grid-cols-1 gap-8">
                {projects.map((project, index) => (
                  <motion.div
                    key={project.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="card p-8"
                  >
                    <div className="grid md:grid-cols-3 gap-6">
                      <div className="md:col-span-2">
                        <h3 className="text-2xl font-semibold text-gray-900 mb-3">{project.name}</h3>
                        <p className="text-gray-600 mb-4">{project.description}</p>
                        
                        <div className="mb-4">
                          <h4 className="font-medium text-gray-900 mb-2">Technologies utilisées:</h4>
                          <div className="flex flex-wrap gap-2">
                            {project.tech.map(tech => (
                              <span key={tech} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-green-50 p-4 rounded-lg">
                        <h4 className="font-medium text-green-900 mb-2">Impact:</h4>
                        <p className="text-green-700">{project.impact}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'instructors' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Nos Instructeurs Experts</h2>
              
              <div className="grid md:grid-cols-3 gap-8">
                {instructors.map((instructor, index) => (
                  <motion.div
                    key={instructor.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="card p-6 text-center"
                  >
                    <img
                      src={instructor.image}
                      alt={instructor.name}
                      className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                    />
                    <h3 className="text-xl font-semibold text-gray-900 mb-1">{instructor.name}</h3>
                    <p className="text-blue-600 font-medium mb-2">{instructor.title}</p>
                    <p className="text-gray-600 mb-4">{instructor.experience} d'expérience</p>
                    <p className="text-sm text-gray-700 mb-4">Spécialité: {instructor.speciality}</p>
                    
                    <div className="flex flex-wrap justify-center gap-2">
                      {instructor.certifications.map(cert => (
                        <span key={cert} className="bg-gray-100 px-2 py-1 rounded text-xs font-medium">
                          {cert}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'careers' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Opportunités de Carrière</h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                {careerPaths.map((career, index) => (
                  <motion.div
                    key={career.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="card p-6"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-1">{career.title}</h3>
                        <p className="text-green-600 font-semibold">{career.salary}</p>
                      </div>
                      <BriefcaseIcon className="h-8 w-8 text-blue-500" />
                    </div>
                    
                    <p className="text-gray-600 mb-4">{career.description}</p>
                    
                    <div className="space-y-2">
                      <h4 className="font-medium text-gray-900">Compétences clés:</h4>
                      <div className="flex flex-wrap gap-2">
                        {career.skills.map(skill => (
                          <span key={skill} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Prêt à Maîtriser l'Intelligence Artificielle ?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Rejoignez la révolution de l'IA et créez les solutions technologiques de demain.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="btn-primary bg-white text-blue-600 hover:bg-gray-100"
              >
                S'inscrire Maintenant
              </Link>
              <button className="btn-outline border-white text-white hover:bg-white hover:text-blue-600">
                Télécharger la Brochure
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AI;
