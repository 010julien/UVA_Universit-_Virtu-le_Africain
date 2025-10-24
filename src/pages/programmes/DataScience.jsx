import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ChartBarIcon,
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
  PresentationChartLineIcon,
  EyeIcon,
  CalculatorIcon
} from '@heroicons/react/24/outline';

const DataScience = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const programStats = {
    duration: '9 mois',
    students: '2,100+',
    rating: 4.8,
    level: 'Débutant à Avancé',
    price: '140,000 FCFA',
    certification: 'Microsoft + Google Analytics'
  };

  const curriculum = [
    {
      module: 1,
      title: 'Fondamentaux Data Science',
      duration: '3 semaines',
      topics: [
        'Introduction à la Data Science',
        'Statistiques descriptives et inférentielles',
        'Python pour l\'analyse de données',
        'Pandas, NumPy et environnement Jupyter'
      ]
    },
    {
      module: 2,
      title: 'Exploration et Visualisation',
      duration: '4 semaines',
      topics: [
        'Nettoyage et préparation des données',
        'Analyse exploratoire (EDA)',
        'Matplotlib, Seaborn et Plotly',
        'Storytelling avec les données'
      ]
    },
    {
      module: 3,
      title: 'Machine Learning Appliqué',
      duration: '5 semaines',
      topics: [
        'Algorithmes de classification',
        'Régression et prédiction',
        'Clustering et segmentation',
        'Scikit-learn et évaluation de modèles'
      ]
    },
    {
      module: 4,
      title: 'Big Data et Cloud',
      duration: '3 semaines',
      topics: [
        'Apache Spark et PySpark',
        'Bases de données NoSQL (MongoDB)',
        'Google Cloud Platform / AWS',
        'Pipeline de données automatisés'
      ]
    },
    {
      module: 5,
      title: 'Business Intelligence',
      duration: '3 semaines',
      topics: [
        'Tableau et Power BI',
        'Dashboards interactifs',
        'KPIs et métriques business',
        'Reporting automatisé'
      ]
    },
    {
      module: 6,
      title: 'Projet Capstone',
      duration: '5 semaines',
      topics: [
        'Projet end-to-end complet',
        'Déploiement de modèles',
        'Présentation aux parties prenantes',
        'Portfolio professionnel'
      ]
    }
  ];

  const instructors = [
    {
      name: 'Dr. Aisha Kone',
      title: 'Senior Data Scientist',
      experience: '12+ ans',
      speciality: 'Machine Learning & Statistics',
      certifications: ['Google Analytics', 'Microsoft Azure', 'Tableau Expert'],
      image: '/api/placeholder/150/150'
    },
    {
      name: 'Prof. Jean-Baptiste Ouedraogo',
      title: 'PhD en Statistiques',
      experience: '15+ ans',
      speciality: 'Big Data & Analytics',
      certifications: ['AWS Certified', 'Spark Expert', 'SAS Advanced'],
      image: '/api/placeholder/150/150'
    },
    {
      name: 'Marie Adjei',
      title: 'Business Intelligence Lead',
      experience: '8+ ans',
      speciality: 'BI & Visualization',
      certifications: ['Power BI Expert', 'Tableau Certified', 'Qlik Sense'],
      image: '/api/placeholder/150/150'
    }
  ];

  const careerPaths = [
    {
      title: 'Data Analyst',
      salary: '600,000 - 1,200,000 FCFA/an',
      description: 'Analyse de données business et création de rapports insights',
      skills: ['SQL', 'Excel', 'Tableau', 'Python']
    },
    {
      title: 'Data Scientist',
      salary: '900,000 - 1,800,000 FCFA/an',
      description: 'Développement de modèles prédictifs et machine learning',
      skills: ['Python/R', 'Machine Learning', 'Statistics', 'Deep Learning']
    },
    {
      title: 'Business Intelligence Analyst',
      salary: '700,000 - 1,400,000 FCFA/an',
      description: 'Création de dashboards et analyse de performance business',
      skills: ['Power BI', 'Tableau', 'SQL', 'Data Warehousing']
    },
    {
      title: 'Data Engineer',
      salary: '800,000 - 1,600,000 FCFA/an',
      description: 'Construction de pipelines de données et infrastructure',
      skills: ['Spark', 'Hadoop', 'Cloud Platforms', 'ETL']
    }
  ];

  const projects = [
    {
      name: 'Prédiction Prix Immobilier Abidjan',
      description: 'Modèle ML pour estimer les prix immobiliers en Côte d\'Ivoire',
      tech: ['Python', 'Scikit-learn', 'Pandas', 'Streamlit'],
      impact: '85% de précision, utilisé par 3 agences'
    },
    {
      name: 'Dashboard COVID-19 Afrique',
      description: 'Tableau de bord interactif pour le suivi de la pandémie',
      tech: ['Tableau', 'Python', 'APIs', 'AWS'],
      impact: '50,000+ vues, utilisé par OMS Afrique'
    },
    {
      name: 'Analyse Sentiment Réseaux Sociaux',
      description: 'Analyse des opinions sur les marques africaines',
      tech: ['NLP', 'Twitter API', 'Sentiment Analysis'],
      impact: 'Insights pour 10+ marques africaines'
    }
  ];

  const tools = [
    { name: 'Python', category: 'Langage', level: 'Expert', color: 'bg-blue-100 text-blue-800' },
    { name: 'R', category: 'Langage', level: 'Avancé', color: 'bg-green-100 text-green-800' },
    { name: 'SQL', category: 'Base de données', level: 'Expert', color: 'bg-purple-100 text-purple-800' },
    { name: 'Tableau', category: 'Visualisation', level: 'Avancé', color: 'bg-orange-100 text-orange-800' },
    { name: 'Power BI', category: 'BI', level: 'Avancé', color: 'bg-yellow-100 text-yellow-800' },
    { name: 'Spark', category: 'Big Data', level: 'Intermédiaire', color: 'bg-red-100 text-red-800' }
  ];

  const industries = [
    { name: 'Banque & Finance', description: 'Analyse de risque, détection fraude', icon: '🏦' },
    { name: 'Télécommunications', description: 'Churn analysis, optimisation réseau', icon: '📱' },
    { name: 'E-commerce', description: 'Recommandations, analyse comportement', icon: '🛒' },
    { name: 'Santé', description: 'Épidémiologie, analyse médicale', icon: '🏥' },
    { name: 'Agriculture', description: 'Prédiction rendements, optimisation', icon: '🌾' },
    { name: 'Transport', description: 'Optimisation routes, maintenance prédictive', icon: '🚛' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-900 via-purple-800 to-pink-900 text-white py-20">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-purple-500 p-3 rounded-lg">
                  <ChartBarIcon className="h-8 w-8" />
                </div>
                <span className="bg-purple-500/20 px-4 py-2 rounded-full text-sm font-medium">
                  Programme Complet
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Data Science & Analytics
              </h1>

              <p className="text-xl text-purple-100 mb-8 leading-relaxed">
                Transformez les données en insights business stratégiques. 
                Maîtrisez l'analyse, la visualisation et le machine learning pour l'Afrique.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="text-center">
                  <div className="text-2xl font-bold">{programStats.duration}</div>
                  <div className="text-purple-200 text-sm">Durée</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">{programStats.students}</div>
                  <div className="text-purple-200 text-sm">Étudiants</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">{programStats.rating}/5</div>
                  <div className="text-purple-200 text-sm">Note</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">94%</div>
                  <div className="text-purple-200 text-sm">Emploi</div>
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

                <div className="mt-6 p-4 bg-blue-500/20 rounded-lg border border-blue-400/30">
                  <div className="flex items-center text-blue-300">
                    <PresentationChartLineIcon className="h-5 w-5 mr-2" />
                    <span className="font-medium">Datasets Réels Africains Inclus</span>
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
                      icon: CalculatorIcon,
                      title: 'Statistiques Avancées',
                      description: 'Analyse statistique, tests d\'hypothèses, modélisation'
                    },
                    {
                      icon: BeakerIcon,
                      title: 'Machine Learning',
                      description: 'Algorithmes supervisés, non-supervisés, évaluation'
                    },
                    {
                      icon: PresentationChartLineIcon,
                      title: 'Visualisation',
                      description: 'Dashboards interactifs, storytelling avec données'
                    },
                    {
                      icon: ChartBarIcon,
                      title: 'Business Intelligence',
                      description: 'KPIs, métriques business, reporting automatisé'
                    },
                    {
                      icon: EyeIcon,
                      title: 'Big Data',
                      description: 'Spark, Hadoop, traitement données massives'
                    },
                    {
                      icon: DocumentTextIcon,
                      title: 'Data Mining',
                      description: 'Extraction patterns, clustering, association rules'
                    }
                  ].map((skill, index) => (
                    <motion.div
                      key={skill.title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="card p-6"
                    >
                      <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                        <skill.icon className="h-6 w-6 text-purple-600" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{skill.title}</h3>
                      <p className="text-gray-600">{skill.description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Outils */}
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-8">Stack Technologique</h2>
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
                      <span className={`px-2 py-1 rounded text-xs font-medium ${tool.color}`}>
                        {tool.level}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Industries */}
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-8">Secteurs d'Application</h2>
                <div className="grid md:grid-cols-3 gap-6">
                  {industries.map((industry, index) => (
                    <motion.div
                      key={industry.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="card p-6 text-center"
                    >
                      <div className="text-4xl mb-4">{industry.icon}</div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{industry.name}</h3>
                      <p className="text-gray-600">{industry.description}</p>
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
                          <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium">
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
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Projets Data Science Réels</h2>
              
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
                          <h4 className="font-medium text-gray-900 mb-2">Technologies:</h4>
                          <div className="flex flex-wrap gap-2">
                            {project.tech.map(tech => (
                              <span key={tech} className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">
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
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Nos Experts Data Science</h2>
              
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
                    <p className="text-purple-600 font-medium mb-2">{instructor.title}</p>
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
                      <BriefcaseIcon className="h-8 w-8 text-purple-500" />
                    </div>
                    
                    <p className="text-gray-600 mb-4">{career.description}</p>
                    
                    <div className="space-y-2">
                      <h4 className="font-medium text-gray-900">Compétences clés:</h4>
                      <div className="flex flex-wrap gap-2">
                        {career.skills.map(skill => (
                          <span key={skill} className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-sm">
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
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Prêt à Transformer les Données en Insights ?
            </h2>
            <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
              Rejoignez la révolution data et créez de la valeur à partir des données africaines.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="btn-primary bg-white text-purple-600 hover:bg-gray-100"
              >
                S'inscrire Maintenant
              </Link>
              <button className="btn-outline border-white text-white hover:bg-white hover:text-purple-600">
                Télécharger la Brochure
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default DataScience;
