import React from 'react';

const HeroSectionBasic = () => {
  const stats = [
    { number: "10K+", label: "Étudiants Actifs" },
    { number: "50+", label: "Cours Disponibles" },
    { number: "15+", label: "Pays Représentés" },
    { number: "95%", label: "Taux de Réussite" }
  ];

  const features = [
    {
      title: "IA Avancée",
      description: "Apprentissage personnalisé avec intelligence artificielle"
    },
    {
      title: "Innovation",
      description: "Technologies de pointe pour l'éducation du futur"
    },
    {
      title: "Accessibilité",
      description: "Formation accessible partout en Afrique"
    }
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-900 via-blue-800 to-purple-900">
      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-8">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white bg-opacity-10 backdrop-blur-sm border border-white border-opacity-20 text-white mb-6">
            <span className="text-sm font-medium">✨ Nouvelle génération d'éducation digitale</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            L'Avenir de l'Éducation
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-purple-300">
              Africaine
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-4xl mx-auto leading-relaxed">
            Formez-vous aux métiers du futur avec notre université 100% digitale. 
            Cybersécurité, IA, Blockchain - Excellence académique accessible partout en Afrique.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <button className="bg-white text-blue-900 font-bold py-4 px-8 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center space-x-2">
              <span>Commencer Maintenant</span>
              <span>🚀</span>
            </button>

            <button className="border-2 border-white text-white font-bold py-4 px-8 rounded-full hover:bg-white hover:text-blue-900 transition-all duration-300 flex items-center space-x-2">
              <span>▶️</span>
              <span>Voir la Démo</span>
            </button>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 border border-white border-opacity-20 hover:bg-white hover:bg-opacity-20 transition-all duration-300"
            >
              <div className="bg-gradient-to-r from-blue-400 to-purple-400 w-12 h-12 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <span className="text-2xl">⭐</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-blue-100">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                {stat.number}
              </div>
              <div className="text-blue-200 text-sm md:text-base">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-white border-opacity-50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white bg-opacity-70 rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSectionBasic;
