# dev-web

Dépôt regroupant mes travaux pratiques (TP) du cours de développement web. Il suit une progression : d'abord le JavaScript et la manipulation du DOM sur des pages statiques, puis une mise en page avec Bootstrap, et enfin des applications React qui consomment une API.

## À propos du projet

L'objectif est d'apprendre à construire des interfaces web de plus en plus complètes :

- **JavaScript et DOM** : lire des champs de formulaire, réagir aux clics, afficher des résultats, valider des saisies.
- **Mise en page** : créer un site responsive avec HTML, CSS et Bootstrap.
- **React** : découper une interface en composants, gérer l'état avec `useState`, récupérer des données avec `useEffect` et `fetch`, et gérer les cas de chargement et d'erreur.

## Sommaire

- [TP1 : bases de JavaScript](#tp1--bases-de-javascript)
- [TP2 : DOM et événements](#tp2--dom-et-événements)
- [Colle : site Riot Games](#colle--site-riot-games)
- [TP4 : sélecteur de films (React)](#tp4--sélecteur-de-films-react)
- [TP5 : Hall of Movies (React)](#tp5--hall-of-movies-react)
- [Projet : To-Do App (MERN)](#projet--to-do-app-mern)
- [Technologies](#technologies)
- [Lancer les projets](#lancer-les-projets)

---

## TP1 : bases de JavaScript

### Exercice 1 : QCM « Test sur HTML et CSS »

Questions à choix multiple et à choix simple. Trois boutons : réinitialiser les réponses, afficher le corrigé, afficher le résultat.

![TP1 ex1](screenshots/tp1-ex1.png)

Après un clic sur « Afficher le corrigé » :

![TP1 ex1, corrigé](screenshots/tp1-ex1-corrige.png)

Après un clic sur « Afficher le résultat » : une fenêtre indique pour chaque question si la réponse est correcte, puis le score sur 5 (ici 0/5, car aucune réponse n'a été cochée).

![TP1 ex1, résultat](screenshots/tp1-ex1-resultat.png)

### Exercice 2 : vérification d'une adresse e-mail

Vérifie qu'il y a un seul `@`, au moins un chiffre et une lettre avant le `@`, et un point après le `@`.

![TP1 ex2](screenshots/tp1-ex2.png)

Avec une adresse valide :

![TP1 ex2, résultat](screenshots/tp1-ex2-resultat.png)

### Exercice 3 : tri d'une liste

Trie la liste `[5, 6, 9, 1, 7, 3, 5]` par ordre croissant. Le résultat est écrit dans la console du navigateur (la page elle-même reste vide).

![TP1 ex3, console](screenshots/tp1-ex3.png)

### Exercice 4 : somme des temps

Additionne trois durées (heures, minutes, secondes) et affiche le total en jours, heures, minutes et secondes.

![TP1 ex4](screenshots/tp1-ex4.png)

Exemple : 1 h 45 min 30 s + 2 h 30 min 45 s + 20 h 50 min 50 s = 1 jour 1 h 7 min 5 s.

![TP1 ex4, résultat](screenshots/tp1-ex4-resultat.png)

---

## TP2 : DOM et événements

### Exercice 1 : changer la couleur d'un texte

Un titre, une phrase et un bouton qui change la couleur du texte en rouge.

![TP2 ex1](screenshots/tp2-ex1.png)

### Exercice 2 : afficher et masquer

Deux boutons, « afficher » et « masquer ».

![TP2 ex2](screenshots/tp2-ex2.png)

Après un clic sur « afficher », le texte « ce text peut s'afficher ou se masquer » apparaît. Le bouton « masquer » le fait disparaître.

![TP2 ex2, texte affiché](screenshots/tp2-ex2-afficher.png)

### Exercice 3 : formulaire

Un formulaire avec un nom, un e-mail et un bouton « soumettre ».

![TP2 ex3](screenshots/tp2-ex3.png)

### Exercice 4 : calculatrice

Calculatrice avec les quatre opérations, effacement et retour arrière.

![TP2 ex4](screenshots/tp2-ex4.png)

Exemple : `7 * 8 =` donne 56.

![TP2 ex4, résultat](screenshots/tp2-ex4-resultat.png)

### Exercice 5 : carrousel d'images

Un dé affiché sous forme d'images, avec des flèches pour passer à l'image précédente ou suivante.

![TP2 ex5](screenshots/tp2-ex5.png)

### Exercice 6 : menu déroulant

Un bouton « Mon menu » qui déroule une liste.

![TP2 ex6](screenshots/tp2-ex6.png)

### Exercice 7 : chronomètre

Affiche le temps écoulé en secondes.

![TP2 ex7](screenshots/tp2-ex7.png)

### Exercice 8 : survol

Un carré qui réagit au passage de la souris.

![TP2 ex8](screenshots/tp2-ex8.png)

### Exercice 9 : ajout d'éléments

Un champ de saisie et un bouton « Ajouter ».

![TP2 ex9](screenshots/tp2-ex9.png)

### Exercice 10 : fenêtre modale

Un bouton « Ouvrir » qui affiche une notification dans une fenêtre modale.

![TP2 ex10](screenshots/tp2-ex10.png)

### Exercice 11 : filtrage

Un champ de recherche qui filtre une liste de produits.

![TP2 ex11](screenshots/tp2-ex11.png)

### Exercice 12 : mise en page responsive

Affiche la largeur de la fenêtre. Une publicité n'est visible que sur grand écran.

![TP2 ex12](screenshots/tp2-ex12.png)

### Exercice 13 : barre de progression

Une barre qui se remplit après un clic sur « Démarrer ».

![TP2 ex13](screenshots/tp2-ex13.png)

### Exercice 14 : glisser-déposer

Des éléments à déplacer d'une zone à l'autre.

![TP2 ex14](screenshots/tp2-ex14.png)

### Exercice 15 : changement de thème

Un bouton « Changer de thème ».

![TP2 ex15](screenshots/tp2-ex15.png)

---

## Colle : site Riot Games

Site thématique sur Riot Games (League of Legends, Valorant) construit avec Bootstrap : barre de navigation, actualités, liste des jeux, section recrutement, pied de page, formulaire de connexion et page de profil.

Page d'accueil :

![Colle, accueil](screenshots/colle-index.jpg)

Fenêtre de connexion (« Se connecter ») :

![Colle, connexion](screenshots/colle-login.png)

Page de profil : le nom d'utilisateur saisi est mémorisé dans le navigateur puis affiché ici.

![Colle, profil](screenshots/colle-profile.png)

---

## TP4 : sélecteur de films (React)

Une liste déroulante contient les films populaires de TMDB. Quand on choisit un film, une carte affiche son affiche, son titre et son synopsis.
Notions utilisées : `useState`, `useEffect`, `fetch`, rendu conditionnel, gestion du chargement et des erreurs.

![TP4, accueil](screenshots/tp4-accueil.png)

![TP4, film sélectionné](screenshots/tp4-film.png)

---

## TP5 : Hall of Movies (React)

Une grille responsive affiche tous les films populaires de TMDB, en français, avec leur affiche et leur titre. Les cartes ont un effet au survol.
Notions utilisées : `map` avec `key`, CSS Grid, paramètre `language=fr-FR` de l'API.

![TP5, grille](screenshots/tp5-grille.png)

---
## Projet : To-Do App (MERN)

Application full-stack de gestion de tâches (React, Node.js, Express, MongoDB Atlas, JWT).

Le projet complet se trouve dans le dossier [`tps/mern-todo-app`](tps/mern-todo-app). Vous y trouverez un `README.md` avec les fonctionnalités et les instructions pour le lancer.

---

## Technologies

HTML5, CSS3, JavaScript, Bootstrap 5, React 19, Vite, ESLint, API TMDB, Node.js, Express, MongoDB Atlas.

## Lancer les projets

### TP1, TP2 et colle

Pages statiques : ouvrez simplement le fichier `.html` dans votre navigateur.

- `tp1/exN/exN.html`
- `tp2/exN/exN.html`
- `colle(tp1 et tp2)/assets/index.html`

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
