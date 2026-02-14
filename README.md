# ❤️ Valentine Heart Curve Visualization

Une magnifique visualisation interactive de la courbe en forme de cœur pour la Saint-Valentin ! Cette application web permet d'explorer l'équation mathématique qui génère une courbe en forme de cœur, avec un contrôle interactif du paramètre k.

## 🎯 Caractéristiques

- **Visualisation mathématique interactive** : Affichage d'une courbe en forme de cœur basée sur l'équation `y = x^(2/3) + 0.9 sin(kx) √(3 - x²)`
- **Widget de jauge animé** : Contrôle visuel du paramètre k de 0 à 500
- **Slider interactif** : Ajustement en temps réel de la forme du cœur
- **Design moderne** : Style glassmorphisme avec dégradés et animations fluides
- **Responsive design** : Optimisé pour desktop, tablette et mobile
- **High DPI support** : Rendu précis sur tous les écrans

## 🚀 Technologies utilisées

- React 18
- Vite
- HTML5 Canvas
- CSS3 (Glassmorphisme, animations)
- JavaScript ES6+

## 📦 Installation

```bash
# Cloner le dépôt
git clone https://github.com/votre-username/heart.git

# Aller dans le répertoire
cd heart

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

## 🎮 Utilisation

1. Ouvrez votre navigateur à l'adresse affichée (généralement `http://localhost:5173`)
2. Utilisez le slider pour faire varier le paramètre **k** de 0 à 500
3. Observez comment la courbe en forme de cœur se transforme en temps réel
4. Le widget de jauge affiche visuellement la valeur actuelle de k

## 📐 L'équation mathématique

La courbe est générée par l'équation :

```
y = x^(2/3) + 0.9 sin(kx) √(3 - x²)
```

Où **k** est un paramètre variable qui modifie l'oscillation de la courbe, créant des variations artistiques du cœur.

## 🎨 Captures d'écran

Le design utilise :

- Fond dégradé bleu-marine profond
- Cartes glassmorphiques avec effet de flou
- Dégradés rose-rouge pour les éléments interactifs
- Animations douces et transitions fluides
- Interface responsive pour tous les appareils

## 🛠️ Scripts disponibles

```bash
npm run dev      # Lance le serveur de développement
npm run build    # Compile pour la production
npm run preview  # Prévisualise le build de production
npm run lint     # Vérifie le code avec ESLint
```

## 📱 Responsive Design

L'application est entièrement responsive avec des breakpoints pour :

- 📱 Mobile (< 480px)
- 📱 Petit mobile (< 360px)
- 💻 Tablette (< 768px)
- 🖥️ Desktop (> 768px)

## 💝 Occasion spéciale

Ce projet a été créé pour la Saint-Valentin 2026 ! 🌹

## 📄 Licence

MIT

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou proposer une pull request.

---

Fait avec ❤️ pour la Saint-Valentin
