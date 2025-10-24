import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  CubeTransparentIcon,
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
  LinkIcon,
  ShieldCheckIcon,
  BanknotesIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline';

const Blockchain = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const programStats = {
    duration: '8 mois',
    students: '1,200+',
    rating: 4.7,
    level: 'Intermédiaire à Expert',
    price: '120,000 FCFA',
    certification: 'Ethereum + Hyperledger'
  };

  const curriculum = [
    {
      module: 1,
      title: 'Fondamentaux Blockchain',
      duration: '3 semaines',
      topics: [
        'Histoire et principes de la blockchain',
        'Cryptographie et fonctions de hachage',
        'Consensus et mécanismes de validation',
        'Bitcoin et premières applications'
      ]
    },
    {
      module: 2,
      title: 'Ethereum et Smart Contracts',
      duration: '4 semaines',
      topics: [
        'Architecture Ethereum et EVM',
        'Solidity - langage de programmation',
        'Développement de smart contracts',
        'Tests et déploiement avec Truffle/Hardhat'
      ]
    },
    {
      module: 3,
      title: 'DeFi (Finance Décentralisée)',
      duration: '3 semaines',
      topics: [
        'Protocoles DeFi (Uniswap, Compound, Aave)',
        'Yield farming et liquidity mining',
        'Stablecoins et mécanismes de stabilité',
        'Risques et sécurité en DeFi'
      ]
    },
    {
      module: 4,
      title: 'NFTs et Métaverse',
      duration: '3 semaines',
      topics: [
        'Standards ERC-721 et ERC-1155',
        'Création et marketplace NFT',
        'Métaverse et économies virtuelles',
        'Gaming blockchain et Play-to-Earn'
      ]
    },
    {
      module: 5,
      title: 'Web3 et dApps',
      duration: '4 semaines',
      topics: [
        'Web3.js et Ethers.js',
        'Frontend décentralisé avec React',
        'IPFS et stockage décentralisé',
        'Intégration de wallets (MetaMask)'
      ]
    },
    {
      module: 6,
      title: 'Blockchain Enterprise',
      duration: '3 semaines',
      topics: [
        'Hyperledger Fabric',
        'Blockchain privées et consortiums',
        'Cas d\'usage entreprise',
        'Projet final et certification'
      ]
    }
  ];

  const instructors = [
    {
      name: 'Alex Mensah',
      title: 'Blockchain Architect',
      experience: '8+ ans',
      speciality: 'DeFi & Smart Contracts',
      certifications: ['Ethereum Dev', 'Hyperledger', 'Solidity Expert'],
      image: '/api/placeholder/150/150'
    },
    {
      name: 'Fatou Sall',
      title: 'Web3 Developer',
      experience: '6+ ans',
      speciality: 'dApps & Frontend',
      certifications: ['Web3 Foundation', 'Consensys', 'Chainlink'],
      image: '/api/placeholder/150/150'
    },
    {
      name: 'David Osei',
      title: 'Crypto Economist',
      experience: '10+ ans',
      speciality: 'Tokenomics & DeFi',
      certifications: ['CFA', 'Blockchain Council', 'DeFi Expert'],
      image: '/api/placeholder/150/150'
    }
  ];

  const careerPaths = [
    {
      title: 'Blockchain Developer',
      salary: '800,000 - 1,600,000 FCFA/an',
      description: 'Développement de smart contracts et applications décentralisées',
      skills: ['Solidity', 'Web3.js', 'Smart Contracts', 'DeFi']
    },
    {
      title: 'DeFi Protocol Engineer',
      salary: '1,000,000 - 2,200,000 FCFA/an',
      description: 'Conception et développement de protocoles DeFi innovants',
      skills: ['DeFi', 'Yield Farming', 'AMM', 'Tokenomics']
    },
    {
      title: 'Blockchain Consultant',
      salary: '900,000 - 1,800,000 FCFA/an',
      description: 'Conseil stratégique pour l\'adoption blockchain en entreprise',
      skills: ['Strategy', 'Hyperledger', 'Enterprise Blockchain', 'Consulting']
    },
    {
      title: 'NFT Developer',
      salary: '700,000 - 1,400,000 FCFA/an',
      description: 'Création de marketplaces NFT et expériences métaverse',
      skills: ['ERC-721', 'IPFS', 'Marketplace', 'Gaming']
    }
  ];

  const projects = [
    {
      name: 'Marketplace NFT Africain',
      description: 'Plateforme de vente d\'art numérique africain avec paiements mobiles',
      tech: ['Solidity', 'React', 'IPFS', 'Mobile Money'],
      impact: '5,000+ NFTs vendus, 500+ artistes'
    },
    {
      name: 'DeFi pour Microfinance',
      description: 'Protocole de prêts décentralisés pour les PME africaines',
      tech: ['Compound Fork', 'Chainlink', 'Stablecoins'],
      impact: '$2M+ de prêts accordés'
    },
    {
      name: 'Supply Chain Cacao',
      description: 'Traçabilité blockchain pour la filière cacao en Côte d\'Ivoire',
      tech: ['Hyperledger', 'IoT', 'QR Codes'],
      impact: '10,000+ tonnes tracées'
    }
  ];

  const ecosystems = [
    { name: 'Ethereum', description: 'Plateforme smart contracts leader', color: 'bg-blue-100 text-blue-800' },
    { name: 'Polygon', description: 'Solution de mise à l\'échelle', color: 'bg-purple-100 text-purple-800' },
    { name: 'Binance Smart Chain', description: 'Blockchain haute performance', color: 'bg-yellow-100 text-yellow-800' },
    { name: 'Hyperledger', description: 'Blockchain enterprise', color: 'bg-green-100 text-green-800' },
    { name: 'Solana', description: 'Blockchain ultra-rapide', color: 'bg-indigo-100 text-indigo-800' },
    { name: 'Cardano', description: 'Blockchain académique', color: 'bg-red-100 text-red-800' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-900 via-green-800 to-teal-900 text-white py-20">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-green-500 p-3 rounded-lg">
                  <CubeTransparentIcon className="h-8 w-8" />
                </div>
                <span className="bg-green-500/20 px-4 py-2 rounded-full text-sm font-medium">
                  Programme Innovant
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Blockchain & Web3 Development
              </h1>

              <p className="text-xl text-green-100 mb-8 leading-relaxed">
                Maîtrisez les technologies blockchain et Web3 pour créer l'internet décentralisé de demain. 
                DeFi, NFTs, Smart Contracts et plus encore.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="text-center">
                  <div className="text-2xl font-bold">{programStats.duration}</div>
                  <div className="text-green-200 text-sm">Durée</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">{programStats.students}</div>
                  <div className="text-green-200 text-sm">Étudiants</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">{programStats.rating}/5</div>
                  <div className="text-green-200 text-sm">Note</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">88%</div>
                  <div className="text-green-200 text-sm">Emploi</div>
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

                <div className="mt-6 p-4 bg-yellow-500/20 rounded-lg border border-yellow-400/30">
                  <div className="flex items-center text-yellow-300">
                    <BanknotesIcon className="h-5 w-5 mr-2" />
                    <span className="font-medium">Tokens de Formation Inclus</span>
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
                <h2 className="text-3xl font-bold text-gray-900 mb-8">Domaines d'Expertise</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    {
                      icon: CubeTransparentIcon,
                      title: 'Smart Contracts',
                      description: 'Développement avec Solidity, tests et déploiement sécurisé'
                    },
                    {
                      icon: BanknotesIcon,
                      title: 'DeFi Protocols',
                      description: 'AMM, yield farming, lending protocols et tokenomics'
                    },
                    {
                      icon: GlobeAltIcon,
                      title: 'Web3 dApps',
                      description: 'Applications décentralisées avec React et Web3.js'
                    },
                    {
                      icon: ShieldCheckIcon,
                      title: 'Security Audits',
                      description: 'Audit de sécurité et bonnes pratiques blockchain'
                    },
                    {
                      icon: LinkIcon,
                      title: 'Cross-Chain',
                      description: 'Interopérabilité et bridges entre blockchains'
                    },
                    {
                      icon: DocumentTextIcon,
                      title: 'NFT & Gaming',
                      description: 'Tokens non-fongibles et économies de jeu blockchain'
                    }
                  ].map((skill, index) => (
                    <motion.div
                      key={skill.title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="card p-6"
                    >
                      <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                        <skill.icon className="h-6 w-6 text-green-600" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{skill.title}</h3>
                      <p className="text-gray-600">{skill.description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Écosystèmes */}
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-8">Écosystèmes Blockchain</h2>
                <div className="grid md:grid-cols-3 gap-6">
                  {ecosystems.map((ecosystem, index) => (
                    <motion.div
                      key={ecosystem.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="card p-6"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-lg font-semibold text-gray-900">{ecosystem.name}</h3>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${ecosystem.color}`}>
                          Actif
                        </span>
                      </div>
                      <p className="text-gray-600">{ecosystem.description}</p>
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
                          <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium">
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
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Projets Blockchain Réels</h2>
              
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
                          <h4 className="font-medium text-gray-900 mb-2">Stack technique:</h4>
                          <div className="flex flex-wrap gap-2">
                            {project.tech.map(tech => (
                              <span key={tech} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h4 className="font-medium text-blue-900 mb-2">Impact:</h4>
                        <p className="text-blue-700">{project.impact}</p>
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
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Nos Instructeurs Blockchain</h2>
              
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
                    <p className="text-green-600 font-medium mb-2">{instructor.title}</p>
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
                      <BriefcaseIcon className="h-8 w-8 text-green-500" />
                    </div>
                    
                    <p className="text-gray-600 mb-4">{career.description}</p>
                    
                    <div className="space-y-2">
                      <h4 className="font-medium text-gray-900">Compétences clés:</h4>
                      <div className="flex flex-wrap gap-2">
                        {career.skills.map(skill => (
                          <span key={skill} className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">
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
      <section className="bg-gradient-to-r from-green-600 to-teal-600 text-white py-16">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Prêt à Révolutionner le Web avec la Blockchain ?
            </h2>
            <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
              Rejoignez l'économie décentralisée et créez les applications Web3 de demain.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="btn-primary bg-white text-green-600 hover:bg-gray-100"
              >
                S'inscrire Maintenant
              </Link>
              <button className="btn-outline border-white text-white hover:bg-white hover:text-green-600">
                Télécharger la Brochure
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Blockchain;
