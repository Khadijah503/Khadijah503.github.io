# Portfolio de Khadidiatou Diome

Site en ligne : https://khadijah503.github.io

Site React (Vite), publié automatiquement sur GitHub Pages à chaque push sur `main`.

## Mettre à jour le contenu

- **Textes, projets, expériences, distinctions** : `src/data.js`.
- **Photo** : déposer une image carrée nommée `photo.jpg` dans `public/` (sur GitHub : dossier `public`, « Add file », « Upload files »). Sans photo, les initiales s'affichent.
- **CV** : remplacer `public/CV_Khadidiatou_DIOME.pdf` et l'aperçu `public/cv-apercu.jpg`.
- **Captures d'un projet** : `public/projets/<id>/`, puis les déclarer dans `src/data.js`.

## Statistiques et alertes

Dans `src/data.js`, objet `site` :
- `goatcounter` : nom du compte GoatCounter pour suivre les visites et les téléchargements du CV ;
- `notifyEndpoint` : adresse d'un formulaire Formspree pour recevoir un e-mail à chaque téléchargement du CV.

## Développement

```
npm install
npm run dev
```
