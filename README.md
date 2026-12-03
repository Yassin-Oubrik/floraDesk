# FloraDesk

**FloraDesk** est une application web de gestion d'inventaire destinée aux pépinières. Elle permet de gérer les plantes, suivre les stocks, consulter les statistiques et obtenir des informations météorologiques pour adapter l'entretien des plantes.

## Fonctionnalités principales

### Gestion des plantes
- Afficher la liste des plantes.
- Ajouter une nouvelle plante.
- Modifier les informations d'une plante.
- Supprimer une plante.
- Rechercher par nom commun ou scientifique.
- Filtrer par catégorie.
- Trier selon différents critères.
- Identifier les plantes en stock critique lorsque la quantité est inférieure ou égale à 5.

### Tableau de bord
- Nombre total de références.
- Nombre total d'unités en stock.
- Valeur financière totale du stock en DH.

### Météo
- Rechercher une ville au Maroc.
- Afficher la température actuelle.
- Afficher la vitesse du vent.
- Afficher les précipitations.
- Fournir des conseils simples pour l'entretien des plantes selon les conditions météorologiques.
- Gérer les erreurs de recherche.

### Validation
- Validation des champs du formulaire.
- Utilisation des expressions régulières (Regex).
- Affichage des messages d'erreur.
- Vérification des données avant l'ajout ou la modification.

## Technologies utilisées

- HTML5
- Tailwind CSS
- JavaScript Vanilla (ES Modules)
- JSON
- Open-Meteo API

## Structure du projet

```text
floraDesk/
│
├── assets/
│   ├── images/
│   │   ├── img1.png
│   │   └── img2.png
│   │
│   └── js/
│       ├── app.js
│       ├── crud.js
│       ├── Meteo.js
│       ├── plants.js
│       ├── ui.js
│       └── validation.js
│
├── data/
│   └── plants.json
│
├── src/
│   ├── input.css
│   └── output.css
│
├── .gitignore
├── color.md
├── index.html
├── package-lock.json
├── package.json
└── README.md
```

## Installation

### 1. Cloner le projet

```bash
git clone https://github.com/Yassin-Oubrik/floraDesk.git
```

### 2. Accéder au dossier

```bash
cd floraDesk
```

### 3. Installer les dépendances

```bash
npm install
```

### 4. Lancer Tailwind CSS

```bash
npm run dev
```

### 5. Lancer l'application

Ouvrir le fichier `index.html` avec l'extension **Live Server** de VS Code.

> Live Server est recommandé pour permettre le chargement des données depuis `plants.json` avec Fetch API.

## API météorologique

FloraDesk utilise **Open-Meteo**, une API météorologique gratuite qui ne nécessite aucune clé API.

- [Geocoding API](https://open-meteo.com/en/docs/geocoding-api) : recherche des villes et récupération des coordonnées géographiques.
- [Forecast API](https://open-meteo.com/en/docs) : récupération des informations météorologiques actuelles.

## Scripts disponibles

```bash
npm run dev
```

Lance Tailwind CSS en mode développement.

```bash
npm run build
```

Génère le fichier CSS optimisé pour la production.

## Auteur

**Yassine OUBRIK**

Projet individuel – Développement Digital

Année : 2026