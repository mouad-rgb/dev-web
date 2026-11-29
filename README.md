# dev-web

Dépôt regroupant mes travaux pratiques (TP) du cours de développement web. Il suit une progression : d'abord le JavaScript et la manipulation du DOM sur des pages statiques, puis une mise en page avec Bootstrap, et enfin des applications React qui consomment une API.

## À propos du projet

L'objectif est d'apprendre à construire des interfaces web de plus en plus complètes :

- **JavaScript et DOM** : lire des champs de formulaire, réagir aux clics, afficher des résultats, valider des saisies.
- **Mise en page** : créer un site responsive avec HTML, CSS et Bootstrap.
- **React** : découper une interface en composants, gérer l'état avec `useState`, récupérer des données avec `useEffect` et `fetch`, et gérer les cas de chargement et d'erreur.

## Contenu

### TP1 — Bases de JavaScript

- **ex1** : QCM « Test sur HTML et CSS » avec correction des réponses.
- **ex2** : vérification d'une adresse e-mail (un seul `@`, caractères avant `@`, un point après `@`).
- **ex3** : tri d'une liste de nombres par ordre croissant.
- **ex4** : « Somme des temps » : additionne trois durées (heures, minutes, secondes) et affiche le total en jours, heures, minutes et secondes.

### TP2 — DOM et événements

Quinze exercices sur la manipulation de la page : affichage de texte, calculatrice (ex4), fenêtre modale de notification (ex10), filtrage d'éléments (ex11), mini-pages et petits composants interactifs.

### Colle — Site Riot Games

Site thématique sur Riot Games (League of Legends, Valorant) construit avec Bootstrap : barre de navigation, sections d'images, formulaire de connexion et page de profil. Le nom d'utilisateur saisi est mémorisé dans le navigateur puis affiché sur la page de profil.

### TP4 — Sélecteur de films (React)

Une liste déroulante contient les films populaires de TMDB. Quand on choisit un film, une carte affiche son affiche, son titre et son synopsis.
Notions utilisées : `useState`, `useEffect`, `fetch`, rendu conditionnel, gestion du chargement et des erreurs.

### TP5 — « Hall of Movies » (React)

Une grille responsive affiche tous les films populaires de TMDB, en français, avec leur affiche et leur titre. Les cartes ont un effet au survol.
Notions utilisées : `map` avec `key`, CSS Grid, paramètre `language=fr-FR` de l'API.

## Technologies

HTML5, CSS3, JavaScript, Bootstrap 5, React 19, Vite, ESLint, API TMDB.

## Lancer les projets

### TP1, TP2 et colle

Pages statiques : ouvrez simplement le fichier `.html` dans votre navigateur.

- `tp1/exN/exN.html`
- `tp2/exN/exN.html`
- `colle/assets/index.html`

### TP4 et TP5

Prérequis : [Node.js](https://nodejs.org/) 20 ou plus récent, et une clé d'API gratuite sur [TMDB](https://www.themoviedb.org/) (Paramètres, puis API).

```bash
cd tp4        # ou tp5
npm install
cp .env.example .env
```

Ouvrez ensuite `.env` et mettez votre clé, sans guillemets :

```
VITE_TMDB_API_KEY=votre_cle_ici
```

Puis lancez l'application :

```bash
npm run dev
```

Ouvrez l'adresse affichée dans le terminal (en général `http://localhost:5173`). Si vous modifiez `.env`, relancez `npm run dev`.

La clé n'est jamais envoyée sur Git : `.env` est dans `.gitignore`. Chaque TP a son propre `.env`.

Autres commandes : `npm run build` (build de production), `npm run preview`, `npm run lint`.

### Dépannage

- **« Error: ... » à l'écran** : vérifiez que `.env` existe dans le dossier du TP, que la clé est correcte et que le serveur a été relancé. Une erreur 401 signifie que la clé est refusée.
- **« Loading... » qui ne disparaît pas** : vérifiez votre connexion et la console du navigateur (F12).

## Source des données

Données et affiches fournies par [The Movie Database (TMDB)](https://www.themoviedb.org/). Ce projet utilise l'API TMDB mais n'est ni approuvé ni certifié par TMDB.

## Auteur

Mouad ([@mouad-rgb](https://github.com/mouad-rgb))
