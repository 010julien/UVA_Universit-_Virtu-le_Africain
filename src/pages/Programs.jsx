import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheckIcon,
  CpuChipIcon,
  CubeIcon,
  ChartBarIcon,
  FunnelIcon,
  MagnifyingGlassIcon,
  ClockIcon,
  UserGroupIcon,
  StarIcon,
  PlayIcon
} from '@heroicons/react/24/outline';

const Programs = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const programs = [
    {
      id: 1,
      title: "Cybersécurité Avancée",
      description: "Formation complète en sécurité informatique, ethical hacking et protection des systèmes d'information.",
      icon: ShieldCheckIcon,
      duration: "12 mois",
      students: "2,500+",
      rating: 4.9,
      level: "Débutant à Expert",
      category: "cybersecurity",
      color: "from-red-500 to-pink-600",
      modules: 15,
      projects: 8,
      price: "Gratuit",
      certification: "Certifié ISO 27001",
      skills: ["Ethical Hacking", "Forensique", "Cryptographie", "Audit Sécurité", "Incident Response"],
      prerequisites: "Connaissances de base en informatique",
      image: "/api/placeholder/400/250"
    },
    {
      id: 2,
      title: "Intelligence Artificielle & Machine Learning",
      description: "Maîtrisez l'IA, le machine learning et développez des solutions innovantes pour l'Afrique.",
      icon: CpuChipIcon,
      duration: "18 mois",
      students: "3,200+",
      rating: 4.8,
      level: "Intermédiaire",
      category: "ai",
      color: "from-blue-500 to-purple-600",
      modules: 20,
      projects: 12,
      price: "50€/mois",
      certification: "Certifié IEEE",
      skills: ["Python", "TensorFlow", "Deep Learning", "NLP", "Computer Vision"],
      prerequisites: "Mathématiques niveau licence, Python recommandé",
      image: "/api/placeholder/400/250"
    },
    {
      id: 3,
      title: "Blockchain & Développement Web3",
      description: "Développez des applications décentralisées et maîtrisez l'écosystème blockchain.",
      icon: CubeIcon,
      duration: "10 mois",
      students: "1,800+",
      rating: 4.7,
      level: "Intermédiaire",
      category: "blockchain",
      color: "from-green-500 to-teal-600",
      modules: 12,
      projects: 6,
      price: "75€/mois",
      certification: "Certifié Ethereum",
      skills: ["Solidity", "Web3.js", "Smart Contracts", "DeFi", "NFT"],
      prerequisites: "Programmation JavaScript, concepts blockchain de base",
      image: "/api/placeholder/400/250"
    },
    {
      id: 4,
      title: "Data Science & Analytics",
      description: "Analysez les données, créez des modèles prédictifs et prenez des décisions data-driven.",
      icon: ChartBarIcon,
      duration: "14 mois",
      students: "2,100+",
      rating: 4.8,
      level: "Débutant à Avancé",
      category: "data",
      color: "from-orange-500 to-red-600",
      modules: 18,
      projects: 10,
      price: "40€/mois",
      certification: "Certifié Microsoft",
      skills: ["Python", "R", "SQL", "Tableau", "Machine Learning"],
      prerequisites: "Mathématiques et statistiques de base",
      image: "/api/placeholder/400/250"
    },
    {
      id: 5,
      title: "Cloud Computing & DevOps",
      description: "Maîtrisez les technologies cloud et les pratiques DevOps pour l'infrastructure moderne.",
      icon: CpuChipIcon,
      duration: "8 mois",
      students: "1,500+",
      rating: 4.6,
      level: "Intermédiaire",
      category: "cloud",
      color: "from-indigo-500 to-blue-600",
      modules: 10,
      projects: 5,
      price: "60€/mois",
      certification: "Certifié AWS",
      skills: ["AWS", "Docker", "Kubernetes", "CI/CD", "Terraform"],
      prerequisites: "Administration système Linux, réseau de base",
      image: "/api/placeholder/400/250"
    },
    {
      id: 6,
      title: "Développement Mobile Avancé",
      description: "Créez des applications mobiles natives et cross-platform pour iOS et Android.",
      icon: CpuChipIcon,
      duration: "6 mois",
      students: "1,200+",
      rating: 4.5,
      level: "Intermédiaire",
      category: "mobile",
      color: "from-purple-500 to-pink-600",
      modules: 8,
      projects: 4,
      price: "45€/mois",
      certification: "Certifié Google",
      skills: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase"],
      prerequisites: "Programmation orientée objet, JavaScript recommandé",
      image: "/api/placeholder/400/250"
    }
  ];

  const filters = [
    { id: 'all', name: 'Tous les programmes', count: programs.length },
    { id: 'cybersecurity', name: 'Cybersécurité', count: programs.filter(p => p.category === 'cybersecurity').length },
    { id: 'ai', name: 'Intelligence Artificielle', count: programs.filter(p => p.category === 'ai').length },
    { id: 'blockchain', name: 'Blockchain', count: programs.filter(p => p.category === 'blockchain').length },
    { id: 'data', name: 'Data Science', count: programs.filter(p => p.category === 'data').length },
    { id: 'cloud', name: 'Cloud & DevOps', count: programs.filter(p => p.category === 'cloud').length },
    { id: 'mobile', name: 'Mobile', count: programs.filter(p => p.category === 'mobile').length }
  ];

  const filteredPrograms = programs.filter(program => {
    const matchesFilter = selectedFilter === 'all' || program.category === selectedFilter;
    const matchesSearch = program.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         program.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         program.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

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
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Nos Programmes de Formation
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez nos programmes complets conçus pour vous préparer aux métiers du futur. 
            Choisissez votre parcours et commencez votre transformation digitale dès aujourd'hui.
          </p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8"
        >
          {/* Search Bar */}
          <div className="relative mb-6">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Rechercher un programme, une compétence..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
            />
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedFilter === filter.id
                    ? 'bg-primary-600 text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-primary-50 hover:text-primary-600 border border-gray-200'
                }`}
              >
                {filter.name} ({filter.count})
              </button>
            ))}
          </div>
        </motion.div>

        {/* Programs Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8"
        >
          {filteredPrograms.map((program, index) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group cursor-pointer"
            >
              {/* Program Image/Icon */}
              <div className={`h-48 bg-gradient-to-r ${program.color} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute top-4 left-4">
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
                    <program.icon className="h-8 w-8 text-white" />
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-1 text-sm font-semibold text-gray-900">
                  {program.price}
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-2xl font-bold text-white mb-2">{program.title}</h3>
                  <div className="flex items-center space-x-4 text-white/90 text-sm">
                    <div className="flex items-center space-x-1">
                      <ClockIcon className="h-4 w-4" />
                      <span>{program.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <UserGroupIcon className="h-4 w-4" />
                      <span>{program.students}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <StarIcon className="h-4 w-4 text-yellow-300" />
                      <span>{program.rating}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Program Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-medium text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
                    {program.level}
                  </span>
                  <span className="text-sm text-gray-500">{program.certification}</span>
                </div>

                <p className="text-gray-600 mb-4 line-clamp-3">{program.description}</p>

                {/* Stats */}
                <div className="flex items-center justify-between mb-4 text-sm text-gray-500">
                  <span>{program.modules} modules</span>
                  <span>{program.projects} projets</span>
                </div>

                {/* Skills */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Compétences clés :</h4>
                  <div className="flex flex-wrap gap-1">
                    {program.skills.slice(0, 3).map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                      >
                        {skill}
                      </span>
                    ))}
                    {program.skills.length > 3 && (
                      <span className="text-xs text-gray-500">+{program.skills.length - 3} autres</span>
                    )}
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex space-x-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`flex-1 bg-gradient-to-r ${program.color} text-white font-semibold py-3 px-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 text-sm`}
                  >
                    S'inscrire
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                  >
                    <PlayIcon className="h-5 w-5 text-gray-600" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* No Results */}
        {filteredPrograms.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="text-gray-400 mb-4">
              <MagnifyingGlassIcon className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Aucun programme trouvé</h3>
            <p className="text-gray-600">Essayez de modifier vos critères de recherche ou filtres.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Programs;
