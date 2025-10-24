# 🚀 Guide d'Installation - Université Virtuelle Africaine

## ⚠️ Problème Actuel
L'application ne peut pas démarrer car certaines dépendances ne sont pas installées.

## 🔧 Solution Rapide

### Option 1: Script Automatique (Recommandé)
1. Double-cliquez sur le fichier `install-dependencies.bat`
2. Attendez que l'installation se termine
3. Lancez `npm start`

### Option 2: Installation Manuelle
Ouvrez un terminal dans le dossier du projet et exécutez ces commandes une par une :

```bash
# Dépendances principales
npm install react-router-dom@^6.20.1
npm install @heroicons/react@^2.0.18
npm install framer-motion@^10.16.16
npm install gsap@^3.12.2

# Tailwind CSS et plugins
npm install -D tailwindcss@^3.3.6 postcss@^8.4.32 autoprefixer@^10.4.16
npm install -D @tailwindcss/forms@^0.5.7 @tailwindcss/typography@^0.5.10

# Dépendances optionnelles
npm install lucide-react@^0.294.0
```

### Option 3: Installation Complète
```bash
npm install
```

## 🎯 Après l'Installation

1. **Démarrer l'application :**
   ```bash
   npm start
   ```

2. **Ouvrir dans le navigateur :**
   ```
   http://localhost:3000
   ```

## 🔍 Vérification
L'application devrait se lancer sans erreurs et afficher :
- ✅ Page d'accueil avec animations
- ✅ Navigation fonctionnelle
- ✅ Toutes les pages accessibles

## 🆘 En Cas de Problème

### Erreur "Module not found"
- Vérifiez que toutes les dépendances sont installées
- Supprimez `node_modules` et `package-lock.json`, puis relancez `npm install`

### Erreur Tailwind CSS
- Vérifiez que les plugins Tailwind sont installés
- Redémarrez le serveur de développement

### Port 3000 déjà utilisé
```bash
npm start -- --port 3001
```

## 📞 Support
Si vous rencontrez des difficultés, vérifiez :
1. Version de Node.js (16+)
2. Version de npm (8+)
3. Permissions d'écriture dans le dossier

---
**🇹🇬 Université Virtuelle Africaine - Togo**
