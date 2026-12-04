# FloraDesk 🌿

**FloraDesk** est une application web de gestion d'inventaire destinée aux pépinières. Elle permet de centraliser la gestion des plantes, suivre les stocks, consulter les indicateurs clés et obtenir des informations météorologiques afin d'adapter l'entretien des plantes aux conditions climatiques.

L'application a été développée en **HTML5, Tailwind CSS et JavaScript Vanilla (ES Modules)**, sans framework JavaScript.

## Démonstration

L'application est accessible en ligne :

**[Accéder à FloraDesk](https://yassin-oubrik.github.io/floraDesk/)**

---

## Captures d'écran

### 1. Tableau de bord

![Tableau de bord FloraDesk](assets/images/dashbord.png)

### 2. Gestion des plantes

![Gestion des plantes](assets/images/plants.png)

### 3. Ajout d'une plante

![Ajout d'une plante](assets/images/ajouter.webp)

### 4. Modification d'une plante

![Modification d'une plante](assets/images/modifier.webp)

### 5. Stock critique

![Stock critique](assets/images/critique.webp)

### 6. Module météo

![Module météo](assets/images/meteo.webp)

### 7. Gestion des erreurs

![Message d'erreur](assets/images/erreur.webp)

---

## Fonctionnalités principales

### 1. Gestion des plantes

- Afficher la liste des plantes depuis un fichier JSON.
- Ajouter une nouvelle plante.
- Modifier les informations d'une plante existante.
- Supprimer une plante après confirmation.
- Rechercher une plante par son nom commun ou scientifique.
- Filtrer les plantes par catégorie.
- Trier les plantes selon différents critères.
- Afficher automatiquement un badge **« Stock critique »** lorsque la quantité est inférieure ou égale à 5.

### 2. Tableau de bord et KPIs

Le tableau de bord présente des indicateurs clés calculés dynamiquement à partir des données de l'inventaire :

- **Nombre total de références :** nombre de plantes différentes en stock.
- **Quantité totale :** nombre global d'unités disponibles.
- **Valeur financière du stock :** valeur totale de l'inventaire calculée en DH.

Les calculs utilisent les méthodes JavaScript adaptées, notamment `reduce()` et `filter()`.

### 3. Module météo

FloraDesk intègre l'API publique **Open-Meteo** pour consulter les conditions météorologiques selon la ville sélectionnée ou recherchée.

Fonctionnalités :

- Rechercher une ville au Maroc.
- Récupérer ses coordonnées géographiques.
- Afficher la température actuelle.
- Afficher la vitesse du vent.
- Consulter les précipitations.
- Proposer des conseils simples pour l'entretien des plantes selon les conditions météorologiques.
- Gérer les erreurs de recherche et les problèmes réseau.
- Afficher un indicateur de chargement pendant les requêtes.

### 4. Recherche, filtrage et tri

- Recherche dynamique par nom commun ou scientifique.
- Filtrage par catégorie.
- Tri alphabétique (A-Z / Z-A).
- Tri par prix.
- Tri par quantité en stock.
- Affichage d'un message adapté lorsqu'aucun résultat ne correspond aux critères.

### 5. Validation des formulaires

- Validation des champs avant l'enregistrement.
- Utilisation des expressions régulières (Regex).
- Vérification des données saisies.
- Affichage de messages d'erreur clairs.
- Prévention de l'ajout ou de la modification de données invalides.

### 6. Interface utilisateur

- Interface responsive adaptée aux ordinateurs, tablettes et mobiles.
- Affichage dynamique sans rechargement de la page.
- Feedback visuel lors des opérations.
- Organisation claire des informations.

---

## Technologies utilisées

| Technologie | Rôle dans le projet |
|---|---|
| HTML5 | Structure et sémantique de l'application |
| Tailwind CSS | Style et responsive design |
| JavaScript Vanilla | Logique métier et interactions DOM |
| JavaScript ES Modules | Organisation du code en modules |
| JSON | Source de données initiales |
| Fetch API | Chargement des données et consommation des API |
| Open-Meteo API | Récupération des informations météorologiques |
| Git | Gestion des versions |
| GitHub | Hébergement du code source et déploiement |
| Jira | Organisation et suivi des tâches |

---

## Architecture du projet

Le projet est organisé de manière modulaire afin de séparer les différentes responsabilités de l'application.

```text
floraDesk/
│
├── assets/
│   ├── images/
│   │   ├── ajouter.webp
│   │   ├── critique.webp
│   │   ├── dashbord.png
│   │   ├── erreur.webp
│   │   ├── img1.png
│   │   ├── img2.png
│   │   ├── meteo.webp
│   │   ├── modifier.webp
│   │   └── plants.png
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

### Rôle des fichiers JavaScript

- **app.js :** point d'entrée de l'application et initialisation des fonctionnalités.
- **plants.js :** gestion des données relatives aux plantes.
- **crud.js :** opérations d'ajout, de modification et de suppression.
- **ui.js :** affichage des données et mise à jour des éléments du DOM.
- **validation.js :** validation des formulaires et contrôle des champs avec Regex.
- **Meteo.js :** communication avec l'API Open-Meteo et récupération des données météorologiques.

---

## Installation et exécution

### Prérequis

- Node.js et npm installés.
- Visual Studio Code.
- Extension Live Server recommandée.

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

### 4. Lancer Tailwind CSS en mode développement

```bash
npm run dev
```

### 5. Lancer l'application

Ouvrir le fichier `index.html` avec l'extension **Live Server** de Visual Studio Code.

> Live Server permet de lancer l'application via un serveur local et facilite le chargement du fichier `plants.json` avec Fetch API.

---

## API météorologique

FloraDesk utilise **Open-Meteo**, une API météorologique publique et gratuite qui ne nécessite aucune clé API.

Deux services sont utilisés :

- **[Geocoding API](https://open-meteo.com/en/docs/geocoding-api)** : recherche d'une ville et récupération de ses coordonnées géographiques.
- **[Forecast API](https://open-meteo.com/en/docs)** : récupération des informations météorologiques actuelles.

### Fonctionnement

1. L'utilisateur saisit ou sélectionne une ville.
2. L'application recherche les coordonnées géographiques de cette ville.
3. Elle utilise ces coordonnées pour interroger l'API météo.
4. Les informations récupérées sont affichées dans l'interface.
5. En cas d'erreur, un message adapté est présenté à l'utilisateur.

---

## Scripts disponibles

### Mode développement

```bash
npm run dev
```

Lance Tailwind CSS en mode surveillance afin de générer automatiquement le CSS pendant le développement.

### Build de production

```bash
npm run build
```

Génère le fichier CSS optimisé pour la production.

---

## Gestion de projet

Le projet a été réalisé individuellement sur une période de cinq jours, avec une organisation inspirée de la méthode Agile.

### Planification du projet

Le travail a été organisé sur cinq jours selon trois sprints et une phase de finalisation.

| Période | Travail réalisé |
|---|---|
| Jour 1 — Sprint 1 | Initialisation du projet, Git/GitHub, structure HTML et interface responsive |
| Jours 2–3 — Sprint 2 | Chargement JSON, CRUD, validation Regex, stock et KPIs |
| Jour 4 — Sprint 3 | Intégration Open-Meteo, recherche, filtrage et tri |
| Jour 5 — Finalisation | Tests, corrections, responsive design, documentation et déploiement |

**[Consulter la planification du projet sur Jira](https://yassinoubrik21.atlassian.net/jira/software/projects/FLOR/boards/34/backlog)**

### Outils de gestion

- **Jira :** planification et suivi des tâches.
- **Git :** gestion des versions du code.
- **GitHub :** hébergement du dépôt et déploiement.
- **Commits conventionnels :** organisation de l'historique des modifications.

**[Consulter le backlog Jira](https://yassinoubrik21.atlassian.net/jira/software/projects/FLOR/boards/34/backlog)**

**[Consulter le dépôt GitHub](https://github.com/Yassin-Oubrik/floraDesk)**

---

## Tests fonctionnels

Les principaux scénarios de vérification concernent :

| Fonctionnalité | Scénario de test | Résultat attendu |
|---|---|---|
| Chargement JSON | Ouvrir l'application | Affichage des plantes |
| Ajout | Ajouter une plante valide | Nouvelle carte affichée |
| Modification | Modifier une plante | Informations mises à jour |
| Suppression | Confirmer la suppression | Plante retirée de la grille |
| Validation | Soumettre des données invalides | Affichage des erreurs |
| Stock critique | Définir une quantité inférieure ou égale à 5 | Badge « Stock critique » |
| KPIs | Modifier les données de l'inventaire | Indicateurs recalculés |
| Recherche | Saisir un nom de plante | Résultats correspondants |
| Filtrage | Sélectionner une catégorie | Plantes filtrées |
| Tri | Choisir un critère de tri | Liste réorganisée |
| Météo | Rechercher une ville valide | Informations météorologiques affichées |
| Erreur météo | Rechercher une ville introuvable | Message d'erreur adapté |

---

## Améliorations futures

Plusieurs évolutions peuvent être envisagées pour enrichir FloraDesk :

- Ajouter une base de données pour assurer la persistance des informations.
- Mettre en place un système d'authentification et de gestion des utilisateurs.
- Ajouter un suivi des dates d'arrosage.
- Intégrer un module de vente rapide et de calcul du chiffre d'affaires.
- Ajouter l'exportation de l'inventaire au format CSV.
- Mettre en place des tests automatisés.

---

## Auteur

**Yassine OUBRIK**

Projet individuel — Développement Digital

Année : 2026

---

*FloraDesk — Une gestion plus simple et intelligente de votre pépinière.*