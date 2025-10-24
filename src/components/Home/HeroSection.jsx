import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { 
  SparklesIcon, 
  PlayIcon, 
  RocketLaunchIcon,
  ArrowRightIcon,
  CpuChipIcon,
  GlobeAltIcon,
  ChevronDownIcon,
  ArrowDownIcon
} from '@heroicons/react/24/outline';
import { useAccessibility, useIntersectionObserver } from '../../hooks/useAccessibility';
import OptimizedImage from '../common/OptimizedImage';

const HeroSection = () => {
  const heroRef = useRef(null);
  const floatingElementsRef = useRef([]);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const { prefersReducedMotion, announceToScreenReader } = useAccessibility();
  const [setRef, isInView] = useIntersectionObserver({ threshold: 0.1 });
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    // GSAP animations for floating elements
    floatingElementsRef.current.forEach((el, index) => {
      if (el) {
        gsap.to(el, {
          y: -20,
          duration: 2 + index * 0.5,
          repeat: -1,
          yoyo: true,
          ease: "power2.inOut",
          delay: index * 0.3
        });
      }
    });

    // Background gradient animation
    gsap.to(heroRef.current, {
      backgroundPosition: "200% center",
      duration: 20,
      repeat: -1,
      ease: "none"
    });
  }, [prefersReducedMotion]);

  const handleVideoPlay = () => {
    setIsVideoPlaying(true);
    announceToScreenReader('Lecture de la vidéo de présentation');
  };

  const scrollToContent = () => {
    const nextSection = document.getElementById('programmes-section');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
      announceToScreenReader('Navigation vers la section programmes');
    }
  };

  const stats = [
    
  ];

  const features = [
   
  ];

  return (
    <section 
      ref={(el) => {
        heroRef.current = el;
        setRef(el);
      }}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950"
      role="banner"
      aria-label="Section d'accueil de l'Université Virtuelle Africaine"
    >
      
      {/* Futuristic Tech Background */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Neural Network Lines */}
        <div className="absolute inset-0">
          <svg className="w-full h-full opacity-10" viewBox="0 0 1000 1000">
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.5"/>
                <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.8"/>
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.5"/>
              </linearGradient>
            </defs>
            <path d="M100,200 Q300,100 500,200 T900,200" stroke="url(#lineGradient)" strokeWidth="2" fill="none"/>
            <path d="M200,400 Q400,300 600,400 T1000,400" stroke="url(#lineGradient)" strokeWidth="1.5" fill="none"/>
            <path d="M50,600 Q250,500 450,600 T850,600" stroke="url(#lineGradient)" strokeWidth="1" fill="none"/>
            <circle cx="200" cy="200" r="4" fill="#3b82f6" opacity="0.6"/>
            <circle cx="500" cy="200" r="3" fill="#8b5cf6" opacity="0.7"/>
            <circle cx="800" cy="200" r="2" fill="#f59e0b" opacity="0.5"/>
            <circle cx="300" cy="400" r="3" fill="#3b82f6" opacity="0.5"/>
            <circle cx="600" cy="400" r="4" fill="#8b5cf6" opacity="0.6"/>
            <circle cx="150" cy="600" r="2" fill="#f59e0b" opacity="0.7"/>
          </svg>
        </div>
        
        {/* Holographic Panels */}
        <div className="absolute top-20 left-20 w-64 h-40 bg-gradient-to-br from-cyan-500/10 to-blue-500/5 rounded-lg border border-cyan-400/20 backdrop-blur-sm transform rotate-12"></div>
        <div className="absolute bottom-32 right-16 w-48 h-32 bg-gradient-to-br from-purple-500/10 to-pink-500/5 rounded-lg border border-purple-400/20 backdrop-blur-sm transform -rotate-6"></div>
        <div className="absolute top-1/2 right-1/4 w-32 h-48 bg-gradient-to-br from-emerald-500/10 to-teal-500/5 rounded-lg border border-emerald-400/20 backdrop-blur-sm transform rotate-45"></div>
        
        {/* Floating Tech Elements */}
        {!prefersReducedMotion && [...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute ${
              i % 4 === 0 ? 'w-6 h-6 bg-gradient-to-br from-cyan-400/20 to-blue-400/10 rounded border border-cyan-400/30' :
              i % 4 === 1 ? 'w-4 h-4 bg-gradient-to-br from-purple-400/20 to-pink-400/10 rounded-full border border-purple-400/30' :
              i % 4 === 2 ? 'w-8 h-2 bg-gradient-to-r from-emerald-400/20 to-teal-400/10 rounded-full border border-emerald-400/30' :
              'w-3 h-8 bg-gradient-to-b from-amber-400/20 to-orange-400/10 rounded border border-amber-400/30'
            }`}
            style={{
              left: `${5 + Math.random() * 90}%`,
              top: `${5 + Math.random() * 90}%`,
            }}
            animate={{
              y: [-30, 30, -30],
              x: [-15, 15, -15],
              rotate: [0, 360, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              delay: i * 0.3,
            }}
          />
        ))}
        
        {/* Matrix Rain Effect */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(90deg, transparent 98%, rgba(34, 197, 94, 0.3) 100%)',
            backgroundSize: '20px 20px',
            animation: 'matrix-rain 20s linear infinite'
          }}></div>
        </div>
        
        {/* Glowing Orbs */}
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-gradient-to-br from-blue-500/10 via-purple-500/5 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-gradient-to-br from-emerald-500/10 via-cyan-500/5 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-purple-500/5 via-pink-500/3 to-transparent rounded-full blur-3xl"></div>
      </div>

      {/* Main Content */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center justify-center text-center hero-content">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 30 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8 md:mb-12"
        >
          {/* Tech Status Badge */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: isInView ? 1 : 0, rotate: isInView ? 0 : -180 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mt-[5rem] inline-flex items-center px-6 py-3 rounded-2xl bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 backdrop-blur-md border border-cyan-400/30 text-white mb-8 text-sm font-mono shadow-2xl"
            role="status"
            aria-live="polite"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/10 to-purple-400/10 rounded-2xl blur-xl"></div>
            <div className="relative flex items-center">
              <div className="w-3 h-3 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full mr-3 animate-pulse shadow-lg shadow-green-400/50"></div>
              <span className="text-cyan-300 mr-2">[SYSTEM_ONLINE]</span>
              <span className="text-white font-semibold">🇹🇬 UVA.TOGO.ACADEMY</span>
            </div>
          </motion.div>

          {/* Holographic Title */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 50 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative mb-8"
          >
            <h1 className="text-1xl md:text-6xl lg:text-6xl font-black text-center max-w-6xl mx-auto leading-tight">
              <span className="block text-white mb-4 font-sans tracking-wide">
                UNIVERSITÉ VIRTUELLE
              </span>
              <span className="block bg-gradient-to-r from-amber-400 via-orange-400 to-red-400 bg-clip-text text-transparent font-bold">
                AFRICAINE
              </span>
              <span className="block text-2xl md:text-1xl lg:text-1xl text-cyan-400 font-light mt-6 tracking-wide">
                🇹🇬 Excellence • Innovation • Avenir
              </span>
            </h1>
            
           
          </motion.div>

          {/* Cyber Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="max-w-4xl mx-auto mb-[5rem]"
          >
            <div className="bg-gradient-to-r mb-[3rem] from-slate-800/50 via-slate-700/30 to-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-600/30 p-6 shadow-2xl">
              <p className="text-lg md:text-xl text-slate-300 leading-relaxed font-mono text-center" style={{ fontSize: "15px" }}>
                <span className="text-cyan-400 font-semibold">[INITIALIZING]</span> Formation avancée en technologies émergentes
                <br />
                <span className="text-purple-400 font-semibold">[LOADING]</span> Cybersécurité • IA • Blockchain • Data Science
                <br />
                <span className="text-emerald-400 font-semibold">[READY]</span> Excellence académique • Certification internationale
              </p>
            </div>
          </motion.div>

          

          {/* Cyber Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12 w-full max-w-3xl mx-auto"
          >
            <Link to="/register">
              <motion.button
                whileHover={!prefersReducedMotion ? { scale: 1.05, y: -3 } : {}}
                whileTap={!prefersReducedMotion ? { scale: 0.95 } : {}}
                className="group relative px-10 py-5 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 text-white font-black rounded-2xl shadow-2xl hover:shadow-cyan-400/30 transition-all duration-500 overflow-hidden border border-cyan-400/50"
                onClick={() => announceToScreenReader('Redirection vers la page d\'inscription')}
              >
                {/* Animated Background */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Glitch Lines */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute top-0 left-0 w-full h-0.5 bg-cyan-300 animate-pulse"></div>
                  <div className="absolute bottom-0 right-0 w-full h-0.5 bg-purple-300 animate-pulse"></div>
                </div>
                
                <span className="relative flex items-center font-mono text-lg tracking-wider">
                  <span className="text-cyan-300 mr-2">&gt;</span>
                  INITIALIZE_LEARNING
                  <ArrowRightIcon className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform duration-300" />
                </span>
              </motion.button>
            </Link>
            
            <motion.button
              whileHover={!prefersReducedMotion ? { scale: 1.05, y: -3 } : {}}
              whileTap={!prefersReducedMotion ? { scale: 0.95 } : {}}
              className="group relative px-10 py-5 bg-gradient-to-r from-slate-800/80 to-slate-700/60 backdrop-blur-md text-white font-black rounded-2xl border-2 border-emerald-400/50 hover:border-emerald-400 shadow-xl hover:shadow-emerald-400/20 transition-all duration-500 overflow-hidden"
              onClick={() => {
                const programsSection = document.getElementById('programmes-section');
                if (programsSection) {
                  programsSection.scrollIntoView({ behavior: 'smooth' });
                  announceToScreenReader('Navigation vers les programmes');
                }
              }}
              aria-label="Explorer les programmes"
            >
              {/* Scan Lines */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-400/10 to-transparent animate-pulse"></div>
              </div>
              
              <span className="relative flex items-center font-mono text-lg tracking-wider">
                <span className="text-emerald-400 mr-2">[SCAN]</span>
                EXPLORE_PROGRAMS
                <ChevronDownIcon className="ml-3 h-6 w-6 group-hover:translate-y-1 transition-transform duration-300" />
              </span>
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 30 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 mb-12 md:mb-16"
          role="region"
          aria-label="Caractéristiques principales de l'université"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
              transition={{ duration: 0.6, delay: 1.1 + index * 0.1 }}
              whileHover={!prefersReducedMotion ? { scale: 1.05 } : {}}
              className="glass rounded-2xl p-4 md:p-6 hover-glow transition-all duration-300"
              tabIndex="0"
              role="article"
              aria-labelledby={`feature-${index}-title`}
            >
              <div className="bg-gradient-to-r from-primary-400 to-secondary-400 w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center mb-3 md:mb-4 mx-auto">
                <feature.icon className="h-5 w-5 md:h-6 md:w-6 text-white" aria-hidden="true" />
              </div>
              <h3 id={`feature-${index}-title`} className="text-lg md:text-xl font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-primary-100 text-sm md:text-base">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 30 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8"
          role="region"
          aria-label="Statistiques de l'université"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: isInView ? 1 : 0, scale: isInView ? 1 : 0.8 }}
              transition={{ duration: 0.6, delay: 1.4 + index * 0.1 }}
              className="text-center p-4 rounded-lg hover:bg-white/5 transition-colors duration-300"
              tabIndex="0"
              role="article"
              aria-label={`${stat.number} ${stat.label}`}
            >
              <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-1 md:mb-2">
                {stat.number}
              </div>
              <div className="text-primary-200 text-xs md:text-sm lg:text-base">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: isInView ? 1 : 0 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-4 md:bottom-8 left-1/2 transform -translate-x-1/2 focus:outline-none focus:ring-4 focus:ring-white/50 rounded-full p-2"
        onClick={scrollToContent}
        aria-label="Faire défiler vers le contenu suivant"
        tabIndex="0"
      >
        <motion.div
          animate={!prefersReducedMotion ? { y: [0, 10, 0] } : {}}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center hover:border-white/70 transition-colors duration-300"
        >
          <motion.div
            animate={!prefersReducedMotion ? { y: [0, 12, 0] } : {}}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-white/70 rounded-full mt-2"
          />
        </motion.div>
        <ArrowDownIcon className="h-4 w-4 text-white/70 mx-auto mt-2" aria-hidden="true" />
      </motion.button>
    </section>
  );
};

export default HeroSection;
