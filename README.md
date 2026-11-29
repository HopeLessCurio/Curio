# Curio — cabinet de curiosités

Un fil infini de culture générale, à faire défiler comme TikTok : sciences, vivant, histoire, géographie, économie, politique, arts, philosophie, techniques.

- **Glisser vers le haut** : notion suivante. **Glisser vers la gauche** : planches suivantes de la même notion.
- **J'aime** (ou double-tape) et **Garder** font évoluer ton algorithme ; l'onglet **Mon fil** montre la part de chaque thème et permet de la régler.
- **Plus / Aller plus loin** ouvre un approfondissement et l'article Wikipédia complet, dans l'appli.
- Contenu : 100 fiches rédigées pour l'appli (11 par thème, 12 en techniques), avec schémas et graphiques, plus des articles de Wikipédia en français (surtout les articles labellisés « de qualité » et « bons articles »), découpés en planches.
- Aucune IA, aucun serveur à toi : l'appli tourne entièrement sur ton téléphone. Les likes et enregistrements restent sur l'appareil (exportables depuis **Mon fil**).

## Mettre l'appli en ligne (GitHub Pages, gratuit)

1. Crée un compte sur <https://github.com> (gratuit).
2. En haut à droite : **+** → **New repository**. Nom : `curio`. Laisse **Public** coché. Clique sur **Create repository**.
3. Sur la page du dépôt vide, clique sur le lien **uploading an existing file**.
4. Dézippe `curio.zip` sur ton PC, ouvre le dossier `curio`, sélectionne **tout son contenu** (les fichiers et les dossiers `fonts` et `icons`) et fais-le glisser dans la page. Attends la fin de l'envoi, puis clique sur **Commit changes**.
   Vérifie que `index.html` apparaît bien à la racine du dépôt, et non dans un sous-dossier `curio/`.
5. Va dans **Settings** → **Pages**. Dans **Build and deployment** → **Source**, choisis **Deploy from a branch**, puis la branche **main** et le dossier **/ (root)**. Clique sur **Save**.
6. Patiente 1 à 2 minutes et recharge la page : l'adresse s'affiche, du type `https://ton-pseudo.github.io/Curio/` (attention aux majuscules : elles doivent correspondre au nom du dépôt).

## L'installer sur ton téléphone

- **Android (Chrome)** : ouvre l'adresse dans Chrome, puis touche le bouton **Installer** en haut de l'appli, ou menu **⋮** → **Installer l'application** (parfois **Ajouter à l'écran d'accueil**). Curio apparaît avec son icône, s'ouvre en plein écran et marche hors connexion pour les fiches intégrées.
- **iPhone (Safari)** : bouton **Partager** → **Sur l'écran d'accueil**.

## Mettre à jour plus tard

Remplace les fichiers modifiés dans le dépôt GitHub (**Add file** → **Upload files**). L'appli installée se met à jour toute seule à l'ouverture suivante (parfois au deuxième lancement, le temps que le cache se renouvelle).

## Ajouter des fiches

Les fiches sont réparties dans `fiches.js` à `fiches-5.js` (chaque fichier ajoute ses fiches à la liste). Pour en ajouter, crée par exemple `fiches-6.js` sur le même modèle, ajoute-le dans `index.html` après les autres et dans la liste `SHELL` de `sw.js`, puis change `VERSION` dans `sw.js` pour forcer la mise à jour sur les téléphones. Chaque fiche a un thème (`th`), un titre (`t`), une accroche (`hook`), un visuel de couverture (`cover`), des planches (`s`) avec un titre, un texte et un visuel, un approfondissement (`deep`) et l'article Wikipédia à lire ensuite (`wiki`). Types de visuels disponibles : `line`, `bar`, `plot`, `cycle`, `flow`, `timeline`, `stat`, `compare`, `formula`, `table`, `ladder`, `phyllo`, `wimg` (image d'un article Wikipédia) et `svg`.

## Contenu des fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | structure et style de l'appli |
| `app.js` | fil, algorithme, Wikipédia, lecteur, pages |
| `fiches.js` … `fiches-5.js` | les 100 fiches intégrées |
| `sw.js` | fonctionnement hors ligne |
| `manifest.webmanifest`, `icons/` | installation comme une appli |
| `fonts/` | polices Cormorant Garamond et Source Sans 3 |

## Licences

- Textes de Wikipédia : licence CC BY-SA 4.0 ; images : Wikimedia Commons (licences libres variées). L'appli cite la source de chaque article.
- Polices : Cormorant Garamond et Source Sans 3, sous licence SIL Open Font License (voir `fonts/`). Les fichiers de Cormorant ont été modifiés pour afficher par défaut les chiffres alignés.
