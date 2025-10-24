import React, { useState } from 'react';
import HomeBasic from './pages/HomeBasic';

// Header simplifié
const HeaderBasic = ({ currentPage, setCurrentPage }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    { name: 'Accueil', id: 'home' },
    { name: 'Programmes', id: 'programmes' },
    { name: 'Laboratoires', id: 'laboratoires' },
    { name: 'Bibliothèque', id: 'bibliotheque' },
    { name: 'Incubateur', id: 'incubateur' },
    { name: 'À propos', id: 'about' }
  ];

  return (
    <header className="fixed w-full z-50 bg-white bg-opacity-95 backdrop-blur-md shadow-lg">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
              <span className="text-white text-xl font-bold">🎓</span>
            </div>
            <div className="hidden sm:block ml-2">
              <h1 className="text-xl font-bold text-gray-900">UVA</h1>
              <p className="text-xs text-gray-600">Université Virtuelle Africaine</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`font-medium transition-colors duration-200 ${
                  currentPage === item.id
                    ? 'text-blue-600'
                    : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200">
              Connexion
            </button>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200">
              S'inscrire
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-blue-600 transition-colors duration-200"
            >
              {isOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden bg-white border-t border-gray-100">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigation.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id);
                    setIsOpen(false);
                  }}
                  className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                    currentPage === item.id
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                  }`}
                >
                  {item.name}
                </button>
              ))}
              <div className="border-t border-gray-200 pt-4 mt-4">
                <button className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors duration-200">
                  Connexion
                </button>
                <button className="block w-full text-left px-3 py-2 rounded-md text-base font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors duration-200 mt-2">
                  S'inscrire
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

// Footer simplifié
const FooterBasic = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg mr-3">
                <span className="text-white text-xl font-bold">🎓</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">UVA Togo</h3>
                <p className="text-sm text-gray-400">Université Virtuelle Africaine</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              Démocratiser l'accès à une éducation technologique de qualité pour tous les africains.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Programmes</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>🛡️ Cybersécurité</li>
              <li>🤖 Intelligence Artificielle</li>
              <li>⛓️ Blockchain</li>
              <li>📊 Data Science</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Ressources</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>🔬 Laboratoires Virtuels</li>
              <li>📚 Bibliothèque Numérique</li>
              <li>🚀 Incubateur</li>
              <li>🏆 Certifications</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>📧 contact@uva-togo.edu</li>
              <li>📞 +228 XX XX XX XX</li>
              <li>📍 Lomé, Togo</li>
              <li>🌐 www.uva-togo.edu</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 Université Virtuelle Africaine. Tous droits réservés. 🇹🇬
          </p>
        </div>
      </div>
    </footer>
  );
};

// Page placeholder
const PlaceholderPage = ({ title, description }) => (
  <div className="min-h-screen bg-gray-50 pt-16">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">{title}</h1>
        <p className="text-lg text-gray-600 mb-8">{description}</p>
        <div className="bg-white rounded-2xl shadow-lg p-12">
          <div className="text-6xl mb-6">🚧</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Page en Construction</h2>
          <p className="text-gray-600 mb-8">
            Cette page sera bientôt disponible avec toutes les fonctionnalités avancées.
          </p>
          <p className="text-sm text-gray-500">
            Pour accéder à la version complète, installez d'abord toutes les dépendances 
            en suivant le guide d'installation.
          </p>
        </div>
      </div>
    </div>
  </div>
);

function AppBasic() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomeBasic />;
      case 'programmes':
        return <PlaceholderPage 
          title="Programmes de Formation" 
          description="Découvrez nos formations d'excellence en technologies émergentes" 
        />;
      case 'laboratoires':
        return <PlaceholderPage 
          title="Laboratoires Virtuels" 
          description="Environnements de simulation pour pratiquer en toute sécurité" 
        />;
      case 'bibliotheque':
        return <PlaceholderPage 
          title="Bibliothèque Numérique" 
          description="Plus de 1000 ressources éducatives de qualité" 
        />;
      case 'incubateur':
        return <PlaceholderPage 
          title="Incubateur de Startups" 
          description="Accompagnement entrepreneurial et financement" 
        />;
      case 'about':
        return <PlaceholderPage 
          title="À Propos de l'UVA" 
          description="Notre mission et notre vision pour l'éducation en Afrique" 
        />;
      default:
        return <HomeBasic />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <HeaderBasic currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <FooterBasic />
    </div>
  );
}

export default AppBasic;
