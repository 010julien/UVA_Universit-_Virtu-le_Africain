import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  ChevronDownIcon,
  AcademicCapIcon,
  BeakerIcon,
  BookOpenIcon,
  RocketLaunchIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';

const Navigation = ({ isMobile = false, onLinkClick }) => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const dropdownRef = useRef(null);
  const mouseLeaveTimeoutRef = useRef(null);

  const navigation = [
    { 
      name: 'Accueil', 
      href: '/',
      icon: AcademicCapIcon
    },
    { 
      name: 'Programmes', 
      href: '/programmes',
      icon: AcademicCapIcon,
      dropdown: [
        { 
          name: 'Cybersécurité', 
          href: '/programmes/cybersecurity',
          description: 'Protection des systèmes et données',
          icon: '🛡️'
        },
        { 
          name: 'Intelligence Artificielle', 
          href: '/programmes/ai',
          description: 'Machine Learning et Deep Learning',
          icon: '🤖'
        },
        { 
          name: 'Blockchain', 
          href: '/programmes/blockchain',
          description: 'Technologies décentralisées',
          icon: '⛓️'
        },
        { 
          name: 'Data Science', 
          href: '/programmes/data-science',
          description: 'Analyse et visualisation de données',
          icon: '📊'
        }
      ]
    },
    { 
      name: 'Laboratoires', 
      href: '/laboratoires',
      icon: BeakerIcon,
      dropdown: [
        { 
          name: 'Laboratoires Virtuels', 
          href: '/virtual-lab',
          icon: '🧪',
          description: 'Environnements de test interactifs'
        },
        { 
          name: 'Simulations', 
          href: '/laboratoires',
          icon: '🔬',
          description: 'Expériences pratiques guidées'
        }
      ]
    },
    { 
      name: 'Bibliothèque', 
      href: '/bibliotheque',
      icon: BookOpenIcon
    },
    { 
      name: 'Incubateur', 
      href: '/incubateur',
      icon: RocketLaunchIcon
    },
    { 
      name: 'À propos', 
      href: '/about',
      icon: InformationCircleIcon
    }
  ];

  // Fermer le dropdown quand on clique à l'extérieur
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Fermer le dropdown avec Escape
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setActiveDropdown(null);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('keydown', handleEscape);
      if (mouseLeaveTimeoutRef.current) {
        clearTimeout(mouseLeaveTimeoutRef.current);
      }
    };
  }, []);

  const handleDropdownToggle = (itemName) => {
    setActiveDropdown(activeDropdown === itemName ? null : itemName);
  };

  const handleLinkClick = (href) => {
    console.log('Navigation clicked:', href);
    // Clear any pending timeout
    if (mouseLeaveTimeoutRef.current) {
      clearTimeout(mouseLeaveTimeoutRef.current);
    }
    setActiveDropdown(null);
    if (onLinkClick) onLinkClick();
  };

  const handleProgrammaticNavigation = (href) => {
    console.log('Programmatic navigation to:', href);
    // Clear any pending timeout
    if (mouseLeaveTimeoutRef.current) {
      clearTimeout(mouseLeaveTimeoutRef.current);
    }
    setActiveDropdown(null);
    navigate(href);
    if (onLinkClick) onLinkClick();
  };

  const handleMouseEnter = (itemName) => {
    // Clear any pending timeout
    if (mouseLeaveTimeoutRef.current) {
      clearTimeout(mouseLeaveTimeoutRef.current);
    }
    setActiveDropdown(itemName);
  };

  const handleMouseLeave = () => {
    // Add a small delay before closing to allow clicks to register
    mouseLeaveTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  const isActive = (href) => {
    if (href === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(href);
  };

  if (isMobile) {
    return (
      <nav className="flex flex-col space-y-1" role="navigation" aria-label="Navigation mobile">
        {navigation.map((item) => (
          <div key={item.name}>
            {item.dropdown ? (
              <div>
                <button
                  onClick={() => handleDropdownToggle(item.name)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                    isActive(item.href)
                      ? 'text-primary-600 bg-primary-50 dark:text-primary-400 dark:bg-primary-900/20'
                      : 'text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                  aria-expanded={activeDropdown === item.name}
                  aria-haspopup="true"
                >
                  <div className="flex items-center">
                    <item.icon className="h-5 w-5 mr-3" aria-hidden="true" />
                    {item.name}
                  </div>
                  <ChevronDownIcon 
                    className={`h-4 w-4 transform transition-transform duration-200 ${
                      activeDropdown === item.name ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                
                <AnimatePresence>
                  {activeDropdown === item.name && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="ml-4 mt-1 space-y-1"
                    >
                      {item.dropdown.map((subItem) => (
                        <Link
                          key={subItem.name}
                          to={subItem.href}
                          onClick={() => handleLinkClick(subItem.href)}
                          className="flex items-center px-3 py-2 rounded-md text-sm text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-200"
                        >
                          <span className="mr-3 text-lg" aria-hidden="true">{subItem.icon}</span>
                          <div>
                            <div className="font-medium">{subItem.name}</div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">{subItem.description}</div>
                          </div>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                to={item.href}
                onClick={() => handleLinkClick(item.href)}
                className={`flex items-center px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                  isActive(item.href)
                    ? 'text-primary-600 bg-primary-50 dark:text-primary-400 dark:bg-primary-900/20'
                    : 'text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                <item.icon className="h-5 w-5 mr-3" aria-hidden="true" />
                {item.name}
              </Link>
            )}
          </div>
        ))}
      </nav>
    );
  }

  // Navigation desktop
  return (
    <nav className="hidden md:flex items-center space-x-8" role="navigation" aria-label="Navigation principale">
      {/* Lien de test direct */}
      {/* <div
        onClick={() => {
          console.log('Test direct navigation to cybersecurity');
          navigate('/programmes/cybersecurity');
        }}
        className="bg-red-500 text-white px-2 py-1 rounded text-xs cursor-pointer hover:bg-red-600"
      >
        TEST CYBER
      </div> */}
      {navigation.map((item) => (
        <div key={item.name} className="relative" ref={item.dropdown ? dropdownRef : null}>
          {item.dropdown ? (
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter(item.name)}
              onMouseLeave={handleMouseLeave}
            >
              <button
                onClick={() => handleDropdownToggle(item.name)}
                className={`nav-link flex items-center space-x-1 ${
                  isActive(item.href) ? 'active' : ''
                }`}
                aria-expanded={activeDropdown === item.name}
                aria-haspopup="true"
              >
                <span>{item.name}</span>
                <ChevronDownIcon 
                  className={`h-4 w-4 transform transition-transform duration-200 ${
                    activeDropdown === item.name ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              
              <AnimatePresence>
                {activeDropdown === item.name && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 py-2 z-50"
                    role="menu"
                    aria-orientation="vertical"
                  >
                    {item.dropdown.map((subItem) => (
                      <div
                        key={subItem.name}
                        className="relative flex items-center px-4 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-primary-900/20 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200 cursor-pointer"
                        role="menuitem"
                      >
                        {/* Bouton invisible qui capture tous les clics */}
                        <button
                          className="absolute inset-0 w-full h-full bg-transparent border-none cursor-pointer z-10"
                          onMouseDown={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            console.log('Button mousedown:', subItem.href);
                            navigate(subItem.href);
                            setActiveDropdown(null);
                          }}
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            console.log('Button click:', subItem.href);
                            navigate(subItem.href);
                            setActiveDropdown(null);
                          }}
                          aria-label={`Aller à ${subItem.name}`}
                        />
                        
                        {/* Contenu visuel */}
                        <span className="mr-4 text-2xl" aria-hidden="true">{subItem.icon}</span>
                        <div>
                          <div className="font-semibold">{subItem.name}</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{subItem.description}</div>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <Link
              to={item.href}
              onClick={() => handleLinkClick(item.href)}
              className={`nav-link ${isActive(item.href) ? 'active' : ''}`}
            >
              {item.name}
            </Link>
          )}
        </div>
      ))}
    </nav>
  );
};

export default Navigation;
