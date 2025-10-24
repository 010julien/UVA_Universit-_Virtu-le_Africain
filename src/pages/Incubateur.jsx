import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  RocketLaunchIcon,
  LightBulbIcon,
  UserGroupIcon,
  CurrencyDollarIcon,
  TrophyIcon,
  ChartBarIcon,
  GlobeAltIcon,
  HandRaisedIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  StarIcon,
  CalendarDaysIcon
} from '@heroicons/react/24/outline';

const Incubateur = () => {
  const [activeTab, setActiveTab] = useState('projets');

  const programs = [
    {
      id: 1,
      name: "Tech Starter",
      duration: "3 mois",
      description: "Programme d'accélération pour les startups tech en phase d'idéation",
      benefits: [
        "Mentorat personnalisé",
        "Formation en entrepreneuriat",
        "Accès aux laboratoires",
        "Réseau d'investisseurs"
      ],
      funding: "Jusqu'à 50,000 FCFA",
      spots: 20,
      applications: 156,
      color: "from-green-500 to-teal-600"
    },
    {
      id: 2,
      name: "AI Innovation Lab",
      duration: "6 mois",
      description: "Incubation spécialisée pour les projets d'intelligence artificielle",
      benefits: [
        "Accès GPU cloud",
        "Experts IA dédiés",
        "Partenariats entreprises",
        "Certification AWS/Google"
      ],
      funding: "Jusqu'à 200,000 FCFA",
      spots: 15,
      applications: 89,
      color: "from-blue-500 to-purple-600"
    },
    {
      id: 3,
      name: "Cyber Security Hub",
      duration: "4 mois",
      description: "Incubateur pour les solutions de cybersécurité innovantes",
      benefits: [
        "Lab sécurité avancé",
        "Certifications security",
        "Clients gouvernementaux",
        "Conformité internationale"
      ],
      funding: "Jusqu'à 150,000 FCFA",
      spots: 12,
      applications: 67,
      color: "from-red-500 to-pink-600"
    },
    {
      id: 4,
      name: "Blockchain Accelerator",
      duration: "5 mois",
      description: "Accélération de projets blockchain et DeFi",
      benefits: [
        "Développement smart contracts",
        "Tokenomics design",
        "Partenaires DeFi",
        "Audit sécurité"
      ],
      funding: "Jusqu'à 300,000 FCFA",
      spots: 10,
      applications: 45,
      color: "from-orange-500 to-yellow-600"
    }
  ];

  const successStories = [
    {
      id: 1,
      name: "CyberShield Africa",
      founder: "Aisha Traore",
      sector: "Cybersécurité",
      description: "Solution de protection contre les cyberattaques pour PME africaines",
      funding: "500,000 FCFA levés",
      employees: 8,
      countries: 5,
      logo: "/api/placeholder/100/100",
      growth: "+300%"
    },
    {
      id: 2,
      name: "AgriAI",
      founder: "Kofi Mensah",
      sector: "AgTech + IA",
      description: "IA pour optimiser les rendements agricoles en Afrique de l'Ouest",
      funding: "1,2M FCFA levés",
      employees: 12,
      countries: 8,
      logo: "/api/placeholder/100/100",
      growth: "+450%"
    },
    {
      id: 3,
      name: "EduChain",
      founder: "Fatima Ndoye",
      sector: "EdTech + Blockchain",
      description: "Certification académique sur blockchain pour l'éducation",
      funding: "800,000 FCFA levés",
      employees: 6,
      countries: 12,
      logo: "/api/placeholder/100/100",
      growth: "+250%"
    }
  ];

  const mentors = [
    {
      id: 1,
      name: "Dr. Amadou Diallo",
      role: "Serial Entrepreneur",
      expertise: "Fintech & Blockchain",
      companies: "3 exits réussies",
      experience: "15 ans",
      image: "/api/placeholder/150/150"
    },
    {
      id: 2,
      name: "Sarah Kone",
      role: "Investisseur Angel",
      expertise: "IA & Machine Learning",
      companies: "20+ investissements",
      experience: "12 ans",
      image: "/api/placeholder/150/150"
    },
    {
      id: 3,
      name: "Ibrahim Sow",
      role: "CTO",
      expertise: "Cybersécurité",
      companies: "Ex-Google, Microsoft",
      experience: "18 ans",
      image: "/api/placeholder/150/150"
    },
    {
      id: 4,
      name: "Mariam Ouedraogo",
      role: "Product Manager",
      expertise: "UX/UI & Product",
      companies: "Ex-Uber, Airbnb",
      experience: "10 ans",
      image: "/api/placeholder/150/150"
    }
  ];

  const events = [
    {
      id: 1,
      title: "Demo Day Q1 2024",
      date: "15 Mars 2024",
      type: "Présentation",
      description: "Présentation des startups de la promotion Tech Starter",
      attendees: 200,
      status: "upcoming"
    },
    {
      id: 2,
      title: "Workshop: Pitch Perfect",
      date: "22 Mars 2024",
      type: "Formation",
      description: "Atelier pour perfectionner votre pitch investisseur",
      attendees: 50,
      status: "upcoming"
    },
    {
      id: 3,
      title: "Networking Night",
      date: "5 Avril 2024",
      type: "Networking",
      description: "Soirée de networking avec investisseurs et entrepreneurs",
      attendees: 150,
      status: "upcoming"
    }
  ];

  const stats = [
    { number: "150+", label: "Startups Incubées", icon: RocketLaunchIcon },
    { number: "85%", label: "Taux de Survie", icon: TrophyIcon },
    { number: "50M", label: "FCFA Levés", icon: CurrencyDollarIcon },
    { number: "500+", label: "Emplois Créés", icon: UserGroupIcon }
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
              Incubateur UVA
            </h1>
            <p className="text-xl text-primary-100 max-w-4xl mx-auto mb-12">
              Transformez vos idées innovantes en startups prospères. Notre incubateur 
              accompagne les entrepreneurs africains dans la création d'entreprises tech à impact.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20"
                >
                  <stat.icon className="h-8 w-8 text-white mx-auto mb-4" />
                  <div className="text-3xl font-bold text-white mb-2">{stat.number}</div>
                  <div className="text-primary-200 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-primary-900 font-bold py-4 px-8 rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center space-x-2 mx-auto"
            >
              <span>Candidater Maintenant</span>
              <ArrowRightIcon className="h-5 w-5" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="py-8 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { id: 'projets', name: 'Programmes', icon: RocketLaunchIcon },
              { id: 'success', name: 'Success Stories', icon: TrophyIcon },
              { id: 'mentors', name: 'Mentors', icon: UserGroupIcon },
              { id: 'events', name: 'Événements', icon: CalendarDaysIcon }
            ].map((tab) => (
              <motion.button
                key={tab.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-primary-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <tab.icon className="h-5 w-5" />
                <span>{tab.name}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Programmes */}
          {activeTab === 'projets' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Nos Programmes d'Incubation
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {programs.map((program, index) => (
                  <motion.div
                    key={program.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300"
                  >
                    <div className={`h-2 bg-gradient-to-r ${program.color}`}></div>
                    
                    <div className="p-8">
                      <div className="flex items-start justify-between mb-6">
                        <div>
                          <h3 className="text-2xl font-bold text-gray-900 mb-2">{program.name}</h3>
                          <p className="text-primary-600 font-medium">{program.duration}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-gray-900">{program.spots}</div>
                          <div className="text-sm text-gray-500">places</div>
                        </div>
                      </div>

                      <p className="text-gray-600 mb-6">{program.description}</p>

                      <div className="mb-6">
                        <h4 className="font-semibold text-gray-900 mb-3">Avantages inclus :</h4>
                        <ul className="space-y-2">
                          {program.benefits.map((benefit, idx) => (
                            <li key={idx} className="flex items-center space-x-2">
                              <CheckCircleIcon className="h-4 w-4 text-green-500 flex-shrink-0" />
                              <span className="text-sm text-gray-600">{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex items-center justify-between mb-6">
                        <div>
                          <div className="text-lg font-bold text-gray-900">{program.funding}</div>
                          <div className="text-sm text-gray-500">financement possible</div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-primary-600">{program.applications}</div>
                          <div className="text-sm text-gray-500">candidatures</div>
                        </div>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`w-full bg-gradient-to-r ${program.color} text-white py-3 rounded-lg font-medium hover:shadow-lg transition-all duration-300`}
                      >
                        Postuler au Programme
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Success Stories */}
          {activeTab === 'success' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Nos Success Stories
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {successStories.map((story, index) => (
                  <motion.div
                    key={story.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300"
                  >
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="w-16 h-16 bg-gradient-to-r from-primary-400 to-secondary-400 rounded-full flex items-center justify-center">
                        <RocketLaunchIcon className="h-8 w-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{story.name}</h3>
                        <p className="text-primary-600 font-medium">{story.sector}</p>
                      </div>
                    </div>

                    <p className="text-gray-600 mb-6">{story.description}</p>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900">{story.employees}</div>
                        <div className="text-sm text-gray-500">employés</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900">{story.countries}</div>
                        <div className="text-sm text-gray-500">pays</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-lg font-bold text-green-600">{story.funding}</div>
                        <div className="text-sm text-gray-500">levés</div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-primary-600">{story.growth}</div>
                        <div className="text-sm text-gray-500">croissance</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Mentors */}
          {activeTab === 'mentors' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Notre Réseau de Mentors
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {mentors.map((mentor, index) => (
                  <motion.div
                    key={mentor.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-all duration-300"
                  >
                    <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-r from-primary-400 to-secondary-400 flex items-center justify-center">
                      <UserGroupIcon className="h-12 w-12 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{mentor.name}</h3>
                    <p className="text-primary-600 font-medium mb-2">{mentor.role}</p>
                    <p className="text-sm text-gray-600 mb-4">{mentor.expertise}</p>
                    <div className="space-y-1 text-xs text-gray-500">
                      <p>{mentor.companies}</p>
                      <p>{mentor.experience} d'expérience</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Events */}
          {activeTab === 'events' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Événements à Venir
              </h2>
              <div className="space-y-6">
                {events.map((event, index) => (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-6">
                        <div className="bg-primary-100 rounded-lg p-4">
                          <CalendarDaysIcon className="h-8 w-8 text-primary-600" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                          <p className="text-gray-600 mb-2">{event.description}</p>
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <span>{event.date}</span>
                            <span>•</span>
                            <span>{event.type}</span>
                            <span>•</span>
                            <span>{event.attendees} participants</span>
                          </div>
                        </div>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-primary-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors duration-200"
                      >
                        S'inscrire
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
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
              Prêt à Lancer Votre Startup ?
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              Rejoignez notre communauté d'entrepreneurs et transformez votre idée en succès
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-primary-600 font-bold py-4 px-8 rounded-lg hover:shadow-lg transition-all duration-300"
              >
                Candidater Maintenant
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white font-bold py-4 px-8 rounded-lg hover:bg-white hover:text-primary-600 transition-all duration-300"
              >
                Devenir Mentor
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Incubateur;
