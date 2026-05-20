# Calendrier Déménagement QDSi 2026

Application React pour planifier et suivre le déménagement des œuvres.
Données sauvegardées dans le navigateur (localStorage) — chaque utilisateur a ses propres données.

---

## Déploiement sur GitHub Pages (une seule fois)

### 1. Installer Node.js
Télécharge et installe **Node.js LTS** : https://nodejs.org/fr
→ Clique "LTS", installe avec les options par défaut. Redémarre le terminal après.

### 2. Installer Git
Télécharge et installe **Git** : https://git-scm.com/downloads
→ Installe avec les options par défaut.

### 3. Créer un repo GitHub
1. Crée un compte sur https://github.com si tu n'en as pas
2. Va sur https://github.com/new
3. Nom du repo : **qdsi-calendrier** (important — doit correspondre au `base` dans vite.config.js)
4. Laisse tout par défaut → clique **Create repository**

### 4. Ouvrir un terminal dans le dossier du projet

**Windows :** clic droit dans le dossier → "Ouvrir dans le terminal"
**Mac :** glisse le dossier sur Terminal, ou Cmd+Espace → Terminal → `cd /chemin/vers/qdsi-calendrier`

### 5. Initialiser et pousser le code

```bash
npm install
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/TON_USERNAME/qdsi-calendrier.git
git push -u origin main
```

> Remplace `TON_USERNAME` par ton nom d'utilisateur GitHub.

### 6. Déployer sur GitHub Pages

```bash
npm run deploy
```

→ Cette commande build le projet et pousse automatiquement sur la branche `gh-pages`.

### 7. Activer GitHub Pages

1. Va sur ton repo GitHub → onglet **Settings**
2. Section **Pages** (menu gauche)
3. Source : **Deploy from a branch**
4. Branch : **gh-pages** / **(root)**
5. Clique **Save**

→ Après 1-2 minutes, l'URL sera disponible :
**https://TON_USERNAME.github.io/qdsi-calendrier/**

Partage cette URL avec tes collègues — ils n'ont rien à installer.

---

## Mettre à jour l'application

Après avoir modifié le code :

```bash
git add .
git commit -m "Description des changements"
git push
npm run deploy
```

---

## Utiliser en local (sans déployer)

```bash
npm install
npm run dev
```
→ Ouvre http://localhost:5173

---

## Si ton repo GitHub s'appelle autrement que "qdsi-calendrier"

Modifie la ligne `base` dans `vite.config.js` :

```js
base: '/NOM_DE_TON_REPO/',
```

Puis relance `npm run deploy`.

---

## Structure du projet

```
qdsi-calendrier/
├── src/
│   ├── App.jsx           # Composant principal + logique
│   ├── Badge.jsx         # Badge de phase + indicateur sauvegarde
│   ├── CalView.jsx       # Vue calendrier mensuelle
│   ├── ListView.jsx      # Vue liste par semaine
│   ├── DetailPanel.jsx   # Panneau de détail / édition
│   ├── AddDayForm.jsx    # Formulaire ajout journée
│   ├── useStorage.js     # Hook localStorage
│   ├── data.js           # Données initiales et constantes
│   ├── main.jsx          # Point d'entrée React
│   └── index.css         # Styles globaux
├── index.html
├── vite.config.js        # ← modifier `base` si repo différent
├── package.json
└── README.md
```
