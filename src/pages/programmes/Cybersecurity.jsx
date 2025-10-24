import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ShieldCheckIcon,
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
  ExclamationTriangleIcon,
  LockClosedIcon,
  BugAntIcon,
  ComputerDesktopIcon
} from '@heroicons/react/24/outline';

const Cybersecurity = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const programStats = {
    duration: '12 mois',
    students: '2,500+',
    rating: 4.9,
    level: 'Débutant à Expert',
    price: '150,000 FCFA',
    certification: 'CEH + ISO 27001'
  };

  const curriculum = [
    {
      module: 1,
      title: 'Fondamentaux de la Cybersécurité',
      duration: '4 semaines',
      topics: [
        'Introduction à la sécurité informatique',
        'Types de menaces et vulnérabilités',
        'Principes de la sécurité (CIA)',
        'Cadres de sécurité (NIST, ISO 27001)'
      ]
    },
    {
      module: 2,
      title: 'Ethical Hacking & Pentesting',
      duration: '6 semaines',
      topics: [
        'Méthodologies de test de pénétration',
        'Reconnaissance et énumération',
        'Exploitation des vulnérabilités',
        'Post-exploitation et reporting'
      ]
    },
    {
      module: 3,
      title: 'Sécurité des Réseaux',
      duration: '5 semaines',
      topics: [
        'Architecture sécurisée des réseaux',
        'Firewalls et systèmes de détection',
        'VPN et chiffrement réseau',
        'Analyse du trafic réseau'
      ]
    },
    {
      module: 4,
      title: 'Forensique Numérique',
      duration: '4 semaines',
      topics: [
        'Collecte et préservation des preuves',
        'Analyse des systèmes compromis',
        'Investigation des incidents',
        'Rapport d\'expertise judiciaire'
      ]
    },
    {
      module: 5,
      title: 'Cryptographie Avancée',
      duration: '3 semaines',
      topics: [
        'Algorithmes de chiffrement',
        'PKI et gestion des certificats',
        'Blockchain et sécurité',
        'Cryptanalyse moderne'
      ]
    },
    {
      module: 6,
      title: 'Projet Final & Certification',
      duration: '6 semaines',
      topics: [
        'Audit de sécurité complet',
        'Présentation des résultats',
        'Préparation certification CEH',
        'Stage en entreprise'
      ]
    }
  ];

  const instructors = [
    {
      name: 'Dr. Kofi Asante',
      title: 'Expert en Cybersécurité',
      experience: '15+ ans',
      speciality: 'Ethical Hacking',
      certifications: ['CISSP', 'CEH', 'OSCP'],
      image: '/api/placeholder/150/150'
    },
    {
      name: 'Sarah Mensah',
      title: 'Spécialiste Forensique',
      experience: '12+ ans',
      speciality: 'Digital Forensics',
      certifications: ['GCFA', 'EnCE', 'CCE'],
      image: '/api/placeholder/150/150'
    },
    {
      name: 'Ahmed Traoré',
      title: 'Architecte Sécurité',
      experience: '18+ ans',
      speciality: 'Security Architecture',
      certifications: ['SABSA', 'TOGAF', 'CISSP'],
      image: '/api/placeholder/150/150'
    }
  ];

  const careerPaths = [
    {
      title: 'Ethical Hacker',
      salary: '800,000 - 1,500,000 FCFA/an',
      description: 'Testeur de pénétration spécialisé dans la découverte de vulnérabilités',
      skills: ['Pentesting', 'Vulnerability Assessment', 'Social Engineering']
    },
    {
      title: 'Analyste SOC',
      salary: '600,000 - 1,200,000 FCFA/an',
      description: 'Surveillance et analyse des incidents de sécurité en temps réel',
      skills: ['SIEM', 'Incident Response', 'Threat Hunting']
    },
    {
      title: 'Consultant en Sécurité',
      salary: '1,000,000 - 2,000,000 FCFA/an',
      description: 'Conseil stratégique en cybersécurité pour les entreprises',
      skills: ['Risk Assessment', 'Compliance', 'Security Strategy']
    },
    {
      title: 'Forensic Analyst',
      salary: '700,000 - 1,400,000 FCFA/an',
      description: 'Investigation numérique et analyse des preuves électroniques',
      skills: ['Digital Forensics', 'Malware Analysis', 'Legal Procedures']
    }
  ];

  const labs = [
    {
      name: 'Hack The Box Academy',
      description: 'Plateforme de pentesting avec machines virtuelles',
      access: '24/7',
      level: 'Tous niveaux'
    },
    {
      name: 'Cyber Range UVA',
      description: 'Environnement de simulation d\'attaques réelles',
      access: 'Programmé',
      level: 'Intermédiaire+'
    },
    {
      name: 'Forensics Lab',
      description: 'Laboratoire d\'analyse forensique numérique',
      access: 'Sur demande',
      level: 'Avancé'
    }
  ];

  const testimonials = [
    {
      name: 'Marie Kouassi',
      role: 'Ethical Hacker chez Orange Côte d\'Ivoire',
      content: 'La formation UVA m\'a donné toutes les compétences pour réussir dans la cybersécurité. Les labs pratiques sont exceptionnels.',
      rating: 5
    },
    {
      name: 'Ibrahim Diallo',
      role: 'SOC Analyst chez Ecobank',
      content: 'Excellent programme avec des instructeurs de classe mondiale. Je recommande vivement pour débuter en cybersécurité.',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-900 via-red-800 to-pink-900 text-white py-20">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-red-500 p-3 rounded-lg">
                  <ShieldCheckIcon className="h-8 w-8" />
                </div>
                <span className="bg-red-500/20 px-4 py-2 rounded-full text-sm font-medium">
                  Programme Premium
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Cybersécurité Avancée
              </h1>

              <p className="text-xl text-red-100 mb-8 leading-relaxed">
                Devenez un expert en cybersécurité et protégez les organisations contre les cybermenaces. 
                Formation complète avec certification internationale incluse.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="text-center">
                  <div className="text-2xl font-bold">{programStats.duration}</div>
                  <div className="text-red-200 text-sm">Durée</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">{programStats.students}</div>
                  <div className="text-red-200 text-sm">Étudiants</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">{programStats.rating}/5</div>
                  <div className="text-red-200 text-sm">Note</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">95%</div>
                  <div className="text-red-200 text-sm">Emploi</div>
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
                    <span className="font-medium">Garantie Emploi ou Remboursé</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="bg-white dark:bg-gray-800 shadow-sm sticky top-0 z-40">
        <div className="container-custom">
          <nav className="flex space-x-8 overflow-x-auto py-4">
            {[
              { id: 'overview', label: 'Vue d\'ensemble' },
              { id: 'curriculum', label: 'Programme' },
              { id: 'instructors', label: 'Instructeurs' },
              { id: 'careers', label: 'Carrières' },
              { id: 'testimonials', label: 'Témoignages' }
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
              {/* Ce que vous apprendrez */}
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Ce que vous apprendrez</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    {
                      icon: ExclamationTriangleIcon,
                      title: 'Ethical Hacking',
                      description: 'Techniques de test de pénétration et découverte de vulnérabilités'
                    },
                    {
                      icon: LockClosedIcon,
                      title: 'Cryptographie',
                      description: 'Chiffrement, PKI et sécurisation des communications'
                    },
                    {
                      icon: BugAntIcon,
                      title: 'Forensique',
                      description: 'Investigation numérique et analyse des incidents'
                    },
                    {
                      icon: ComputerDesktopIcon,
                      title: 'Sécurité Réseau',
                      description: 'Protection des infrastructures et architectures sécurisées'
                    },
                    {
                      icon: ShieldCheckIcon,
                      title: 'Gouvernance',
                      description: 'Conformité, audits et gestion des risques'
                    },
                    {
                      icon: DocumentTextIcon,
                      title: 'Reporting',
                      description: 'Rédaction de rapports d\'audit et recommandations'
                    }
                  ].map((skill, index) => (
                    <motion.div
                      key={skill.title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="card p-6"
                    >
                      <div className="bg-red-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                        <skill.icon className="h-6 w-6 text-red-600" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{skill.title}</h3>
                      <p className="text-gray-600 dark:text-gray-300">{skill.description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Laboratoires */}
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Laboratoires Pratiques</h2>
                <div className="grid md:grid-cols-3 gap-6">
                  {labs.map((lab, index) => (
                    <motion.div
                      key={lab.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="card p-6"
                    >
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{lab.name}</h3>
                      <p className="text-gray-600 mb-4">{lab.description}</p>
                      <div className="flex justify-between text-sm">
                        <span className="text-blue-600 font-medium">Accès: {lab.access}</span>
                        <span className="text-gray-500">Niveau: {lab.level}</span>
                      </div>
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
                          <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium">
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
                    <p className="text-red-600 font-medium mb-2">{instructor.title}</p>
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
                      <BriefcaseIcon className="h-8 w-8 text-red-500" />
                    </div>
                    
                    <p className="text-gray-600 mb-4">{career.description}</p>
                    
                    <div className="space-y-2">
                      <h4 className="font-medium text-gray-900">Compétences clés:</h4>
                      <div className="flex flex-wrap gap-2">
                        {career.skills.map(skill => (
                          <span key={skill} className="bg-red-100 text-red-800 px-2 py-1 rounded text-sm">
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

          {activeTab === 'testimonials' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Témoignages d'Anciens</h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                {testimonials.map((testimonial, index) => (
                  <motion.div
                    key={testimonial.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="card p-6"
                  >
                    <div className="flex items-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <StarIcon key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    
                    <p className="text-gray-700 mb-4 italic">"{testimonial.content}"</p>
                    
                    <div>
                      <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                      <p className="text-red-600 text-sm">{testimonial.role}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-red-600 to-pink-600 text-white py-16">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Prêt à Devenir un Expert en Cybersécurité ?
            </h2>
            <p className="text-xl text-red-100 mb-8 max-w-2xl mx-auto">
              Rejoignez des milliers d'étudiants qui ont transformé leur carrière avec notre programme de cybersécurité.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="btn-primary bg-white text-red-600 hover:bg-gray-100"
              >
                S'inscrire Maintenant
              </Link>
              <button className="btn-outline border-white text-white hover:bg-white hover:text-red-600">
                Télécharger la Brochure
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Cybersecurity;
