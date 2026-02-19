# 🔴 PokéPro - Advanced Pokédex SPA

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)
![PokeAPI](https://img.shields.io/badge/PokeAPI-FF0000?style=for-the-badge&logo=pokemon&logoColor=white)

Une application web "Single Page Application" (SPA) performante développée en **React / TypeScript**. Ce projet simule le fonctionnement d'un véritable Pokédex en interrogeant de multiples API externes et en gérant un système d'équipe persistante (limité à 6 Pokémon).

L'accent a été mis sur l'architecture du code, les performances (mise en cache locale, filtres `useMemo`) et une UI/UX premium ("Tech Dashboard", Dark Mode).

🎮 **[👉 VISITER LE POKÉDEX ICI (Live Demo) 👈](https://judoka104.github.io/pokedex-app/)**

---

## ✨ Fonctionnalités Avancées

* **Filtre Instantané (Zero-latency) :** Recherche en temps réel parmi +1000 Pokémon par nom ou ID, sans requête réseau supplémentaire grâce à l'algorithme couplé au Hook `useMemo`.
* **Traduction à la volée :** L'application croise les données de *PokebuildAPI* (pour le français) et *PokeAPI* (pour les données brutes) pour fournir une fiche 100% traduite.
* **Système d'Équipe Persistant :** Gestion globale via l'API `Context` de React. L'équipe est sauvegardée dans le `localStorage` via un Custom Hook. Les règles officielles s'appliquent (Max 6 Pokémon, pas de doublons purs).
* **Modales & Portails React :** Affichage des détails via une popup gérée par `createPortal`, échappant ainsi aux limitations CSS du DOM parent (z-index, transform).
* **Interactions Immersives :** * 🔊 Intégration de l'objet natif JS `Audio` pour jouer les cris officiels des Pokémon.
    * ✨ Bascule dynamique vers les sprites "Shiny" (Chromatiques).

---

## 🛠️ Architecture & Performances

* **React Router (`HashRouter`) :** Navigation fluide et persistance de l'état sans rechargement de page, optimisée pour le déploiement sur serveurs statiques (GitHub Pages).
* **Smart Caching :** L'index complet de la base de données est téléchargé une seule fois puis stocké dans le `localStorage`, réduisant les appels API ultérieurs à Zéro.
* **Typage Strict :** Interfaces TypeScript (`Pokemon`, `PokemonStat`, `PokemonType`) pour sécuriser les retours massifs et complexes de PokeAPI.

---
*Attrapez-les tous... mais avec du code propre !* 💻