<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Instructions du projet Kinshima

## Mission

Ce dépôt contient le site public Kinshima. Les modifications doivent préserver l’identité visuelle narrative, la lisibilité, les liens existants et les variations responsive de toutes les pages.

## Stack

* Next.js 16 avec App Router.
* React 19 et TypeScript.
* CSS natif dans `kinshima.css` et `kinshima-subpages.css`.
* Export statique en production.
* Images locales dans `public/sites/kinshima`.
* Aucun framework CSS additionnel n’est nécessaire pour les composants de cette section.

## Structure à respecter

* `src/app/[...slug]/page.tsx` gère les routes dynamiques statiques.
* `KinshimaChrome.tsx` contient le cadre global, la navigation et le pied de page.
* `KinshimaSubpages.tsx` contient les pages et leurs données locales.
* `kinshima-pages.ts` contient les routes, titres, clans et Ordres.
* `page-image-manifest.json` contient les images disponibles pour chaque route.
* Les classes de page commencent généralement par `kp-`.
* Garder les modifications spécifiques à une sous-page dans `kinshima-subpages.css`.
* Garder les variables, polices, navigation, fondations globales et règles de cadre dans `kinshima.css`.

## Direction artistique

### Identité globale

L’interface est médiévale-narrative mais moderne : elle doit évoquer Kinshima, les arts martiaux, les royaumes, les clans et l’aventure sans abandonner une hiérarchie web claire.

* Utiliser les polices locales Kinshima Display pour les titres et Kinshima Light pour le texte courant.
* Préférer des fonds papier, des bleus profonds, des bleus pâles et des blancs lumineux.
* Utiliser `#123f70` comme bleu principal et `#1d78bd` comme bleu vif.
* Utiliser `#18232b` pour le texte principal sur les fonds clairs.
* Utiliser `#fbfaf7` pour le fond papier et `#f0ece5` pour les fonds profonds.
* Ajouter des dégradés bleus et des blancs translucides pour moderniser les blocs.
* Utiliser des ombres légères, pas des ombres noires ou des effets volumétriques lourds.
* Arrondir les cartes et médias avec 14 à 18 px lorsqu’ils appartiennent à une même famille.
* Conserver suffisamment de contraste pour les textes sur les cartes bleues, photographies sombres et fonds colorés.

### Typographie

* Les titres utilisent la police d’affichage Kinshima.
* Le corps utilise Kinshima Light.
* Utiliser `clamp()` pour les tailles de texte lorsque le contenu doit évoluer avec la largeur.
* Utiliser `text-wrap: balance` pour les titres courts et `text-wrap: pretty` pour les paragraphes longs.
* Ne pas imposer de hauteurs fixes aux blocs de texte.

### Mise en page

* Préférer Grid pour les structures bidimensionnelles et Flexbox pour les rangées simples.
* Préférer les pistes `minmax()`, `fr`, `gap`, `clamp()` et `aspect-ratio` aux grandes listes de largeurs fixes.
* Aligner les cartes par sous-grille ou par grilles cohérentes lorsque leurs contenus doivent partager une même hauteur.
* Respecter l’ordre logique du DOM : ne pas inverser visuellement des éléments interactifs ou les réordonner uniquement avec CSS.
* Préserver une présentation centrée pour les groupes courts, comme les trois Maîtres.
* Sur mobile, empiler les blocs et adapter les grilles à deux puis une colonne.
* Ne pas masquer les problèmes de débordement avec `overflow: hidden`; utiliser `overflow: clip` uniquement pour des médias ou cartes dont le contenu est volontairement contenu.

### Familles de couleurs

Les Doyens et les Guerriers au Médaillon utilisent ces cinq familles :

* Gris : `#aeb4bd`
* Or : `#d7ad4c`
* Vert : `#85b85e`
* Bleu : `#8ebfe2`
* Rouge : `#e77b84`

Appliquer les couleurs par ordre éditorial et conserver le mapping lors du passage des sections sur une autre page.

## Sections particulières

### Guerriers au Médaillon

* Les cartes Guerriers sont réparties verticalement par famille de couleur en cinq colonnes sur les grands écrans.
* Chaque nom est affiché sur sa propre ligne au-dessus du nom de guerrier.
* Les coins supérieurs des cartes sont arrondis; les coins inférieurs restent droits.
* Les images sont alignées avec les cartes par des ratios cohérents.
* Les trois Maîtres utilisent trois cartes bleues sombres, centrées et arrondies.
* Les noms et descriptions des Maîtres sont blancs sur fond bleu.
* Les Doyens utilisent exactement les cinq cartes de couleurs ci-dessus.
* La section des Doyens doit rester identique sur les pages des Médaillons et des Hérauts.

### Introduction des Médaillons

* Les cartes d’introduction utilisent trois articles alignés sur fond bleu dégradé.
* Les cartes illustrées ont leurs propres images fixes.
* Les nouvelles images des Maîtres ne doivent pas remplacer les images du bloc d’introduction.
* Sur mobile, les trois cartes s’empilent.

### Hérauts

* Réutiliser les composants de cartes, grilles, couleurs, arrondis et typographie des sections des Doyens des Médaillons.
* Conserver les images et rôles propres aux Hérauts.

## Images

* Ajouter les nouveaux médias dans `public/sites/kinshima/subpages/`.
* Mettre à jour `page-image-manifest.json` avec le chemin, le texte alternatif et les dimensions réalistes.
* Utiliser `Picture` avec l’index du manifeste pour une sous-page.
* Ne pas modifier une image du manifeste en la remplaçant si elle a un autre rôle éditorial.
* Séparer explicitement les indices des images d’introduction et ceux des portraits des Maîtres.
* Les images décoratives utilisent un texte alternatif vide.

## Routes et liens

* Ajouter une route publique uniquement dans `kinshimaPageTitles`, puis vérifier `KinshimaSubpage`.
* Préserver les accents français dans les clés de route.
* Utiliser les liens encodés existants lorsque nécessaire dans la navigation.
* Toute nouvelle route doit être visible dans `generateStaticParams()` sans ajout manuel si elle est déjà dans `kinshimaRoutes`.
* Tester les URL avec `/` final et avec les caractères accentués encodés.

## Accessibilité

* Conserver un seul titre principal `h1` pour chaque page.
* Utiliser des liens visibles au focus et un libellé clair.
* Fournir un texte alternatif informatif pour les portraits.
* Utiliser `alt=""` pour les éléments purement décoratifs.
* Préserver les contrastes, notamment le texte blanc sur bleu.
* Ne pas utiliser uniquement la couleur pour transmettre une information.
* Conserver la navigation au clavier et les états `focus-visible`.

## Responsive

* Vérifier les grands écrans, tablettes et mobiles.
* Les titres et grilles doivent s’adapter avec `clamp()` et les media/container queries existantes.
* Les sections à cinq colonnes passent généralement à quatre, trois ou deux colonnes selon les breakpoints actuels.
* Les blocs narratifs empilés doivent conserver l’ordre du contenu.

## Validation avant livraison

Exécuter avant toute modification finale :

```powershell
npm run lint
npm run typecheck
npm run build
```

Ou `npm run check` pour lancer les trois commandes.

Après une modification de route ou d’export, vérifier aussi le rendu local avec la route exacte en production ou en développement.
