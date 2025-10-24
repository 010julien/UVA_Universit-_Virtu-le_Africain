import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpenIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  DocumentTextIcon,
  VideoCameraIcon,
  SpeakerWaveIcon,
  PhotoIcon,
  StarIcon,
  EyeIcon,
  ArrowDownTrayIcon,
  HeartIcon,
  ShareIcon
} from '@heroicons/react/24/outline';

const Bibliotheque = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedResource, setSelectedResource] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const categories = [
    { id: 'all', name: 'Toutes les catégories', count: 1250 },
    { id: 'cybersecurity', name: 'Cybersécurité', count: 320 },
    { id: 'ai', name: 'Intelligence Artificielle', count: 280 },
    { id: 'blockchain', name: 'Blockchain', count: 190 },
    { id: 'data-science', name: 'Data Science', count: 240 },
    { id: 'programming', name: 'Programmation', count: 220 }
  ];

  const resourceTypes = [
    { id: 'all', name: 'Tous types', icon: BookOpenIcon },
    { id: 'book', name: 'Livres', icon: BookOpenIcon },
    { id: 'video', name: 'Vidéos', icon: VideoCameraIcon },
    { id: 'audio', name: 'Podcasts', icon: SpeakerWaveIcon },
    { id: 'document', name: 'Documents', icon: DocumentTextIcon },
    { id: 'image', name: 'Infographies', icon: PhotoIcon }
  ];

  const featuredResources = [
    {
      id: 1,
      title: "Guide Complet de la Cybersécurité",
      author: "Dr. Amina Kone",
      category: "cybersecurity",
      type: "book",
      description: "Manuel exhaustif couvrant tous les aspects de la sécurité informatique moderne",
      rating: 4.9,
      views: 15420,
      downloads: 8950,
      duration: "450 pages",
      level: "Intermédiaire",
      tags: ["Sécurité", "Ethical Hacking", "Cryptographie"],
      thumbnail: "/api/placeholder/300/400",
      featured: true
    },
    {
      id: 2,
      title: "Machine Learning pour Débutants",
      author: "Prof. Kwame Asante",
      category: "ai",
      type: "video",
      description: "Série de vidéos pour comprendre les bases du machine learning",
      rating: 4.8,
      views: 23100,
      downloads: 12300,
      duration: "12h 30min",
      level: "Débutant",
      tags: ["ML", "Python", "Algorithmes"],
      thumbnail: "/api/placeholder/300/400",
      featured: true
    },
    {
      id: 3,
      title: "Blockchain et Cryptomonnaies",
      author: "Dr. Fatou Diallo",
      category: "blockchain",
      type: "book",
      description: "Comprendre la technologie blockchain et ses applications",
      rating: 4.7,
      views: 18750,
      downloads: 9800,
      duration: "320 pages",
      level: "Intermédiaire",
      tags: ["Bitcoin", "Ethereum", "Smart Contracts"],
      thumbnail: "/api/placeholder/300/400",
      featured: true
    },
    {
      id: 4,
      title: "Data Science avec Python",
      author: "Ing. Samuel Okoye",
      category: "data-science",
      type: "document",
      description: "Cours pratique sur l'analyse de données avec Python",
      rating: 4.8,
      views: 19200,
      downloads: 11500,
      duration: "180 pages",
      level: "Intermédiaire",
      tags: ["Python", "Pandas", "Visualisation"],
      thumbnail: "/api/placeholder/300/400",
      featured: false
    },
    {
      id: 5,
      title: "Podcast Tech Africaine",
      author: "Équipe UVA",
      category: "programming",
      type: "audio",
      description: "Discussions sur les innovations technologiques en Afrique",
      rating: 4.6,
      views: 8900,
      downloads: 5600,
      duration: "45min/épisode",
      level: "Tous niveaux",
      tags: ["Innovation", "Startups", "Tech"],
      thumbnail: "/api/placeholder/300/400",
      featured: false
    },
    {
      id: 6,
      title: "Infographie: IA en Afrique",
      author: "Design Team UVA",
      category: "ai",
      type: "image",
      description: "Visualisation des tendances de l'IA sur le continent africain",
      rating: 4.5,
      views: 12400,
      downloads: 7800,
      duration: "1 page",
      level: "Tous niveaux",
      tags: ["Statistiques", "Tendances", "Afrique"],
      thumbnail: "/api/placeholder/300/400",
      featured: false
    }
  ];

  // Données complètes des ressources
  const resources = [
    {
      id: 1,
      title: "Guide Complet de la Cybersécurité",
      author: "Dr. Amina Kone",
      category: "cybersecurity",
      type: "book",
      description: "Manuel exhaustif couvrant tous les aspects de la sécurité informatique moderne",
      rating: 4.9,
      views: 15420,
      downloads: 8950,
      duration: "450 pages",
      level: "Intermédiaire",
      tags: ["Sécurité", "Ethical Hacking", "Cryptographie"],
      thumbnail: "/api/placeholder/300/400",
      featured: true
    },
    {
      id: 2,
      title: "Machine Learning avec Python",
      author: "Prof. Jean Ouedraogo",
      category: "ai",
      type: "video",
      description: "Série de cours vidéo sur l'apprentissage automatique avec des exemples pratiques",
      rating: 4.8,
      views: 22100,
      downloads: 12300,
      duration: "8h 30min",
      level: "Débutant",
      tags: ["Python", "ML", "Algorithmes"],
      thumbnail: "/api/placeholder/300/400",
      featured: true
    },
    {
      id: 3,
      title: "Smart Contracts sur Ethereum",
      author: "Alex Mensah",
      category: "blockchain",
      type: "course",
      description: "Formation complète sur le développement de contrats intelligents",
      rating: 4.7,
      views: 8900,
      downloads: 5200,
      duration: "6 semaines",
      level: "Avancé",
      tags: ["Solidity", "Ethereum", "DeFi"],
      thumbnail: "/api/placeholder/300/400",
      featured: false
    },
    {
      id: 4,
      title: "Analyse de Données avec R",
      author: "Dr. Sarah Adjei",
      category: "data-science",
      type: "book",
      description: "Guide pratique pour l'analyse statistique et la visualisation de données",
      rating: 4.6,
      views: 11200,
      downloads: 6800,
      duration: "320 pages",
      level: "Intermédiaire",
      tags: ["R", "Statistiques", "Visualisation"],
      thumbnail: "/api/placeholder/300/400",
      featured: false
    },
    {
      id: 5,
      title: "Sécurité des Réseaux WiFi",
      author: "Ibrahim Diallo",
      category: "cybersecurity",
      type: "video",
      description: "Techniques de sécurisation et d'audit des réseaux sans fil",
      rating: 4.5,
      views: 9500,
      downloads: 4200,
      duration: "3h 45min",
      level: "Avancé",
      tags: ["WiFi", "Audit", "Sécurité Réseau"],
      thumbnail: "/api/placeholder/300/400",
      featured: false
    },
    {
      id: 6,
      title: "Introduction à l'IA",
      author: "Prof. Marie Kouassi",
      category: "ai",
      type: "course",
      description: "Cours d'introduction aux concepts fondamentaux de l'intelligence artificielle",
      rating: 4.9,
      views: 18700,
      downloads: 11500,
      duration: "4 semaines",
      level: "Débutant",
      tags: ["IA", "Concepts", "Introduction"],
      thumbnail: "/api/placeholder/300/400",
      featured: true
    },
    {
      id: 7,
      title: "DeFi et Finance Décentralisée",
      author: "David Osei",
      category: "blockchain",
      type: "book",
      description: "Exploration complète de l'écosystème DeFi et ses applications",
      rating: 4.4,
      views: 7300,
      downloads: 3900,
      duration: "280 pages",
      level: "Intermédiaire",
      tags: ["DeFi", "Finance", "Protocoles"],
      thumbnail: "/api/placeholder/300/400",
      featured: false
    },
    {
      id: 8,
      title: "Big Data avec Apache Spark",
      author: "Fatou Sall",
      category: "data-science",
      type: "video",
      description: "Traitement de données massives avec Spark et PySpark",
      rating: 4.7,
      views: 13400,
      downloads: 7600,
      duration: "12h 15min",
      level: "Avancé",
      tags: ["Spark", "Big Data", "PySpark"],
      thumbnail: "/api/placeholder/300/400",
      featured: false
    },
    {
      id: 9,
      title: "Programmation JavaScript Moderne",
      author: "Ahmed Traoré",
      category: "programming",
      type: "course",
      description: "Maîtrisez ES6+, React et les frameworks modernes",
      rating: 4.8,
      views: 25600,
      downloads: 15200,
      duration: "10 semaines",
      level: "Intermédiaire",
      tags: ["JavaScript", "React", "ES6"],
      thumbnail: "/api/placeholder/300/400",
      featured: true
    },
    {
      id: 10,
      title: "Forensique Numérique Avancée",
      author: "Dr. Kofi Asante",
      category: "cybersecurity",
      type: "book",
      description: "Techniques avancées d'investigation numérique et d'analyse forensique",
      rating: 4.6,
      views: 6800,
      downloads: 3400,
      duration: "380 pages",
      level: "Expert",
      tags: ["Forensique", "Investigation", "Preuves"],
      thumbnail: "/api/placeholder/300/400",
      featured: false
    },
    {
      id: 11,
      title: "Deep Learning avec TensorFlow",
      author: "Dr. Aisha Kone",
      category: "ai",
      type: "video",
      description: "Formation approfondie sur les réseaux de neurones profonds",
      rating: 4.9,
      views: 19200,
      downloads: 10800,
      duration: "15h 30min",
      level: "Avancé",
      tags: ["Deep Learning", "TensorFlow", "Neural Networks"],
      thumbnail: "/api/placeholder/300/400",
      featured: true
    },
    {
      id: 12,
      title: "Statistiques pour l'Afrique",
      author: "Prof. Kwame Nkrumah",
      category: "data-science",
      type: "document",
      description: "Rapport statistique sur les tendances technologiques en Afrique",
      rating: 4.3,
      views: 12400,
      downloads: 7800,
      duration: "1 page",
      level: "Tous niveaux",
      tags: ["Statistiques", "Tendances", "Afrique"],
      thumbnail: "/api/placeholder/300/400",
      featured: false
    }
  ];

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
    const matchesType = selectedType === 'all' || resource.type === selectedType;
    
    return matchesSearch && matchesCategory && matchesType;
  });

  const openResourceModal = (resource) => {
    setSelectedResource(resource);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedResource(null);
  };

  const downloadResource = (resource) => {
    // Simulation du téléchargement
    alert(`Téléchargement de "${resource.title}" en cours...`);
    // Ici on pourrait implémenter le vrai téléchargement
  };

  const shareResource = (resource) => {
    // Simulation du partage
    if (navigator.share) {
      navigator.share({
        title: resource.title,
        text: resource.description,
        url: window.location.href
      });
    } else {
      // Fallback pour les navigateurs qui ne supportent pas l'API Web Share
      navigator.clipboard.writeText(window.location.href);
      alert('Lien copié dans le presse-papiers !');
    }
  };

  const addToFavorites = (resource) => {
    // Simulation d'ajout aux favoris
    alert(`"${resource.title}" ajouté aux favoris !`);
  };

  const getTypeIcon = (type) => {
    const typeObj = resourceTypes.find(t => t.id === type);
    return typeObj ? typeObj.icon : BookOpenIcon;
  };

  const getLevelColor = (level) => {
    switch (level) {
      case 'Débutant': return 'bg-green-100 text-green-800';
      case 'Intermédiaire': return 'bg-yellow-100 text-yellow-800';
      case 'Avancé': return 'bg-orange-100 text-orange-800';
      case 'Expert': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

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
              Bibliothèque Numérique
            </h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto mb-12">
              Accédez à plus de 1,250 ressources éducatives de qualité : livres, vidéos, 
              podcasts et documents de recherche dans tous les domaines technologiques.
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 h-6 w-6 text-gray-400" />
                <input
                  type="text"
                  placeholder="Rechercher des ressources..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-full text-lg border-0 focus:ring-2 focus:ring-white/50 shadow-xl"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-6">
            {/* Category Filter */}
            <div className="flex items-center space-x-4">
              <FunnelIcon className="h-5 w-5 text-gray-500" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name} ({category.count})
                  </option>
                ))}
              </select>
            </div>

            {/* Type Filter */}
            <div className="flex flex-wrap gap-2">
              {resourceTypes.map(type => (
                <motion.button
                  key={type.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedType(type.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                    selectedType === type.id
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <type.icon className="h-4 w-4" />
                  <span>{type.name}</span>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              {filteredResources.length} ressource{filteredResources.length > 1 ? 's' : ''} trouvée{filteredResources.length > 1 ? 's' : ''}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredResources.map((resource, index) => {
              const TypeIcon = getTypeIcon(resource.type);
              
              return (
                <motion.div
                  key={resource.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
                >
                  {/* Thumbnail */}
                  <div className="relative h-48 bg-gradient-to-r from-primary-400 to-secondary-400">
                    {resource.featured && (
                      <div className="absolute top-4 left-4 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-bold">
                        ⭐ Recommandé
                      </div>
                    )}
                    <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-lg p-2">
                      <TypeIcon className="h-6 w-6 text-white" />
                    </div>
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="bg-white/20 backdrop-blur-sm rounded-full p-3 hover:bg-white/30 transition-all duration-300"
                      >
                        <EyeIcon className="h-6 w-6 text-white" />
                      </motion.button>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-lg font-bold text-gray-900 line-clamp-2 flex-1">
                        {resource.title}
                      </h3>
                      <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(resource.level)}`}>
                        {resource.level}
                      </span>
                    </div>

                    <p className="text-sm text-primary-600 font-medium mb-2">{resource.author}</p>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{resource.description}</p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mb-4">
                      {resource.tags.slice(0, 3).map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Stats */}
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <StarIcon className="h-4 w-4 text-yellow-400 fill-current" />
                          <span>{resource.rating}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <EyeIcon className="h-4 w-4" />
                          <span>{resource.views.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <ArrowDownTrayIcon className="h-4 w-4" />
                          <span>{resource.downloads.toLocaleString()}</span>
                        </div>
                      </div>
                      <span className="font-medium">{resource.duration}</span>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => addToFavorites(resource)}
                          className="p-2 text-gray-400 hover:text-red-500 transition-colors duration-200"
                          title="Ajouter aux favoris"
                        >
                          <HeartIcon className="h-5 w-5" />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => shareResource(resource)}
                          className="p-2 text-gray-400 hover:text-blue-600 transition-colors duration-200"
                          title="Partager"
                        >
                          <ShareIcon className="h-5 w-5" />
                        </motion.button>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => openResourceModal(resource)}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200"
                      >
                        Accéder
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {filteredResources.length === 0 && (
            <div className="text-center py-12">
              <BookOpenIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Aucune ressource trouvée</h3>
              <p className="text-gray-500">Essayez de modifier vos critères de recherche</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Contribuez à Notre Bibliothèque
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Partagez vos connaissances et enrichissez notre collection de ressources éducatives
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-blue-600 font-bold py-4 px-8 rounded-lg hover:shadow-lg transition-all duration-300"
            >
              Soumettre une Ressource
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Modal de ressource */}
      {isModalOpen && selectedResource && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
          >
            {/* Header du modal */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  {React.createElement(getTypeIcon(selectedResource.type), {
                    className: "h-6 w-6 text-blue-600"
                  })}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{selectedResource.title}</h2>
                  <p className="text-gray-600">{selectedResource.author}</p>
                </div>
              </div>
              <button
                onClick={closeModal}
                className="text-gray-400 hover:text-gray-600 p-2"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Contenu du modal */}
            <div className="p-6">
              <div className="grid md:grid-cols-3 gap-8">
                {/* Colonne principale */}
                <div className="md:col-span-2">
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
                    <p className="text-gray-700 leading-relaxed">{selectedResource.description}</p>
                  </div>

                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Contenu</h3>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-gray-700">
                        Cette ressource couvre les aspects essentiels du sujet avec des exemples pratiques 
                        et des cas d'usage réels adaptés au contexte africain. Vous y trouverez des 
                        explications détaillées, des schémas illustratifs et des exercices d'application.
                      </p>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Tags</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedResource.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-3">Informations</h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Niveau :</span>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${getLevelColor(selectedResource.level)}`}>
                          {selectedResource.level}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Durée :</span>
                        <span className="font-medium">{selectedResource.duration}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Vues :</span>
                        <span className="font-medium">{selectedResource.views.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Téléchargements :</span>
                        <span className="font-medium">{selectedResource.downloads.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Note :</span>
                        <div className="flex items-center space-x-1">
                          <StarIcon className="h-4 w-4 text-yellow-400 fill-current" />
                          <span className="font-medium">{selectedResource.rating}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <button
                      onClick={() => downloadResource(selectedResource)}
                      className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
                    >
                      <ArrowDownTrayIcon className="h-5 w-5" />
                      <span>Télécharger</span>
                    </button>

                    <button
                      onClick={() => addToFavorites(selectedResource)}
                      className="w-full bg-red-50 text-red-600 py-3 px-4 rounded-lg font-medium hover:bg-red-100 transition-colors flex items-center justify-center space-x-2"
                    >
                      <HeartIcon className="h-5 w-5" />
                      <span>Ajouter aux favoris</span>
                    </button>

                    <button
                      onClick={() => shareResource(selectedResource)}
                      className="w-full bg-gray-50 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2"
                    >
                      <ShareIcon className="h-5 w-5" />
                      <span>Partager</span>
                    </button>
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

export default Bibliotheque;
