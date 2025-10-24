@echo off
echo Installation des dépendances pour l'Université Virtuelle Africaine...
echo.

echo Installation des dépendances principales...
npm install react-router-dom@^6.20.1
npm install @heroicons/react@^2.0.18
npm install framer-motion@^10.16.16
npm install gsap@^3.12.2

echo.
echo Installation de Tailwind CSS et plugins...
npm install -D tailwindcss@^3.3.6 postcss@^8.4.32 autoprefixer@^10.4.16
npm install -D @tailwindcss/forms@^0.5.7 @tailwindcss/typography@^0.5.10

echo.
echo Installation des dépendances optionnelles...
npm install lucide-react@^0.294.0

echo.
echo Installation terminée ! Vous pouvez maintenant lancer l'application avec: npm start
pause
