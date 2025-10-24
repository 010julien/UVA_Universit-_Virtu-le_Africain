import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  AcademicCapIcon,
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline';
// Temporary icons replacement
const FacebookIcon = ({ className }) => <div className={className}>📘</div>;
const TwitterIcon = ({ className }) => <div className={className}>🐦</div>;
const LinkedinIcon = ({ className }) => <div className={className}>💼</div>;
const YoutubeIcon = ({ className }) => <div className={className}>📺</div>;

const Footer = () => {
  const footerLinks = {
    programmes: [
      { name: 'Cybersécurité', href: '/programmes/cybersecurity' },
      { name: 'Intelligence Artificielle', href: '/programmes/ai' },
      { name: 'Blockchain', href: '/programmes/blockchain' },
      { name: 'Data Science', href: '/programmes/data-science' }
    ],
    ressources: [
      { name: 'Bibliothèque Numérique', href: '/bibliotheque' },
      { name: 'Laboratoires Virtuels', href: '/laboratoires' },
      { name: 'MOOC', href: '/mooc' },
      { name: 'Webinaires', href: '/webinaires' }
    ],
    support: [
      { name: 'Centre d\'aide', href: '/help' },
      { name: 'FAQ', href: '/faq' },
      { name: 'Contact', href: '/contact' },
      { name: 'Support Technique', href: '/support' }
    ],
    
  };

  const socialLinks = [
    { name: 'Facebook', icon: FacebookIcon, href: '#' },
    { name: 'Twitter', icon: TwitterIcon, href: '#' },
    { name: 'LinkedIn', icon: LinkedinIcon, href: '#' },
    { name: 'YouTube', icon: YoutubeIcon, href: '#' }
  ];

  return (
    <footer className="bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300">
      {/* Newsletter Section */}
      <div className="bg-gradient-to-r from-primary-600 to-secondary-600 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-2xl font-bold text-white mb-4"
            >
              Restez informé de nos dernières actualités
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-primary-100 mb-8 max-w-2xl mx-auto"
            >
              Recevez les dernières informations sur nos programmes, événements et opportunités d'apprentissage
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
            >
              <input
                type="email"
                placeholder="Votre adresse email"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 dark:text-white bg-white dark:bg-gray-700 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white dark:focus:ring-blue-400 border border-transparent dark:border-gray-600"
              />
              <button className="bg-white dark:bg-gray-800 text-primary-600 dark:text-primary-400 font-medium px-6 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200">
                S'abonner
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Logo and Description */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="flex items-center space-x-3 mb-6"
              >
                <div className="bg-gradient-to-r from-primary-600 to-secondary-600 p-3 rounded-lg">
                  <AcademicCapIcon className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white dark:text-white">UVA</h3>
                  <p className="text-sm text-gray-400 dark:text-gray-300">Université Virtuelle Africaine</p>
                </div>
              </motion.div>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-gray-300 dark:text-gray-300 mb-6 leading-relaxed"
              >
                Pionnière de l'éducation numérique en Afrique, l'UVA forme la prochaine génération d'experts en cybersécurité, intelligence artificielle et technologies émergentes.
              </motion.p>

              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="space-y-3"
              >
                <div className="flex items-center space-x-3 text-gray-300 dark:text-gray-300">
                  <MapPinIcon className="h-5 w-5 text-primary-400 dark:text-primary-400" />
                  <span>Lomé, Togo</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-300 dark:text-gray-300">
                  <PhoneIcon className="h-5 w-5 text-primary-400 dark:text-primary-400" />
                  <span>+228 XX XX XX XX</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-300 dark:text-gray-300">
                  <EnvelopeIcon className="h-5 w-5 text-primary-400 dark:text-primary-400" />
                  <span>contact@uva-africa.edu</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-300 dark:text-gray-300">
                  <GlobeAltIcon className="h-5 w-5 text-primary-400 dark:text-primary-400" />
                  <span>www.uva-africa.edu</span>
                </div>
              </motion.div>
            </div>

            {/* Footer Links */}
            {Object.entries(footerLinks).map(([category, links], index) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * (index + 1) }}
              >
                <h4 className="text-lg font-semibold mb-6 capitalize text-white dark:text-white">
                  {category.replace('_', ' ')}
                </h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.name}>
                      <Link
                        to={link.href}
                        className="text-gray-300 dark:text-gray-300 hover:text-primary-400 dark:hover:text-primary-400 transition-colors duration-200"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800 dark:border-gray-700 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-gray-400 dark:text-gray-400 text-sm mb-4 md:mb-0"
            >
              © 2024 Université Virtuelle Africaine. Tous droits réservés.
            </motion.p>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex space-x-4"
            >
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    className="text-gray-400 dark:text-gray-400 hover:text-primary-400 dark:hover:text-primary-400 transition-colors duration-200"
                    aria-label={social.name}
                  >
                    <IconComponent className="h-5 w-5" />
                  </a>
                );
              })}
            </motion.div>

            {/* Legal Links */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex space-x-6 text-sm text-gray-400 dark:text-gray-400 mt-4 md:mt-0"
            >
              <Link to="/privacy" className="hover:text-primary-400 dark:hover:text-primary-400 transition-colors duration-200">
                Confidentialité
              </Link>
              <Link to="/terms" className="hover:text-primary-400 dark:hover:text-primary-400 transition-colors duration-200">
                Conditions d'utilisation
              </Link>
              <Link to="/cookies" className="hover:text-primary-400 dark:hover:text-primary-400 transition-colors duration-200">
                Cookies
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
