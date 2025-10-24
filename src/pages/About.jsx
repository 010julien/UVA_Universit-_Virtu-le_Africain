import React from 'react';
import { motion } from 'framer-motion';
import { 
  AcademicCapIcon,
  GlobeAltIcon,
  UserGroupIcon,
  TrophyIcon,
  HeartIcon,
  LightBulbIcon,
  ShieldCheckIcon,
  RocketLaunchIcon
} from '@heroicons/react/24/outline';

const About = () => {
  const values = [
    {
      icon: AcademicCapIcon,
      title: "Excellence Académique",
      description: "Nous nous engageons à fournir une éducation de classe mondiale avec des standards internationaux."
    },
    {
      icon: GlobeAltIcon,
      title: "Accessibilité",
      description: "Rendre l'éducation de qualité accessible à tous les africains, partout sur le continent."
    },
    {
      icon: LightBulbIcon,
      title: "Innovation",
      description: "Utilisation des technologies les plus avancées pour révolutionner l'apprentissage."
    },
    {
      icon: HeartIcon,
      title: "Impact Social",
      description: "Former la prochaine génération de leaders technologiques africains."
    }
  ];

  const stats = [
    { number: "15,000+", label: "Étudiants Formés", icon: UserGroupIcon },
    { number: "25", label: "Pays Africains", icon: GlobeAltIcon },
    { number: "95%", label: "Taux d'Employabilité", icon: TrophyIcon },
    { number: "50+", label: "Partenaires Entreprises", icon: ShieldCheckIcon }
  ];

  const team = [
    {
      name: "Dr. Amina Kone",
      role: "Directrice Générale",
      bio: "Experte en IA avec 15 ans d'expérience dans l'éducation numérique",
      image: "/api/placeholder/300/300"
    },
    {
      name: "Prof. Kwame Asante",
      role: "Directeur Académique",
      bio: "Spécialiste en cybersécurité, ancien consultant pour l'Union Africaine",
      image: "/api/placeholder/300/300"
    },
    {
      name: "Dr. Fatou Diallo",
      role: "Responsable Innovation",
      bio: "Pionnière de la blockchain en Afrique, auteure de 20+ publications",
      image: "/api/placeholder/300/300"
    },
    {
      name: "Ing. Samuel Okoye",
      role: "Directeur Technique",
      bio: "Architecte cloud avec une expertise en plateformes d'apprentissage",
      image: "/api/placeholder/300/300"
    }
  ];

  const milestones = [
    {
      year: "2020",
      title: "Fondation",
      description: "Création de l'Université Virtuelle Africaine au Togo"
    },
    {
      year: "2021",
      title: "Premier Programme",
      description: "Lancement du programme de Cybersécurité"
    },
    {
      year: "2022",
      title: "Expansion",
      description: "Extension à 10 pays africains"
    },
    {
      year: "2023",
      title: "Innovation",
      description: "Intégration de l'IA et de la réalité augmentée"
    },
    {
      year: "2024",
      title: "Excellence",
      description: "Certification internationale ISO 21001"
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
              À Propos de l'UVA
            </h1>
            <p className="text-xl text-primary-100 max-w-4xl mx-auto mb-12">
              Nous sommes la première université 100% numérique dédiée aux technologies 
              émergentes en Afrique. Notre mission : former les leaders technologiques de demain.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Notre Mission
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Démocratiser l'accès à une éducation technologique de qualité supérieure 
                pour tous les africains. Nous croyons que chaque talent mérite sa chance, 
                peu importe sa localisation géographique ou sa situation économique.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <RocketLaunchIcon className="h-6 w-6 text-primary-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Innovation Pédagogique</h3>
                    <p className="text-gray-600">Méthodes d'apprentissage révolutionnaires</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <GlobeAltIcon className="h-6 w-6 text-primary-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Impact Continental</h3>
                    <p className="text-gray-600">Présence dans toute l'Afrique</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <TrophyIcon className="h-6 w-6 text-primary-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Excellence Garantie</h3>
                    <p className="text-gray-600">Standards internationaux</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-white rounded-2xl shadow-xl p-8"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Notre Vision</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Devenir le leader de l'éducation numérique en Afrique et former 
                100,000 experts en technologies émergentes d'ici 2030.
              </p>
              <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-lg p-6">
                <h3 className="font-bold text-primary-900 mb-3">Objectif 2030</h3>
                <ul className="space-y-2 text-primary-800">
                  <li>• 100,000 diplômés</li>
                  <li>• 50 pays africains</li>
                  <li>• 1,000 entreprises partenaires</li>
                  <li>• 10 centres de recherche</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Nos Valeurs
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Les principes qui guident notre action quotidienne et notre vision de l'éducation
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center group hover:transform hover:scale-105 transition-all duration-300"
              >
                <div className="bg-gradient-to-r from-primary-600 to-secondary-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:shadow-lg transition-shadow duration-300">
                  <value.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-secondary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Notre Impact en Chiffres
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20"
              >
                <stat.icon className="h-12 w-12 text-white mx-auto mb-4" />
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-primary-100">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Notre Parcours
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Les étapes clés de notre développement depuis notre création
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary-200"></div>
            
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative flex items-center mb-12 ${
                  index % 2 === 0 ? 'flex-row-reverse' : ''
                }`}
              >
                <div className="flex-1"></div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary-600 rounded-full border-4 border-white shadow-lg z-10"></div>
                <div className="flex-1 px-8">
                  <div className={`bg-white rounded-lg shadow-lg p-6 ${
                    index % 2 === 0 ? 'text-right' : 'text-left'
                  }`}>
                    <div className="text-2xl font-bold text-primary-600 mb-2">
                      {milestone.year}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-gray-600">{milestone.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Notre Équipe Dirigeante
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Des experts reconnus qui partagent la vision d'une Afrique technologiquement avancée
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="relative mb-6">
                  <div className="w-48 h-48 mx-auto rounded-full bg-gradient-to-r from-primary-400 to-secondary-400 p-1">
                    <div className="w-full h-full rounded-full bg-gray-300 flex items-center justify-center">
                      <UserGroupIcon className="h-20 w-20 text-gray-500" />
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-primary-600 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-primary-600 to-secondary-600 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Rejoignez Notre Révolution Éducative
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              Faites partie de la transformation numérique de l'éducation en Afrique
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-primary-600 font-bold py-4 px-8 rounded-lg hover:shadow-lg transition-all duration-300"
            >
              Nous Rejoindre
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
