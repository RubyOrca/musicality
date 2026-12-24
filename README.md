# Musicality — L'Odyssée des Notes Magiques

Jeu web éducatif pour apprendre les bases du piano (enfant de 6 ans, CP) :
association touches/couleurs/sons, jusqu'à jouer « Au Clair de la Lune ».

## Utilisation

Ouvrir `index.html` dans un navigateur (aucun serveur ni build requis).

## Structure

| Fichier | Rôle |
|---|---|
| `index.html` | Jeu complet (page unique, autonome) |
| `CLAUDE.md` | Brief produit : univers, gameplay (3 niveaux), spécifications, progression pédagogique |
| `../_shared/agents/` | Rôles agents partagés (pédagogie, game design, visuel, QA) — voir `../_shared/README.md` |

## Développement

Voir `CLAUDE.md` pour le concept complet (héros « Octave », code couleur des notes,
niveaux Chasse aux Touches / Chant des Étoiles / Grand Concert).

## Installation sur tablette (PWA)

Le jeu est une PWA : servi en HTTP(S), il s'installe plein écran et fonctionne
hors ligne (service worker `sw.js`).

1. Servir le dossier : `python -m http.server 8500` (ou GitHub Pages).
2. Ouvrir l'URL sur la tablette → menu navigateur → « Ajouter à l'écran d'accueil ».
3. Après une première visite, le jeu marche sans connexion (les polices Google
   retombent sur les polices système hors ligne).

`index.html` se met à jour seul dès que la tablette est en ligne. Incrémenter `CACHE` dans `sw.js`
seulement si une icône ou `manifest.json` change.

## Réglages et progression (06/07/2026)

- **Son on/off** : bouton 🔊/🔇 fixe en haut à droite (persistant,
  `localStorage.musicality_sound`). Coupe synthèse Web Audio + voix.
- **Progression** : bouton 📊 → tableau par niveau (étoiles, record, essais,
  dernière session). Stocké dans `localStorage.musicality_profile`
  (`updateLevelStats()` appelé aux fins de niveau ; le meilleur résultat est
  conservé). Bouton « Réinitialiser » pour repartir de zéro (record de bulles compris).
- Barème étoiles : L1 10/20/30 bulles → 1/2/3 ⭐ ; L2 = vies restantes ;
  L3 = % de notes réussies (40/70/100 %).
