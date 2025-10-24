import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { 
  Bars3Icon, 
  XMarkIcon, 
  AcademicCapIcon,
  UserIcon,
  ChevronDownIcon,
  MagnifyingGlassIcon,
  BellIcon,
  SunIcon,
  MoonIcon
} from '@heroicons/react/24/outline';
import { useAccessibility, useScrollAnimation } from '../../hooks/useAccessibility';
import { useTheme } from '../../contexts/ThemeContext';
import Navigation from './Navigation';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef(null);
  const { prefersReducedMotion, announceToScreenReader } = useAccessibility();
  const { scrollDirection } = useScrollAnimation();
  const { isDarkMode, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fermer le menu mobile avec Escape
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape' && isOpen) {
        setIsOpen(false);
        announceToScreenReader('Menu mobile fermé');
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, announceToScreenReader]);

  const toggleMobileMenu = () => {
    setIsOpen(!isOpen);
    announceToScreenReader(isOpen ? 'Menu mobile fermé' : 'Menu mobile ouvert');
  };

  const handleLinkClick = () => {
    setIsOpen(false);
  };


  return (
    <motion.header
      ref={headerRef}
      initial={{ y: -100 }}
      animate={{ 
        y: 0,
        opacity: scrollDirection === 'down' && isScrolled ? 0.95 : 1
      }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg border-b border-gray-100 dark:border-gray-800' 
          : 'bg-white/10 dark:bg-gray-900/10 backdrop-blur-sm'
      }`}
      role="banner"
      aria-label="Navigation principale"
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" role="navigation">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <motion.div
            whileHover={!prefersReducedMotion ? { scale: 1.05 } : {}}
            className="flex items-center"
          >
            <Link 
              to="/" 
              className="flex items-center space-x-2 md:space-x-3 focus:outline-none focus:ring-4 focus:ring-blue-500/50 rounded-lg "
              aria-label="Retour à l'accueil - Université Virtuelle Africaine"
              onClick={handleLinkClick}
            >
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 md:p-3 rounded-lg shadow-lg">
                <AcademicCapIcon className="h-6 w-6 md:h-8 md:w-8 text-white" aria-hidden="true" />
              </div>
              <div className="hidden sm:block">
                <h1 className={`text-lg md:text-xl font-bold transition-colors duration-200 ${
                  isScrolled ? 'text-gray-900 dark:text-white' : 'text-white'
                }`}>UVA</h1>
                
              </div>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center">
            <Navigation onLinkClick={handleLinkClick} />
          </div>

          {/* Test Link
          <Link 
            to="/programmes/cybersecurity" 
            className="text-white bg-red-500 px-2 py-1 rounded text-sm"
            onClick={() => console.log('Test link clicked')}
          >
            TEST
          </Link> */}

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Search Button */}
            <motion.button
              whileHover={!prefersReducedMotion ? { scale: 1.05 } : {}}
              whileTap={!prefersReducedMotion ? { scale: 0.95 } : {}}
              className={`p-2 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-4 focus:ring-blue-500/50 ${
                isScrolled 
                  ? 'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800' 
                  : 'text-gray-300 hover:text-white hover:bg-white/10 dark:hover:bg-gray-800/10'
              }`}
              aria-label="Rechercher"
            >
              <MagnifyingGlassIcon className="h-5 w-5" aria-hidden="true" />
            </motion.button>

            {/* Theme Toggle */}
            <motion.button
              whileHover={!prefersReducedMotion ? { scale: 1.05 } : {}}
              whileTap={!prefersReducedMotion ? { scale: 0.95 } : {}}
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-4 focus:ring-blue-500/50 ${
                isScrolled 
                  ? 'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800' 
                  : 'text-gray-300 hover:text-white hover:bg-white/10 dark:hover:bg-gray-800/10'
              }`}
              aria-label={isDarkMode ? 'Activer le mode clair' : 'Activer le mode sombre'}
            >
              {isDarkMode ? (
                <SunIcon className="h-5 w-5" aria-hidden="true" />
              ) : (
                <MoonIcon className="h-5 w-5" aria-hidden="true" />
              )}
            </motion.button>

            {/* Auth Buttons */}
            <Link
              to="/login"
              className={`font-medium transition-colors duration-200 focus:outline-none focus:ring-4 focus:ring-blue-500/50 rounded-lg px-3 py-2 ${
                isScrolled 
                  ? 'text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400' 
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              Connexion
            </Link>
            <Link
              to="/register"
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              S'inscrire
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <motion.button
              whileTap={!prefersReducedMotion ? { scale: 0.95 } : {}}
              onClick={toggleMobileMenu}
              className={`p-2 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-4 focus:ring-primary-500/50 ${
                isScrolled 
                  ? 'text-gray-700 hover:text-primary-600 hover:bg-gray-100' 
                  : 'text-gray-300 hover:text-white hover:bg-white/10'
              }`}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            >
              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Bars3Icon className="h-6 w-6" aria-hidden="true" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="md:hidden bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-t border-gray-100 dark:border-gray-800 shadow-lg"
              role="menu"
              aria-orientation="vertical"
            >
              <div className="px-4 py-6 space-y-4">
                <Navigation isMobile={true} onLinkClick={handleLinkClick} />
                
                {/* Mobile Actions */}
                <div className="border-t border-gray-200 dark:border-gray-700 pt-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <button
                      className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200"
                      aria-label="Rechercher"
                    >
                      <MagnifyingGlassIcon className="h-5 w-5" aria-hidden="true" />
                      <span>Rechercher</span>
                    </button>
                    
                    <button
                      onClick={toggleTheme}
                      className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200"
                      aria-label={isDarkMode ? 'Mode clair' : 'Mode sombre'}
                    >
                      {isDarkMode ? (
                        <SunIcon className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <MoonIcon className="h-5 w-5" aria-hidden="true" />
                      )}
                      <span>{isDarkMode ? 'Mode clair' : 'Mode sombre'}</span>
                    </button>
                  </div>
                  
                  <div className="space-y-2">
                    <Link
                      to="/login"
                      className="block w-full text-center px-4 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-200 font-medium"
                      onClick={handleLinkClick}
                      role="menuitem"
                    >
                      Connexion
                    </Link>
                    <Link
                      to="/register"
                      className="block w-full text-center btn-primary"
                      onClick={handleLinkClick}
                      role="menuitem"
                    >
                      S'inscrire
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
};

export default Header;
