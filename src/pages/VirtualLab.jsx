import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  BeakerIcon,
  PlayIcon,
  PauseIcon,
  StopIcon,
  CommandLineIcon,
  CpuChipIcon,
  ShieldCheckIcon,
  BugAntIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  TrophyIcon,
  ChartBarIcon,
  DocumentTextIcon
} from '@heroicons/react/24/outline';

const VirtualLab = () => {
  const [selectedLab, setSelectedLab] = useState(null);
  const [labStatus, setLabStatus] = useState('stopped'); // stopped, running, paused
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [terminalOutput, setTerminalOutput] = useState([]);
  const [userInput, setUserInput] = useState('');

  // Laboratoires disponibles
  const labs = [
    {
      id: 1,
      title: 'Test de Pénétration Web',
      category: 'Cybersécurité',
      difficulty: 'Intermédiaire',
      duration: '45 min',
      description: 'Apprenez à identifier et exploiter les vulnérabilités web communes',
      icon: ShieldCheckIcon,
      color: 'from-red-500 to-pink-500',
      tools: ['Burp Suite', 'OWASP ZAP', 'Nmap'],
      steps: [
        'Reconnaissance du site cible',
        'Scan des vulnérabilités',
        'Exploitation SQL Injection',
        'Test XSS',
        'Rapport de sécurité'
      ],
      commands: [
        'nmap -sV target.com',
        'sqlmap -u "http://target.com/login.php" --dbs',
        'curl -X POST "http://target.com/search" -d "q=<script>alert(1)</script>"'
      ]
    },
    {
      id: 2,
      title: 'Analyse de Malware',
      category: 'Cybersécurité',
      difficulty: 'Avancé',
      duration: '60 min',
      description: 'Analysez des échantillons de malware dans un environnement sécurisé',
      icon: BugAntIcon,
      color: 'from-purple-500 to-indigo-500',
      tools: ['IDA Pro', 'Wireshark', 'Volatility'],
      steps: [
        'Isolation de l\'échantillon',
        'Analyse statique',
        'Analyse dynamique',
        'Extraction des IOCs',
        'Rapport d\'analyse'
      ],
      commands: [
        'file malware.exe',
        'strings malware.exe | grep -i "http"',
        'volatility -f memory.dump pslist'
      ]
    },
    {
      id: 3,
      title: 'Configuration Réseau Sécurisé',
      category: 'Infrastructure',
      difficulty: 'Débutant',
      duration: '30 min',
      description: 'Configurez un réseau sécurisé avec pare-feu et VPN',
      icon: CpuChipIcon,
      color: 'from-blue-500 to-cyan-500',
      tools: ['pfSense', 'OpenVPN', 'Wireshark'],
      steps: [
        'Configuration du pare-feu',
        'Mise en place du VPN',
        'Test de connectivité',
        'Monitoring du trafic',
        'Validation sécuritaire'
      ],
      commands: [
        'iptables -A INPUT -p tcp --dport 22 -j ACCEPT',
        'openvpn --config client.ovpn',
        'tcpdump -i eth0 port 443'
      ]
    }
  ];

  // Timer effect
  useEffect(() => {
    let interval = null;
    if (labStatus === 'running') {
      interval = setInterval(() => {
        setTimeElapsed(time => time + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [labStatus]);

  const startLab = (lab) => {
    setSelectedLab(lab);
    setLabStatus('running');
    setCurrentStep(0);
    setScore(0);
    setTimeElapsed(0);
    setTerminalOutput([
      '🔬 Laboratoire virtuel UVA initialisé',
      `📋 Lab: ${lab.title}`,
      '🚀 Environnement prêt - Vous pouvez commencer',
      ''
    ]);
  };

  const pauseLab = () => {
    setLabStatus('paused');
  };

  const resumeLab = () => {
    setLabStatus('running');
  };

  const stopLab = () => {
    setLabStatus('stopped');
    setSelectedLab(null);
    setCurrentStep(0);
    setTerminalOutput([]);
  };

  const executeCommand = () => {
    if (!userInput.trim()) return;

    const newOutput = [...terminalOutput];
    newOutput.push(`$ ${userInput}`);

    // Simulate command execution
    if (selectedLab && selectedLab.commands.includes(userInput)) {
      newOutput.push('✅ Commande exécutée avec succès');
      newOutput.push('📊 Résultats disponibles dans le rapport');
      setScore(prev => prev + 20);
      
      if (currentStep < selectedLab.steps.length - 1) {
        setCurrentStep(prev => prev + 1);
        newOutput.push(`🎯 Étape ${currentStep + 2}: ${selectedLab.steps[currentStep + 1]}`);
      } else {
        newOutput.push('🏆 Laboratoire terminé avec succès !');
        setLabStatus('stopped');
      }
    } else {
      newOutput.push('❌ Commande non reconnue ou incorrecte');
      newOutput.push('💡 Astuce: Vérifiez la syntaxe et réessayez');
    }

    newOutput.push('');
    setTerminalOutput(newOutput);
    setUserInput('');
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Débutant': return 'text-green-400 bg-green-400/20';
      case 'Intermédiaire': return 'text-yellow-400 bg-yellow-400/20';
      case 'Avancé': return 'text-red-400 bg-red-400/20';
      default: return 'text-gray-400 bg-gray-400/20';
    }
  };

  if (selectedLab) {
    return (
      <div className="min-h-screen bg-gray-900 text-white">
        {/* Lab Header */}
        <div className="bg-gray-800 border-b border-gray-700 p-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className={`bg-gradient-to-r ${selectedLab.color} p-2 rounded-lg`}>
                <selectedLab.icon className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">{selectedLab.title}</h1>
                <p className="text-gray-400">{selectedLab.category} • {selectedLab.difficulty}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm">
                <ClockIcon className="h-4 w-4" />
                <span>{formatTime(timeElapsed)}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <TrophyIcon className="h-4 w-4" />
                <span>{score} pts</span>
              </div>
              
              <div className="flex items-center space-x-2">
                {labStatus === 'running' ? (
                  <button
                    onClick={pauseLab}
                    className="flex items-center space-x-1 px-3 py-1 bg-yellow-600 hover:bg-yellow-700 rounded-lg transition-colors"
                  >
                    <PauseIcon className="h-4 w-4" />
                    <span>Pause</span>
                  </button>
                ) : (
                  <button
                    onClick={resumeLab}
                    className="flex items-center space-x-1 px-3 py-1 bg-green-600 hover:bg-green-700 rounded-lg transition-colors"
                  >
                    <PlayIcon className="h-4 w-4" />
                    <span>Reprendre</span>
                  </button>
                )}
                
                <button
                  onClick={stopLab}
                  className="flex items-center space-x-1 px-3 py-1 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
                >
                  <StopIcon className="h-4 w-4" />
                  <span>Arrêter</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto p-6 grid lg:grid-cols-3 gap-6">
          {/* Steps Panel */}
          <div className="lg:col-span-1">
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <ChartBarIcon className="h-5 w-5 mr-2" />
                Progression
              </h3>
              
              <div className="space-y-3">
                {selectedLab.steps.map((step, index) => (
                  <div
                    key={index}
                    className={`flex items-center space-x-3 p-3 rounded-lg border ${
                      index === currentStep
                        ? 'bg-blue-500/20 border-blue-500/50 text-blue-300'
                        : index < currentStep
                        ? 'bg-green-500/20 border-green-500/50 text-green-300'
                        : 'bg-gray-700/50 border-gray-600 text-gray-400'
                    }`}
                  >
                    {index < currentStep ? (
                      <CheckCircleIcon className="h-5 w-5 text-green-400" />
                    ) : index === currentStep ? (
                      <div className="h-5 w-5 border-2 border-blue-400 rounded-full animate-pulse" />
                    ) : (
                      <div className="h-5 w-5 border-2 border-gray-600 rounded-full" />
                    )}
                    <span className="text-sm">{step}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-gray-700">
                <h4 className="text-sm font-medium text-gray-300 mb-2">Outils disponibles:</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedLab.tools.map((tool, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-700 text-gray-300 text-xs rounded-lg"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Terminal Panel */}
          <div className="lg:col-span-2">
            <div className="bg-gray-900 rounded-xl border border-gray-700 overflow-hidden">
              <div className="bg-gray-800 px-4 py-2 border-b border-gray-700 flex items-center space-x-2">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                <CommandLineIcon className="h-4 w-4 text-gray-400 ml-2" />
                <span className="text-sm text-gray-400">Terminal UVA</span>
              </div>
              
              <div className="p-4 h-96 overflow-y-auto bg-black font-mono text-sm">
                {terminalOutput.map((line, index) => (
                  <div key={index} className="mb-1">
                    {line.startsWith('$') ? (
                      <span className="text-green-400">{line}</span>
                    ) : line.startsWith('✅') ? (
                      <span className="text-green-300">{line}</span>
                    ) : line.startsWith('❌') ? (
                      <span className="text-red-300">{line}</span>
                    ) : line.startsWith('🎯') ? (
                      <span className="text-blue-300">{line}</span>
                    ) : line.startsWith('🏆') ? (
                      <span className="text-yellow-300">{line}</span>
                    ) : (
                      <span className="text-gray-300">{line}</span>
                    )}
                  </div>
                ))}
                
                {labStatus === 'running' && (
                  <div className="flex items-center">
                    <span className="text-green-400 mr-2">$</span>
                    <input
                      type="text"
                      value={userInput}
                      onChange={(e) => setUserInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && executeCommand()}
                      className="flex-1 bg-transparent text-white outline-none"
                      placeholder="Tapez votre commande..."
                      autoFocus
                    />
                  </div>
                )}
              </div>
              
              {labStatus === 'running' && (
                <div className="bg-gray-800 px-4 py-2 border-t border-gray-700">
                  <p className="text-xs text-gray-400">
                    💡 Astuce: Utilisez les commandes suggérées pour progresser dans le lab
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 rounded-2xl shadow-2xl">
              <BeakerIcon className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Laboratoires Virtuels
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Pratiquez vos compétences en cybersécurité dans des environnements simulés réalistes
          </p>
        </motion.div>

        {/* Labs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {labs.map((lab, index) => (
            <motion.div
              key={lab.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className={`h-2 bg-gradient-to-r ${lab.color}`}></div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`bg-gradient-to-r ${lab.color} p-3 rounded-xl`}>
                    <lab.icon className="h-6 w-6 text-white" />
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(lab.difficulty)}`}>
                    {lab.difficulty}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {lab.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm">
                  {lab.description}
                </p>
                
                <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
                  <span>{lab.category}</span>
                  <span>{lab.duration}</span>
                </div>
                
                <div className="mb-4">
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Outils:</p>
                  <div className="flex flex-wrap gap-1">
                    {lab.tools.slice(0, 3).map((tool, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded"
                      >
                        {tool}
                      </span>
                    ))}
                    {lab.tools.length > 3 && (
                      <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded">
                        +{lab.tools.length - 3}
                      </span>
                    )}
                  </div>
                </div>
                
                <button
                  onClick={() => startLab(lab)}
                  className={`w-full bg-gradient-to-r ${lab.color} text-white py-3 px-4 rounded-xl font-medium hover:shadow-lg transition-all duration-200 flex items-center justify-center space-x-2`}
                >
                  <PlayIcon className="h-4 w-4" />
                  <span>Démarrer le Lab</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white"
        >
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <BeakerIcon className="h-12 w-12 mx-auto mb-4 opacity-80" />
              <h3 className="text-xl font-bold mb-2">Environnements Réalistes</h3>
              <p className="text-blue-100">
                Simulateurs fidèles aux conditions réelles du terrain
              </p>
            </div>
            <div>
              <ShieldCheckIcon className="h-12 w-12 mx-auto mb-4 opacity-80" />
              <h3 className="text-xl font-bold mb-2">Sécurisé & Isolé</h3>
              <p className="text-blue-100">
                Environnements sandboxés pour une pratique en toute sécurité
              </p>
            </div>
            <div>
              <TrophyIcon className="h-12 w-12 mx-auto mb-4 opacity-80" />
              <h3 className="text-xl font-bold mb-2">Certification</h3>
              <p className="text-blue-100">
                Obtenez des badges et certificats validant vos compétences
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default VirtualLab;
