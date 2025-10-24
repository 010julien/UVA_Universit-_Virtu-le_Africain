import React from 'react';
import HeroSectionBasic from '../components/Home/HeroSectionBasic';

const HomeBasic = () => {
  const programs = [
    {
      title: "Cybersécurité",
      description: "Formation complète en sécurité informatique et ethical hacking",
      icon: "🛡️",
      duration: "12 mois",
      level: "Tous niveaux"
    },
    {
      title: "Intelligence Artificielle", 
      description: "Machine Learning, Deep Learning et applications pratiques",
      icon: "🤖",
      duration: "10 mois",
      level: "Intermédiaire"
    },
    {
      title: "Blockchain",
      description: "Développement blockchain, smart contracts et DeFi",
      icon: "⛓️",
      duration: "8 mois", 
      level: "Avancé"
    },
    {
      title: "Data Science",
      description: "Analyse de données, visualisation et Big Data",
      icon: "📊",
      duration: "9 mois",
      level: "Débutant"
    }
  ];

  const features = [
    {
      title: "Laboratoires Virtuels",
      description: "Environnements de simulation réalistes pour pratiquer",
      icon: "🔬"
    },
    {
      title: "Bibliothèque Numérique", 
      description: "Plus de 1000 ressources éducatives de qualité",
      icon: "📚"
    },
    {
      title: "Incubateur Startups",
      description: "Accompagnement entrepreneurial et financement",
      icon: "🚀"
    },
    {
      title: "Certifications",
      description: "Diplômes reconnus internationalement",
      icon: "🏆"
    }
  ];

  return (
    <div className="min-h-screen">
      <HeroSectionBasic />
      
      {/* Programs Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Nos Programmes de Formation
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Découvrez nos formations d'excellence conçues pour les métiers du futur
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {programs.map((program, index) => (
              <div
                key={program.title}
                className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="text-4xl mb-4 text-center">{program.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">
                  {program.title}
                </h3>
                <p className="text-gray-600 mb-4 text-center text-sm">
                  {program.description}
                </p>
                <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
                  <span>⏱️ {program.duration}</span>
                  <span>📈 {program.level}</span>
                </div>
                <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 px-4 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-300">
                  En savoir plus
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Une Plateforme Complète
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Tous les outils nécessaires pour votre réussite académique et professionnelle
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="text-center group"
              >
                <div className="bg-gradient-to-r from-blue-100 to-purple-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:from-blue-200 group-hover:to-purple-200 transition-all duration-300">
                  <span className="text-3xl">{feature.icon}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Prêt à Transformer Votre Avenir ?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Rejoignez des milliers d'étudiants africains qui construisent leur carrière avec nous
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 font-bold py-4 px-8 rounded-lg hover:shadow-lg transition-all duration-300">
              Commencer Gratuitement
            </button>
            <button className="border-2 border-white text-white font-bold py-4 px-8 rounded-lg hover:bg-white hover:text-blue-600 transition-all duration-300">
              Parler à un Conseiller
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomeBasic;
