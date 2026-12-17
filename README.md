# Portfolios L3 Génie Logiciel, ISI Dakar

Site statique (HTML, CSS, JavaScript natif, JSON), compatible GitHub Pages.

## Mise en route
1. Copiez le portfolio existant dans `students/Tbalde221/` (avec son `index.html`).
2. Ajoutez le logo : `assets/logo.png`.
3. Renseignez `repoUrl` en haut de `js/script.js`.
4. Testez : `python -m http.server`, puis http://localhost:8000
5. Publiez : Settings > Pages > Deploy from a branch > `main` / `(root)`.

## Contribuer
1. Forkez le dépôt, puis `git clone <url-de-votre-fork>`.
2. `git checkout -b ajout-votre-nom`
3. Créez `students/VotreIdentifiant/` avec un `index.html`.
4. Ajoutez votre entrée dans `data/students.json` :
```json
{ "name": "Prénom Nom", "folder": "VotreIdentifiant", "description": "",
  "photo": "", "portfolio": "students/VotreIdentifiant/index.html",
  "skills": [], "github": "", "linkedin": "" }
```
La photo est un chemin depuis la racine, ex. `students/VotreIdentifiant/img/photo.jpg`.

5. Testez la carte et vos liens.
6. `git add . && git commit -m "Ajout du portfolio de Prénom Nom" && git push -u origin ajout-votre-nom`
7. Ouvrez une Pull Request vers le dépôt principal.

## Règles
- Un seul dossier par étudiant, au nom identifiable, sans espaces ni accents.
- `index.html` obligatoire ; tous vos fichiers restent dans votre dossier.
- Chemins relatifs uniquement (pas de `/` au début).
- Ne modifiez pas les fichiers principaux sans autorisation (sauf votre entrée JSON).
- Chaque Pull Request est vérifiée avant intégration, y compris les scripts du portfolio.
