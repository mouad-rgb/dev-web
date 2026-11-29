# dev-web

Travaux pratiques (TP) du cours de développement web : HTML, CSS, JavaScript, Bootstrap et React.

## Contenu

| Dossier | Sujet | Technologies |
| --- | --- | --- |
| `tp1/` | Bases de JavaScript : QCM, validation d'e-mail, tri de liste (ex1 à ex4) | HTML, CSS, JavaScript |
| `tp2/` | DOM et événements : 15 exercices, dont une calculatrice (ex4) | HTML, CSS, JavaScript |
| `colle/` | Site thématique Riot Games avec un formulaire de connexion et une page de profil | HTML, CSS, Bootstrap, JavaScript |
| `tp4/` | Sélecteur de films : choisir un film populaire dans une liste déroulante pour afficher son affiche et son synopsis | React, Vite, API TMDB |
| `tp5/` | « Hall of Movies » : grille de films populaires avec affiches et titres (en français) | React, Vite, API TMDB |

## Lancer TP1, TP2 et colle

Ce sont des pages statiques, aucune installation n'est nécessaire. Ouvrez le fichier `.html` de l'exercice dans votre navigateur :

- `tp1/exN/exN.html` (et `tp1/ex1/ex1.html` pour le QCM)
- `tp2/exN/exN.html`
- `colle/assets/index.html` (page de profil : `colle/assets/profile.html`)

## Lancer TP4 et TP5 (React + Vite)

### Prérequis

- [Node.js](https://nodejs.org/) 20 ou plus récent, avec npm
- Un compte [TMDB](https://www.themoviedb.org/) gratuit et une clé d'API (Paramètres, puis API)

### Installation

Depuis la racine du dépôt, placez-vous dans le TP à lancer (`tp4` ou `tp5`) :

```bash
cd tp4
npm install
```

### Clé d'API

Les deux TP lisent la clé TMDB depuis une variable d'environnement. La clé n'est **jamais versionnée** : `.env` est listé dans `.gitignore`.

1. Copiez le fichier d'exemple :
   ```bash
   cp .env.example .env
   ```
   (Sous Windows sans shell Unix, copiez le fichier et renommez-le `.env` à la main.)
2. Ouvrez `.env` et remplacez la valeur par votre propre clé :
   ```
   VITE_TMDB_API_KEY=votre_cle_ici
   ```
   Sans guillemets, et sans espace autour du `=`.

> Ne mettez jamais votre vraie clé dans `.env.example`, dans ce README, ni dans aucun fichier envoyé sur Git.

### Démarrer l'application

```bash
npm run dev
```

Ouvrez ensuite l'adresse locale affichée dans le terminal (en général `http://localhost:5173`).
Si vous modifiez `.env`, arrêtez le serveur et relancez `npm run dev` : Vite ne lit ce fichier qu'au démarrage.

### Autres commandes

| Commande | Rôle |
| --- | --- |
| `npm run build` | Build de production dans `dist/` |
| `npm run preview` | Sert localement le build de production |
| `npm run lint` | Lance ESLint |

### Dépannage

- **La page affiche « Error: ... »** : vérifiez que `.env` existe dans le dossier du TP (`tp4/` ou `tp5/`), que la clé est correcte et que vous avez relancé `npm run dev` après l'avoir créé. Une erreur 401 signifie que TMDB a refusé la clé.
- **« Loading... » ne disparaît jamais** : vérifiez votre connexion internet et la console du navigateur (F12).
- **Chaque TP a son propre `.env`** : si vous lancez les deux, créez le fichier dans les deux dossiers.

## Source des données

Les données et affiches des films proviennent de [The Movie Database (TMDB)](https://www.themoviedb.org/). Ce projet utilise l'API TMDB mais n'est ni approuvé ni certifié par TMDB.

## Auteur

Mouad ([@mouad-rgb](https://github.com/mouad-rgb))
