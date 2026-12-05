# État courant

## Sélection du statut dans le formulaire d’envies — 2026-12-05

- Cocher « Dans mes envies » sélectionne « Pas encore joué » dans « Où en êtes-vous ? ». Le statut reste modifiable dans le formulaire.

## Préparation au partage — 0.2.0 — 2026-10-31

- README réécrit : installation depuis zéro, PostgreSQL Docker, utilisation, stockage, IGDB facultatif, sauvegarde/restauration et dépannage. Huit captures fournies pour la présentation sont dans `docs/screenshots/` ; aucune collection personnelle n’est ajoutée à l’installation.
- Code sous AGPL-3.0-only ; `LICENSE`, `NOTICE.md`, `SECURITY.md` et `CONTRIBUTING.md`. Les éléments visuels tiers conservent leurs droits propres.
- `LUDEN_DATA_DIR` reste la racine des images et sauvegardes. Nouveau `LUDEN_CACHE_DIR` facultatif pour les miniatures ; `.env.example` décrit tous les dossiers et la limite `LUDEN_BACKUP_MAX_MB`. Pas de déplacement des données existantes ni changement du `.env` personnel.
- Paramètres : archive complète dump PostgreSQL + images référencées, choix du fichier quand le navigateur le permet et téléchargement classique en secours. Mention explicite des secrets exclus : mot de passe PostgreSQL, identifiants IGDB et `.env`. Export JSON conservé séparément.
- Restauration complète confirmée : contrôle des chemins/tailles/empreintes et des migrations, essai PostgreSQL temporaire, sauvegarde de sécurité, remplacement transactionnel et récupération après interruption. Une seule instance locale ; archives de confiance seulement. Voir `docs/backups.md`.
- TanStack Start/Router, Vite, Zod et Sharp mis à jour. Audit des dépendances d’exécution : aucune vulnérabilité signalée le 2026-10-31 ; alertes modérées ESLint/minimatch de développement documentées dans `SECURITY.md`.
- Vérifié sur Windows / Node 24.21.0 : `npm ci`, 12 migrations sur base vide, initialisation sans jeux, TypeScript, ESLint, 91 tests, build et serveur compilé. `npm run verify:release` contrôle aussi le cycle HTTP import image → sauvegarde → modification → restauration, images de jeu et plateforme, copie de sécurité, refus interorigine et reprise après interruption simulée. Base et dossiers jetables ; collection personnelle non utilisée. Rapport local hors Git sous `.local/release-check-21b9dc7bcf/report.json`.
- CI réussie sur le code `28913f8` : contrôles, build et audit d’exécution sous Windows/Linux Node 22, plus installation/restauration Docker sous Linux. [Exécution GitHub](https://github.com/HenriTeinturier/luden/actions/runs/41219633727). Les changements documentaires seuls ne relancent pas ces contrôles.
- Navigateur : téléchargement classique d’une archive, sélection du fichier, aperçu et confirmation de remplacement vérifiés sur l’instance jetable ; aucune erreur JavaScript relevée. Pas de snapshots visuels ajoutés. Procédure de réinitialisation d’un mot de passe PostgreSQL perdu ajoutée au README ; accès par socket local sans mot de passe confirmé dans le conteneur jetable, sans changer les identifiants personnels.

## Dimensions des vignettes PS4 — 2026-10-26

- Dans l’univers PS4, le cadre suit la hauteur naturelle des images pour supprimer les bandes vides au-dessus et en dessous des boîtes. Images entières, sans recadrage ; ratio 0,8 en repli sans image. Les présentations personnalisées restent prioritaires.
- TypeScript, lint ciblé et tests de présentation vérifiés ; validation visuelle finale par Henri.

## Fin des résultats IGDB explicite — 2026-10-26

- Les boutons de pagination désactivés n’affichent plus un curseur d’attente hors chargement. La dernière page indique « Fin des résultats » et propose d’élargir le filtre de plateforme.
- Vérification réelle : « the last of us » sur PS4 renvoie huit fiches, puis une page vide. Le bouton Suivante était donc correctement désactivé, mais son curseur prêtait à confusion.
- TypeScript et lint ciblé vérifiés ; rendu final à valider par Henri.

## Pagination de la recherche IGDB — 2026-10-26

- Recherche du formulaire d’ajout/modification : huit résultats par page, commandes Précédente/Suivante et numéro de page. Le titre et le filtre restent identiques entre pages ; une nouvelle recherche repart en page 1.
- La présence d’un résultat supplémentaire détermine si la page suivante existe. Commandes désactivées pendant le chargement ; une erreur conserve la page affichée.
- TypeScript, lint ciblé et test de pagination avec IGDB simulé vérifiés ; validation visuelle finale par Henri.

## Crayon à l’arrivée dans un univers — 2026-10-26

- Suppression du focus automatique sur la première jaquette, qui rendait son crayon visible sans survol. Le point de départ de la navigation par flèches est conservé.
- Le crayon commun apparaît au survol ou au focus clavier visible, plutôt que pour tout focus. Accès tactile conservé.
- TypeScript, lint ciblé et tests de navigation vérifiés ; validation visuelle finale par Henri.

## Indicateur Souvenir dans les univers — 2026-10-26

- Le rendu partagé des cartes d’univers avait omis le cas Souvenir et affichait une note vide. Le marque-page turquoise « Souvenir » est rétabli en Classique et Vitrine, selon la même règle que la bibliothèque : non joué, marqué Souvenir et hors envies.
- Correction indépendante des profils, pour toutes les plateformes actuelles, personnelles et futures. Les envies sur une plateforme alternative conservent leurs flammes sans reprendre l’historique de la version principale.
- TypeScript, lint ciblé et tests des indicateurs/alternatives vérifiés ; validation visuelle finale par Henri.

## Dimensions des vignettes PS3 — 2026-10-25

- Dans l’univers PS3, le cadre suit la hauteur naturelle des images pour supprimer les bandes vides au-dessus et en dessous des boîtes. Images entières, sans recadrage ; ratio 0,8 en repli sans image. Les présentations personnalisées restent prioritaires.
- TypeScript, lint ciblé et tests de présentation vérifiés ; validation visuelle finale par Henri.

## Envies sur plusieurs plateformes — 2026-10-23

- Une plateforme préférée et des alternatives facultatives à cocher dans le formulaire. Une seule fiche et une seule note d’envie dans les vues générales ; présence dans chaque univers envisagé tant que le jeu est dans les envies.
- Compteurs, filtres de plateformes, accueil, menus et navigation intègrent ces alternatives. Parties, possessions, notes, souvenirs et Megastar restent propres à la plateforme de la fiche. Boîte principale entière réutilisée dans les univers secondaires, avec une indication discrète.
- Retirer des envies masque les alternatives sans effacer les choix. Une envie sans historique peut changer de plateforme préférée ; une fiche avec historique propose la création d’une autre version préremplie. L’envie est transférée à l’enregistrement, sans déplacer les anciens souvenirs ni possessions ; annulation et échec ne changent rien.
- Recherche IGDB disponible en ajout, modification et création d’une autre version. Son filtre de plateforme est indépendant de la fiche : rechercher les informations PS5 pour une fiche PC conserve le choix PC.
- Sidebar : seulement « PS5 en priorité · Autres possibilités : PC », sans encadré ni actions supplémentaires. Les explications et le parcours vers une autre version restent dans le formulaire et la fiche complète.
- Migration additive `20261023120000_wish_platforms` appliquée après sauvegarde vérifiée dans `.local/backups/`. Export JSON v10. TypeScript, lint, 45 tests ciblés et compilation validés. Parcours serveur et navigateur vérifiés (IGDB indépendant, modification, visibilité dans les deux univers), fiches temporaires nettoyées ; validation visuelle finale par Henri.

## Couleur commune des flammes — 2026-10-23

- Le composant commun des notes applique directement le style rose des envies (`#ffacd2`), sans dépendre d’un conteneur parent. Corrige les flammes jaunes des cartes d’univers, dont PS5, dans les deux thèmes et pour toutes les plateformes.
- Contours vides mauves et demi-flammes conservés ; étoiles de note toujours jaunes. TypeScript et lint ciblé vérifiés.

## Cartes des univers allégées — 2026-10-23

- Classique : titre sur une ligne avec ellipse et étoiles sans valeur numérique, pour toutes les plateformes, y compris Wii, PS3 et les plateformes sans présentation dédiée. Plateforme, année, statut et commentaire retirés des cartes.
- Vitrine : étoiles sans chiffre et année dans un encart, titre sur une ligne dessous ; aucun statut ni commentaire. Dimensions des visuels, badges Megastar et édition des envies conservés.
- TypeScript et lint ciblé vérifiés ; validation visuelle par Henri.

## Modification directe depuis les cartes de jeux — 2026-10-22

- Crayon en bas à droite dans Ma bibliothèque, Mes envies et les univers, dans les deux thèmes. Visible au survol/focus et en permanence sur écran tactile ; fond sombre, survol bleu.
- Bouton distinct du lien de consultation, ouvrant directement le formulaire existant via GameExplorer. Séquence de navigation et retour à la sidebar conservés ; espace réservé à côté des flammes éditables.
- TypeScript et lint ciblé validés.

## Survol du bouton de modification des plateformes — 2026-10-22

- Le bouton crayon garde un fond sombre au survol, avec icône et bordure bleues. Même traitement au focus clavier, avec contour visible ; remplacement ciblé du fond clair hérité des boutons génériques.

## Univers harmonisés — 2026-10-22

- Six compteurs cliquables (Tous, Joués, Envies, Possédés, Megastar, À trier), actifs et accessibles même avec la sidebar repliée. Même interaction que la bibliothèque, avec chiffres limités à la plateforme.
- Recherche instantanée dans les titres, tri et Présentation (Classique/Vitrine, colonnes). Suppression de l’ancienne barre et de la bannière masquée du composant ; commandes avancées conservées pour les collections seulement.
- Préférences par univers nettoyées des anciens filtres, regroupement et liste. Choix des machines PC conservé. Navigation des fiches directes cohérente ; visuels personnalisés et édition des flammes préservés.

## Mes envies harmonisées — 2026-10-22

- Suppression du titre répété et de la barre encadrée. Recherche locale instantanée dans le titre, plateformes présentes dans les envies, tri et Présentation (Classique/Vitrine, colonnes).
- Tri par envie décroissante par défaut, choix de tri existant conservé. Flammes toujours modifiables à la volée dans les deux thèmes ; compteur uniquement pendant une recherche.
- Anciennes options liste, regroupement et filtres avancés retirées du contrat URL et des préférences Mes envies. Code spécifique de l’ancienne barre supprimé ; commandes des univers et collections conservées. Navigation des fiches directes cohérente avec la vue simplifiée.
- Typecheck, lint ciblé et 12 tests de filtres/préférences validés.

## Mes plateformes harmonisées — 2026-10-22

- Haut compact sans titre répété : catégories, constructeur, tri, Présentation et ajout sur une ligne adaptable. Grille plus aérée, cartes légèrement moins hautes, quatre colonnes en Auto sur grand écran ; choix de densité enregistré et Ctrl + molette conservé.
- Types et familles combinables, issus des métadonnées personnalisées ; créations, brouillons et accès de modification conservés. Tri par nombre de jeux, nom, année affichée (date personnalisée prioritaire), ou dernière modification des jeux présents.
- Typecheck, lint ciblé et sept tests existants de plateformes personnelles/personnalisation validés.

## Icône des jeux possédés — 2026-10-22

- Le compteur Jeux possédés utilise une boîte cochée (PackageCheck) à la place du bouclier, avec le turquoise existant.

## Souvenir à la une sur l’accueil — 2026-10-22

- Titre Souvenir à la une aligné sur celui des derniers jeux, avec la même typographie, à la place de Tout parcourir lorsque l’encart est présent.
- Bouton conservé en tête de carte ; titre et boîte rapprochés. Citation à droite de la boîte dès que l’espace intérieur atteint 300 px, sinon dessous ; fond ambré et liseré doré repris de la sidebar.

## Icônes des compteurs de bibliothèque — 2026-10-22

- Tous les jeux : livre ouvert, cohérent avec Ma bibliothèque dans le menu ; Jeux joués : manette ; Mes envies : flamme. Couleurs et comportements conservés.

## Commandes de bibliothèque simplifiées — 2026-10-22

- Les six compteurs du haut pilotent seuls le périmètre (Tous, Joués, Envies, Possédés, Megastar, À trier), avec état actif bleu persistant et `aria-pressed`.
- Ligne sans encadré : recherche locale instantanée dans le titre, plateforme, tri (dont plateforme), menu Présentation (Classique/Vitrine et colonnes). Compteur de résultats uniquement pendant une recherche ; Ctrl + molette conservé.
- Contrat URL et préférences propres à Ma bibliothèque : anciens réglages liste, regroupement, statut détaillé, machine, souvenirs et possession passée retirés. Les contrôles encore employés par les autres galeries sont isolés dans GalleryToolbar ; aucune simple dissimulation CSS.
- TypeScript, lint ciblé et tests de filtrage/préférences/navigation validés. Vérification navigateur : `mick` retrouve Epic Mickey et les deux autres titres Mickey sans validation ; Megastar affiche son état actif et neutralise la recherche.

## Accès au souvenir de l’accueil — 2026-10-22

- Le lien Revoir ce souvenir devient un bouton pleine largeur, immédiatement sous l’intitulé de l’encart, avant le titre du jeu, la boîte et la citation. L’ouverture dans la sidebar est conservée.
- TypeScript et lint ciblé vérifiés.

## Plateformes de l’accueil configurables — 2026-10-22

- Paramètres → Plateformes sur l’accueil : Auto retient les six plateformes visibles avec le plus de jeux ; Manuel propose quatre choix initiaux, puis ajout, retrait et réorganisation sans doublons. Préférence locale `luden:home-platforms:v1`, synchronisée entre onglets ; plateformes masquées ignorées sans effacer les choix.
- Carrousel de 4, 2 ou 1 carte selon la largeur réelle de la section (seuils 760 et 520 px), y compris lors de l’ouverture de la sidebar. Boucle toutes les 6 secondes si nécessaire, dernier groupe complété par le début de la liste.
- Commandes précédent/suivant et pause ; suspension au survol, au focus et en onglet caché. Démarrage automatique désactivé avec la préférence de réduction des animations.
- TypeScript, lint ciblé et tests de sélection, persistance et rotation vérifiés.

## Footer à gauche de la sidebar — 2026-10-22

- Le footer appartient à la grille commune de GameExplorer : sur ordinateur, il reste sous le contenu à gauche et la sidebar couvre les deux lignes de la grille. Le panneau et sa languette ne remontent plus à l’arrivée au footer.
- Comportement commun aux fiches de jeux et accueils d’univers ; footer pleine largeur sans sidebar et en vue complète/édition. Sur mobile, l’univers reste au-dessus du contenu et le footer en dernier.
- TypeScript et lint ciblé vérifiés.

## Masquage des plateformes sur l’accueil et dans le header — 2026-10-22

- L’encadré des plateformes de l’accueil exclut aussi les plateformes masquées dans les paramètres, y compris les suggestions sans jeux. Les quatre places sont attribuées aux plateformes visibles selon le classement habituel.
- Le menu Mes univers et les raccourcis du header excluent également les plateformes masquées. Le classement des raccourcis porte sur les plateformes visibles ; les accès directs aux univers restent utilisables.
- Bibliothèque et collections inchangées. TypeScript et lint ciblé vérifiés.

## Affichage des plateformes depuis les paramètres — 2026-10-22

- Section Plateformes affichées dans Paramètres : cases à cocher avec nombre de jeux, enregistrement immédiat et réversible. Toutes visibles par défaut.
- `Platform.customization.hiddenFromPlatforms` filtre uniquement Mes plateformes. Bibliothèque, collections, accueil, menus, accès aux univers et jeux conservés. Aucun changement de schéma ni migration.
- L’éditeur de plateforme préserve le choix courant de visibilité, y compris si son formulaire était déjà ouvert. TypeScript, lint ciblé et test de compatibilité vérifiés.

## Compteurs de bibliothèque cliquables — 2026-10-22

- Les six compteurs ouvrent respectivement Tous, Joués, Mes envies, Tous + Possédés, Tous + Megastar et À trier. Les autres filtres de contenu sont neutralisés ; présentation et tri conservés via les préférences existantes.
- Boutons utilisables au clavier, même fond de survol et chiffre bleu que les statistiques de l’accueil. Compteurs toujours calculés sur toute la bibliothèque.
- TypeScript et lint ciblé vérifiés.

## Destinations des compteurs de l’accueil — 2026-10-22

- Jeux dans votre histoire ouvre Ma bibliothèque sur Tous ; Envies de jouer ouvre Ma bibliothèque sur Mes envies. Les autres filtres de contenu sont neutralisés, comme pour Megastar, sans modifier thème/densité/tri.
- TypeScript et lint ciblé vérifiés.

## Raccourci Megastar de l’accueil — 2026-10-22

- « coups de cœur » remplacé par « Megastar » avec une icône trophée. Le raccourci ouvre Ma bibliothèque sur Tous + Megastar actif, en neutralisant les autres filtres mémorisés ; thème, densité et tri conservés.
- TypeScript et lint ciblé vérifiés.

## Vitesse régulière de la sidebar — 2026-10-22

- Entrée et sortie des panneaux jeu/univers en 360 ms, interpolation linéaire pour supprimer le départ rapide et le ralentissement marqué en fin de course. Délais de fermeture synchronisés ; mouvement réduit conservé.

## Languette de repli de la sidebar — 2026-10-22

- Petite languette violette à chevron sur le bord gauche du panneau, à mi-hauteur de la zone visible sur ordinateur. Replie entièrement la sidebar avec l’animation existante, y compris dans un univers.
- Flèche de retour supérieure conservée avec son comportement précédent. Focus clavier visible, bouton désactivé pendant sauvegarde/fermeture ; masqué en vue mobile pleine largeur.
- TypeScript et lint ciblé vérifiés ; validation visuelle par Henri.

## Animation de la fiche latérale et stabilité de l’accueil — 2026-10-22

- Fiche sidebar : entrée depuis la droite et sortie vers la droite en 280 ms. Maintien du panneau pendant la fermeture, interactions désactivées pendant la sortie ; mouvement réduit respecté.
- Sur l’accueil, souvenir masqué pendant l’affichage latéral et galerie étendue à l’espace libéré. Nombre de colonnes mesuré avant l’ouverture et conservé sur ordinateur jusqu’à la fermeture.
- TypeScript et lint ciblé vérifiés ; validation visuelle par Henri.

## Souvenir à côté des jeux récents — 2026-10-22

- Encadré souvenir à droite de la galerie : petite jaquette entière, citation, titre et lien ouvrant la fiche/sidebar. Largeurs 75/25 avec 40 px d’espace, alignement sur le haut des cartes et hauteur naturelle.
- Sous 1 100 px de contenu disponible, le souvenir revient sous les jeux. Sans souvenir, la galerie conserve toute la largeur.
- TypeScript et lint ciblé vérifiés ; validation visuelle par Henri.

## Accueil élargi et aéré — 2026-10-22

- Contenu centré jusqu’à 2 000 px, marges latérales confortables. À partir de 1 400 px de contenu disponible : introduction et statistiques à gauche (45 %), quatre plateformes à droite (55 %).
- Statistiques en 2 × 2 dans cette composition, illustration réduite, jeux récents sur toute la largeur en dessous puis souvenir isolé. Espacements de 48 à 56 px entre grands blocs.
- Retour à une colonne selon la largeur réelle du contenu, y compris avec la sidebar ; plateformes empilées sur mobile. TypeScript et lint ciblé vérifiés ; validation visuelle par Henri.

## Logos dans le menu Mes univers — 2026-10-21

- Logos de plateforme à la place des textes et pastilles du menu déroulant, proportions conservées. Logos personnalisés prioritaires ; nom court en repli sans logo.
- Nom complet en infobulle et nom accessible sur chaque lien. Raccourcis directs inchangés. TypeScript et lint ciblé vérifiés ; validation visuelle par Henri.

## Raccourcis du header — 2026-10-21

- Paramètres réduit à son icône avec nom accessible et infobulle.
- Raccourcis : cinq plateformes avec le plus de jeux, puis les deux dernières actives, sans doublons (sept maximum). Le menu Mes univers garde tous les univers contenant des jeux.
- Activité basée sur `updatedAt` des jeux ; suppressions et départs vers une autre plateforme détectés depuis la dernière bibliothèque observée et mémorisés dans le localStorage du navigateur. Une suppression du dernier jeu reste visible dans les récents. Les suppressions antérieures à ce suivi ne sont pas récupérables.

## Galerie de jeux de la vue d’ensemble — 2026-10-21

- Jusqu’à 12 jeux au lieu de 5 dans la section histoire/aventure, grille responsive remplissant le même conteneur que les plateformes.
- Cartes homogènes inspirées du thème 1 : cadre fin, zone de jaquette commune, logo/année, titre et indicateur rapproché en lecture seule. Survol et sélection communs ; aucun sélecteur de thème sur l’accueil.
- TypeScript et lint ciblé vérifiés ; validation visuelle par Henri.

## États du thème 2 de Ma bibliothèque — 2026-10-21

- Survol harmonisé avec les autres cartes : bordure discrète de 1 px couleur `--muted`, sans halo bleu au survol.
- Sélection identique aux univers et au thème 1 : contour bleu clair, halo et fond. Diff et formatage CSS vérifiés.

## Cartes classiques de Ma bibliothèque — 2026-10-21

- Thème 1 : jaquettes sans marge extérieure, cadre fin de 1 px, indicateurs rapprochés du titre sans hauteur de pied superflue.
- Toute la carte se décale légèrement au survol avec bordure discrète ; sélection identique aux univers (contour bleu clair, halo et fond). Thème 2 inchangé.
- Diff et formatage CSS vérifiés ; validation visuelle par Henri.

## Flammes Mes envies dans les univers — 2026-10-21

- Croix d’effacement retirée des cartes de la vue Mes envies des plateformes. Modification à la volée et clavier conservés.
- Suppression des marges cumulées sous le titre et rapprochement du contrôle de flammes. Ajustement limité aux cartes d’envie des univers.

## Affinage des thèmes Mes envies — 2026-10-21

- Flammes du thème 2 placées sous le titre à gauche, sans fond ni flou, réduites de 26 à 22 px maximum. Les cinq flammes restent modifiables en grille et en liste.

- Thème 1 : suppression de la marge autour de la jaquette, cadre fin de 1 px comme les univers.
- Thème 2 : survol avec bordure de 1 px couleur `--muted` ; sélection des deux thèmes identique aux univers (contour, halo et fond).
- Vérification du formatage et du diff CSS ; validation visuelle par Henri.

## Thèmes et flammes de Mes envies — 2026-10-21

- Thème 1 : cadre et marges affinés, flammes rapprochées du titre, déplacement léger de toute la carte au survol avec contour. Les cinq flammes restent modifiables ; croix d’effacement retirée uniquement sur cette page.
- Thème 2 disponible dans la barre de filtres, mémorisé indépendamment de Ma bibliothèque : boîtes libres, logo/année et séparation, cinq flammes interactives sur fond translucide flouté en haut à droite. En liste, contrôle sous le titre pour éviter les chevauchements.
- Saisie par demi-flammes et clavier conservée. TypeScript et lint ciblé vérifiés ; validation visuelle par Henri.

## Deux thèmes pour Ma bibliothèque — 2026-10-21

- Sélecteur dans la barre de filtres : thème 1 Classique (affichage existant par défaut), thème 2 Boîtes libres. Choix mémorisé avec les préférences de bibliothèque et conservé dans l’URL.
- Thème 2 : aucun cadre au repos, boîtes entières alignées par le bas, note/envie/souvenir en pastille translucide floutée en haut à droite, logo et année sur fond léger puis séparation et titre. Megastar à gauche pour éviter la pastille.
- Encadrement bleu au survol, au focus clavier et à la sélection ; présentation compacte également adaptée. Univers plateforme inchangés. Validation visuelle par Henri.

## Cadre Game Boy ajusté à la boîte — 2026-10-21

- Le modèle Game Boy utilise la hauteur naturelle de l’image : suppression du vide sous Tetris, sans découpe ni déformation. Ratio 0,8 conservé sans image.
- DS inchangée : les différences de proportions viennent des visuels encore à remplacer par l’utilisateur.
- Dimensions du cadre et de l’image vérifiées dans le navigateur ; TypeScript et lint ciblé validés.

## Galerie DS sans marges latérales — 2026-10-21

- Suppression du dimensionnement `sizes="auto"` pour le modèle à hauteur naturelle DS : il imposait une hauteur de repli de 150 px. Images entières sur toute la largeur, hauteur proportionnelle et titre directement dessous.
- Vérification ciblée TypeScript/lint et contrôle des dimensions dans le navigateur.

## Flammes en lecture seule dans Ma bibliothèque — 2026-10-21

- Les cartes affichent les flammes sans modification directe ni croix d’effacement. L’édition reste disponible dans la sidebar et sur la page Mes envies.
- Hauteur et couleurs des indicateurs conservées. Validation visuelle par Henri.

## Repère Souvenir turquoise — 2026-10-21

- Texte et marque-page Souvenir en turquoise, avec graisse légèrement renforcée et remplissage discret de l’icône dans les cartes. Même teinte pour la mention de sidebar ; hauteur et alignement conservés.
- Vérifié : formatage et diff CSS. Validation visuelle par Henri.

## Alignement des notes et envies en bibliothèque — 2026-10-21

- Étoiles, flammes et repère Souvenir placés dans un pied de carte commun, hors du lien, avec mêmes marges et hauteur réservée. Alignement vertical identique quelle que soit la présence du bouton d’effacement des flammes.
- Vérification TypeScript et lint ciblé ; validation visuelle par Henri.

## Indicateurs des cartes plateforme — 2026-10-21

- Les cartes plateforme et collection affichent les flammes roses lorsqu’une envie est renseignée pour un jeu non joué ou sans note. Les notes d’expérience gardent les étoiles jaunes.
- Un souvenir sans note ni envie affiche un marque-page et Souvenir ; ligne commune de 22 px minimum pour préserver la hauteur du pied de carte. L’édition d’envie existante dans Mes envies ne double plus l’indicateur de note.
- Validation visuelle par Henri.

## Indicateurs de cartes allégés — 2026-10-21

- Cartes : étoiles et flammes sans les libellés Ma note / Envie de jouer ; cadre et fond autour du contrôle d’envie retirés. Libellés de sidebar et noms accessibles conservés.
- Vérifié : formatage et diff CSS. Validation visuelle par Henri.

## Notes et envies sur les cartes de Ma bibliothèque — 2026-10-21

- Dans toutes les vues de Ma bibliothèque, chaque carte suit la sidebar : étoiles jaunes Ma note si joué, flammes roses modifiables Envie de jouer si non joué, aucun indicateur pour un souvenir non joué hors envies. Notes non renseignées affichées vides.
- Grille et liste concernées ; mêmes données que la sidebar, sans confusion ni doublon entre note et envie. Validation visuelle par Henri.

## Flammes pour les envies, étoiles pour les notes — 2026-10-21

- Les envies utilisent désormais cinq flammes roses dans les cartes et la sidebar, avec un fond teinté autour du contrôle. Les notes d’expérience gardent les étoiles jaunes. Libellés et annonces accessibles distinguent flammes d’envie et étoiles de note.
- Demi-points, clavier, effacement et sauvegarde inchangés. Aucune donnée modifiée. Validation visuelle par Henri.

## Note et envie distinctes dans la sidebar — 2026-10-21

- Jeu joué : Ma note en étoiles jaunes, confirmation existante conservée. Jeu non joué : Envie de jouer en étoiles roses avec icône étincelles, sauvegarde directe de l’envie sans modifier l’expérience ni le statut.
- Souvenir non joué sans envie active : aucune étoile, mention Souvenir. S’il est aussi dans Mes envies, les étoiles d’envie restent disponibles ; un jeu joué conserve toujours sa note.
- Même couleur et libellé pour les étoiles d’envie des cartes. Vérifié : TypeScript, lint ciblé, test des états joué/non joué/souvenir/envie et diff. Validation visuelle par Henri.

## Jeux conservés en souvenir — 2026-10-21

- Marquage Souvenir indépendant dans sidebar, fiche complète et formulaire. Filtre avancé Souvenirs uniquement mémorisé et cumulable ; pas de bouton principal supplémentaire. Tous les conserve, À trier les exclut automatiquement, ainsi que son compteur et la statistique globale.
- Migration additive `20261021180000_game_souvenir` appliquée, client Prisma régénéré. Défaut false pour les jeux existants ; export JSON v9. Anciennes sauvegardes omettant le champ conservent sa valeur.
- Vérifié : TypeScript, lint ciblé, 21 tests, compilation et sauvegarde/relecture/export sur fiche temporaire isolée puis supprimée. Aucun jeu personnel modifié. Serveur local redémarré, réponse HTTP 200 vérifiée. Validation visuelle par Henri.

## Bandeau global de Ma bibliothèque — 2026-10-21

- Les six indicateurs et leurs pourcentages portent désormais sur toute la bibliothèque, indépendamment de la recherche et des filtres. Ils restent actualisés après modification des jeux.
- La barre de filtres affiche « N jeux affichés sur T ». Première statistique renommée « jeux dans ma bibliothèque ». Validation visuelle par Henri.

## Tous en première position et par défaut — 2026-10-21

- Ordre des vues : Tous, Joués, Mes envies dans bibliothèque, plateformes et collections. Tous sélectionné sans préférence enregistrée ; dernier état localStorage et choix explicites dans l’URL restent prioritaires. La page Mes envies conserve son périmètre.
- Désactiver une vue ou réinitialiser les filtres revient à Tous. Possédés/Megastar restent indépendants lors du changement de vue.

## Six indicateurs dans Ma bibliothèque — 2026-10-21

- Jeux affichés, Joués, Mes envies, Possédés, Megastar et À trier, tous calculés sur la sélection filtrée. Mes envies utilise des étincelles roses ; À trier une corbeille de réception ambrée. Icônes sur pastilles colorées avec léger relief.
- Six cartes sur grand écran, puis trois, deux ou une colonne selon la largeur disponible. Vérifié : TypeScript, lint ciblé et diff. Validation visuelle par Henri.

## Statistiques filtrées de Ma bibliothèque — 2026-10-21

- Bandeau de quatre statistiques reprenant le visuel des plateformes : jeux affichés, joués, Megastar et possédés actuellement. Compteurs et pourcentages recalculés sur les jeux visibles après tous les filtres, y compris recherche et À trier ; sélection vide à zéro.
- Bandeau compact au-dessus des filtres, sans rétablir l’ancien titre d’introduction. Vérifié : TypeScript, lint ciblé et diff. Validation visuelle par Henri.

## Espacement supérieur de Ma bibliothèque — 2026-10-21

- Barre de filtres à 20 px sous la navigation, comme l’espacement compact des galeries plateforme. Suppression du cumul de padding de page et de marge de barre après le retrait du titre.
- Vérifié : formatage et diff CSS. Validation visuelle par Henri.

## Étoiles d’envie dans toutes les vues Mes envies — 2026-10-21

- Sélectionner Mes envies affiche les étoiles d’envie modifiables sur les cartes des bibliothèques, plateformes et collections, en grille et en liste, comme sur la page dédiée. Les autres vues les masquent.
- Vérifié : lint ciblé et diff. Validation visuelle par Henri.

## Bibliothèque sans introduction — 2026-10-21

- Bloc titre, surtitre et description retiré de Ma bibliothèque : accès direct aux filtres et aux jeux. Titre accessible conservé pour les lecteurs d’écran.
- Vérifié : formatage, lint ciblé et diff. Validation visuelle par Henri.

## Mes envies et jeux à trier — 2026-10-21

- À découvrir renommé Mes envies dans la navigation, la page, les galeries, l’accueil et les contrôles des fiches/formulaires. Envie de jouer/rejouer indépendante de l’expérience ; URL `/discover` conservée.
- Accès secondaire À trier placé à droite de Megastar, avec compteur dans bibliothèque, plateformes et collections : jeux ni joués ni dans les envies, possédés ou non. Tous les inclut toujours. Possédés/Megastar restent cumulables ; compteur avant filtres, accès masqué si vide sauf vue active.
- Marquer une expérience jouée ou ajouter aux envies retire automatiquement le jeu de À trier. Aucun changement de données ou migration.
- Vérifié : TypeScript, lint ciblé, quinze tests galerie/préférences et diff. Validation visuelle par Henri.

## Vues et filtres cumulables des galeries — 2026-10-21

- Groupe relié Joués / À découvrir / Tous ; second clic sur À découvrir ou Tous revient à Joués. Bibliothèque et collections démarrent sur Joués sans préférence enregistrée, comme les plateformes.
- Possédés et Megastar côte à côte sous « Affiner », présentés en interrupteurs cumulables. Changer de vue conserve ces filtres ; désactiver Possédés conserve la vue. Découverte conserve son périmètre et son filtre Possédés indépendant.
- Tous garde tous les jeux, y compris ni joués ni à découvrir ; ces deux états peuvent se recouper. Ancienne vue Possédés traduite en Tous + Possédés, préférences existantes conservées.
- Vérifié : TypeScript, lint ciblé, treize tests galerie/préférences et diff. Validation visuelle par Henri.

## Découverte sans bandeau — 2026-10-21

- Bandeau explicatif « Une envie de jouer… » retiré de À découvrir et styles inutilisés supprimés. Vérifié : formatage, lint ciblé et diff.

## Bibliothèque et découverte pleine largeur — 2026-10-21

- Ma bibliothèque et À découvrir utilisent toute la largeur disponible, sans plafond de 1540 px. Marges adaptatives et place de la sidebar conservées.
- Vérifié : formatage et diff CSS/documentation. Validation visuelle par Henri.

## À découvrir : envies modifiables et tri rapide — 2026-10-21

- Note d’envie affichée sur chaque carte, en galerie et en vue compacte : étoiles cliquables par demi-points, clavier et effacement. Enregistrement immédiat ; reclassement après sauvegarde si le tri par envie est actif.
- Bouton « Par envie ↓ » activable/désactivable (second clic : tri récent) ; retrait des raccourcis Joués, Tous mes jeux et Megastar sur cette page. Possédés filtre les jeux à découvrir possédés actuellement ; réinitialiser conserve le périmètre découverte, y compris avec d’anciennes préférences.
- Vérifié : TypeScript, lint ciblé, dix tests de galerie/préférences, compilation et diff. Validation visuelle par Henri.

## Galerie DS sans espace sous les boîtes — 2026-10-21

- Le modèle réutilisable Nintendo DS adapte la hauteur de sa galerie aux proportions réelles des images. Le titre et les étoiles suivent directement la boîte, sans cadre carré vide en dessous ni recadrage. Cartes de hauteurs variables ; repli carré sans image.
- Même rendu dans l’aperçu de l’éditeur. Aucun nouveau modèle nécessaire ; scènes boîte/support et bibliothèque générale conservées. Validation esthétique par Henri.
- Vérifié : TypeScript, lint ciblé, cinq tests de présentation et diff.

## Visuels Neo Geo, GBA, 3DS, Sega, NEC, 3DO et PC — 2026-10-18

- 27 WebP fournis par Henri importés : logo, fond et machine pour Neo Geo AES, Game Boy Advance, Nintendo 3DS, Master System, Saturn, PC Engine (CoreGrafx), PC Engine CD (Duo-R), 3DO et PC générique. Tous présents, actifs et par défaut ; fichiers dans le stockage média configuré hors Git.
- Vérifié : relecture des 27 fichiers et des affectations en base. Aucun visuel créé, aucun jeu ni réglage de présentation modifié. Validation esthétique par Henri après actualisation.

## Ajout de la 3DO — 2026-10-18

- 3DO Interactive Multiplayer ajoutée au catalogue et à la base locale : famille 3DO, console de salon, catalogue IGDB 50 vérifié via API et année européenne 1994 sourcée dans le référentiel.
- Carte générique en attendant les visuels d’Henri (logo, fond et console) ; aucun visuel créé. Aucun jeu modifié.
- Vérifié : TypeScript, lint ciblé, deux tests catalogue/dates/filtres et relecture de la plateforme publiée en base.

## Visuels PS3, PS4, PS5, Xbox 360, Xbox One et Xbox Series X|S — 2026-10-18

- Dix-huit WebP fournis par Henri importés via le service existant : logo, fond et console pour chacune des six plateformes. Tous les fichiers étaient présents ; aucun visuel créé. Visuels actifs et par défaut, stockés dans le répertoire média configuré hors Git.
- Vérifié : relecture des dix-huit fichiers et des affectations en base. Aucun changement de code ni de présentation des jeux ; validation esthétique par Henri après actualisation. Pour les prochains imports, demander à Henri tout visuel manquant au lieu de le créer.

## Visuels NES, Wii, Wii U, Switch et Switch 2 — 2026-10-18

- Quinze WebP fournis par Henri importés via le service existant : logo, fond et console pour chacune des cinq plateformes. Visuels actifs et par défaut, stockés dans le répertoire média configuré hors Git.
- Vérifié : relecture des quinze fichiers et des affectations en base. Aucun changement de code ni de présentation des jeux ; validation esthétique par Henri après actualisation.

## Visuels Game Boy, PSP et Nintendo DS — 2026-10-18

- Neuf WebP fournis par Henri importés via le service existant : logo, fond et console pour chacune des trois plateformes. Visuels actifs et par défaut, stockés dans le répertoire média configuré hors Git.
- Vérifié : relecture des neuf fichiers et des affectations en base. Aucun changement de code ni de présentation des jeux ; validation esthétique par Henri après actualisation.

## Présentation Game Boy, PSP et Nintendo DS — 2026-10-18

- Trois modèles réutilisables affectés par défaut : boîte verticale et petite cartouche (Game Boy), boîtier étroit et UMD (PSP), boîtier carré et carte de jeu (Nintendo DS). Noms des consoles visibles dans les sélecteurs de création/personnalisation.
- Galeries encadrées, supports proportionnellement plus petits dans la sidebar et la fiche complète ; schémas sans médias adaptés (cartouche, carte, UMD). Images entières, choix personnalisés conservés. Aucun changement de données, migration ou ajout de visuels de consoles.
- Vérifié : TypeScript, lint ciblé, 10 tests présentation/personnalisation, compilation et diff. Validation esthétique par Henri.

## Placement et masquage des cartes de plateformes — 2026-10-18

- Corrigé : masquer un logo, un fond ou une machine déclenchait la mise en page générique, même avec « Personnaliser le placement » décoché. Les cartes illustrées gardent désormais leur géométrie, leur fond et leurs effets propres ; le masquage retire seulement le visuel concerné, sans libellé de remplacement ni déplacement des autres éléments.
- L’activation du placement part des valeurs natives et ne change pas l’aperçu. Seuls les réglages modifiés surchargent les styles de la plateforme. Les imports n’activent plus le placement ; rétablissement de la carte d’origine complet. Les compositions libres enregistrées restent compatibles via `customization.cardLayout` (`free` par défaut, `original` pour les nouvelles personnalisations natives), sans migration, export v8 conservé.
- Vérifié : TypeScript, lint, 8 tests ciblés (invariants sur les 11 cartes illustrées, compatibilité), compilation et sauvegarde/relecture/export via le script DB/fichiers isolé. Navigateur Atari ST : rectangles logo/machine/titre et fond identiques avant/après activation ; chaque masquage ne change que sa visibilité ; largeur du logo modifiable seule et retour à l’origine exact. Essais non enregistrés, aucun jeu ni visuel personnel modifié.

## Refonte plateformes — étape 5 : parcours guidé et récapitulatif — 2026-10-18

- Création en cinq étapes visibles : Identité, Carte, Présentation des jeux, Sidebar, Récapitulatif. Précédent/Suivant, accès direct, corrections depuis le récapitulatif ; champs conservés entre les étapes. Publication uniquement au récapitulatif, images facultatives et brouillon enregistrable partout. L’édition des plateformes publiées reste directe.
- Protection des réglages non enregistrés dans les deux écrans : rester ou quitter pour la navigation, alerte native au rechargement/fermeture ; navigation après sauvegarde autorisée. Les imports restent immédiatement stockés. Validation du récapitulatif et de la sauvegarde avec retour à l’identité/diaporama en cas de saisie invalide et erreur focalisée.
- Vérifié : TypeScript, lint, 11 tests ciblés, compilation. Navigateur sur plateforme temporaire : garde du premier écran, progression et retour, modèle conservé, date invalide, garde des réglages, abandon, sauvegarde/reprise du brouillon puis publication sans médias. Relecture en base du brouillon et de la publication ; fixture nettoyée, aucun jeu personnel modifié. Pas de migration ni changement d’export (v8).
- Suite : refonte fonctionnelle disponible pour une première plateforme réelle ; validation esthétique par Henri et complétion des visuels des plateformes encore génériques.

## Refonte plateformes — étape 4 : modèles indépendants et aperçus réels — 2026-10-18

- Dans Personnaliser → Présentation des jeux, le format des cartes de collection et la mise en scène boîte/support peuvent être choisis séparément. La sidebar et la fiche complète partagent ce second choix. Options : suivre la collection (défaut compatible), reprendre la présentation d’origine ou choisir un des modèles ; réinitialisation commune disponible.
- Aperçu avec un jeu de la plateforme, ou un autre jeu de la bibliothèque pour les plateformes vides. Carte et scène réelles, sans navigation ni modification de la fiche d’exemple. Schéma des proportions toujours disponible, notamment sans médias.
- `customization.scenePreset` ajouté au JSON existant, sans migration. Les anciens réglages restent identiques, y compris les ajustements Xbox/N64/Dreamcast. Bibliothèque générale et accueil de la sidebar inchangés. Export v8 conserve aussi ce choix.
- Vérifié : TypeScript, lint, 14 tests ciblés, compilation ; sauvegarde/relecture/export dans le script DB/fichiers isolé. Navigateur : aperçu réel, modèles distincts collection/sidebar, absence de navigation dans l’aperçu, schéma et retour à la géométrie Xbox d’origine. Essais non enregistrés sur les plateformes personnelles ; validation esthétique finale par Henri.
- Suite : retours d’utilisation sur les modèles et ajout des visuels des plateformes encore génériques.

## Refonte plateformes — étape 3 : création personnelle — 2026-10-18

- « Ajouter une plateforme » remplace l’ajout d’un PC personnel. Deux écrans : identité, marque, année/période, catégories cumulables Ordinateur/Console de salon/Portable et catalogue facultatif ; puis éditeur commun pour logo/fond/machine, modèles de jeux et sidebar. Même format de carte que les plateformes fournies.
- PC personnel présélectionné comme ordinateur avec catalogue PC pour IGDB. Jeux, notes et médias restent propres à chaque plateforme. Sans catalogue associé, ajout manuel et recherche globale disponibles. Catégories et marque également modifiables sur les plateformes existantes.
- Brouillons reprenables depuis « Créations en cours », absents des galeries et des sélecteurs de jeu ; publication atomique avec les réglages. Création idempotente ; suppression des plateformes personnelles vides et de leurs visuels, protégée si des jeux existent. Anciennes Machines conservées pour compatibilité, aucune restante en base locale.
- Migration additive appliquée (`ownerId`, `catalogPlatformId`, `isDraft`), client Prisma régénéré, export v8. Aucun jeu personnel déplacé ni modifié.
- Vérifié : TypeScript, lint, 49 tests, compilation, deux scripts DB/fichiers isolés (création simultanée sans doublon, isolation, brouillon, publication, catalogue PC simulé, jeux indépendants, huit rôles de visuels, export et suppression). Navigateur : création, sauvegarde/reprise du brouillon, publication, ouverture de l’univers et préremplissage de l’ajout de jeu ; plateforme temporaire nettoyée.
- Suite : validation esthétique et création d’une première plateforme avec les visuels choisis par Henri ; ajustements éventuels de l’ergonomie et des modèles.

## Refonte plateformes — étape 2 : éditeur commun — 2026-10-18

- Éditeur accessible depuis le crayon de chaque carte de Mes plateformes et de la sidebar : identité (titre, nom court, année/période), carte, modèles de jeux et accueil sidebar. Disponible aussi pour toutes les plateformes sans visuels dédiés.
- Carte : logo/fond/machine PNG/WebP, tailles et placement, aperçu réel, masquage et retour aux visuels fournis. Sidebar : composition héritée de la carte avec variantes et placement distincts, ou bandeau/affiches avec galerie et défilement conservés. Imports, activation, défaut, ordre et suppression confirmée partagent le service existant.
- Migration additive appliquée : `Platform.customization` et six rôles supplémentaires dans `PlatformVisualKind`. Identité catalogue préservée du seed, affichage personnalisé au chargement ; modèles appliqués à la galerie, aux scènes sidebar et fiches complètes. Bibliothèque générale au cadre commun, logo personnalisé repris. Export v7.
- Vérifié : TypeScript, lint, 47 tests (4 blocages de fichiers temporaires dans le sandbox, relance ciblée hors sandbox réussie), compilation. Script DB/fichiers isolé couvrant les huit rôles, la sauvegarde atomique, le rechargement, l’export et les suppressions. Navigateur : accès par crayon, aperçus carte/sidebar, choix de modèle et enregistrement complet sur plateforme temporaire nettoyée. Validation esthétique finale par Henri.
- Suite : étape 3, création de plateformes personnalisées et catégories multiples (console/ordinateur/portable), remplacement de l’ajout de PC personnel ; métadonnées des PC rattachées au catalogue PC. Aucune plateforme personnelle créée à cette étape.

## Refonte plateformes — étape 1 : modèles de présentation — 2026-10-18

- Modèles de galerie et de scène boîte/support regroupés dans `src/lib/presentation.ts`, réutilisables sans identifiant de plateforme. Affectations actuelles conservées, y compris les réglages N64, Dreamcast, mini-disque GameCube et décalage Xbox.
- Dimensions des scènes pilotées par les modèles via variables CSS ; styles de galerie liés à la présentation, pas au nom de la plateforme. Bibliothèque générale, préférences et plateformes non traitées conservent leur présentation actuelle.
- PC personnel « test » supprimé à la demande d’Henri, après vérification qu’il n’avait aucun jeu. Aucun jeu ni média supprimé.
- Vérifié : TypeScript, lint, 44 tests (4 échecs de fichiers temporaires dans le sandbox, relance ciblée hors sandbox réussie), compilation, formatage et diff. Page N64 HTTP 200 avec modèle et classes attendus. Validation visuelle par Henri.
- Suite validée : éditeur commun de plateformes et de leurs médias (carte et accueil sidebar), puis création de plateformes avec catégories multiples. Les futurs PC personnels seront rattachés au catalogue PC pour les métadonnées. Le formulaire actuel d’ajout de PC sera remplacé à cette étape.

## Années sur toutes les cartes de plateformes — 2026-10-18

- 32 plateformes datées, y compris celles sans visuels : année puis nombre de jeux, région en infobulle. France/Europe en priorité, Japon pour les PC Engine d’import ; années de plateformes plutôt que de variantes matérielles. PC générique sans date unique.
- Référentiel statique indépendant du champ historique `era`, sans migration ni modification des jeux. Sources et conventions dans `docs/platform-release-years.md`.
- Vérifié : TypeScript, lint ciblé, test de couverture du catalogue (32 dates et exclusion du PC), formatage et diff. Validation visuelle par Henri.

## Plateformes NEC — 2026-10-18

- Catalogue : PC Engine (CoreGrafx) et PC Engine CD (Duo-R), distinctes avec leurs identifiants IGDB. Famille NEC disponible automatiquement dans Mes plateformes ; les deux sont des consoles de salon, présentes dans Consoles et exclues de Portables et Ordinateurs.
- Cartes génériques en attendant les visuels dédiés. Aucun jeu ajouté.
- Deux entrées enregistrées et relues dans la base locale. Vérifié : lint ciblé, test des filtres NEC/Consoles/Portables/Ordinateurs, formatage et diff.

## Filtre Portables — 2026-10-18

- Mes plateformes : ajout de Portables (Game Boy, GBA, DS, 3DS, PSP, Switch et Switch 2). Consoles regroupe désormais les consoles de salon et hybrides ; Switch et Switch 2 appartiennent aux deux filtres. Familles de marques et tri par nombre de jeux conservés.
- PSP ajoutée au catalogue. Aucun jeu ni visuel ajouté.
- Vérifié : TypeScript, lint ciblé, test des filtres (portables, hybrides, ordinateurs et marques), formatage et diff. Validation visuelle par Henri.
- À prévoir : visuels dédiés CoreGrafx pour PC Engine et Duo-R pour PC Engine CD (plateformes ajoutées depuis).

## Logo des cartes Dreamcast contenu en hauteur — 2026-10-18

- Accueil et Mes plateformes : logo Dreamcast contenu dans une hauteur de 110 px (80 px sur mobile), entier et aligné en haut à gauche. Le titre et le nombre de jeux retrouvent leur place en bas de carte.
- Vérifié : formatage ciblé et diff CSS. Validation visuelle par Henri.

## Boîte et CD Xbox abaissés — 2026-10-17

- Sidebar Xbox : boîte et CD descendus ensemble de 42 px au total (30 px supplémentaires après le premier ajustement), avec une marge sous la scène augmentée d’autant pour préserver la séparation avec la note.
- Vérifié : formatage ciblé et diff CSS. Validation visuelle par Henri.

## Cadres Dreamcast aux proportions PAL — 2026-10-17

- Grille Dreamcast : cadre fixé au ratio 1,24 des boîtiers PAL, image entière occupant ce cadre. Remplace la hauteur automatique qui laissait des bandes latérales avec le dimensionnement des images différées ; titre et étoiles dessous, repli sans image carré.
- Vérifié : formatage ciblé et diff CSS. Validation visuelle par Henri.

## Marge des cartes Dreamcast — 2026-10-17

- Grille Dreamcast : cadre de jaquette ajusté au ratio naturel de l’image au lieu du carré imposé, pour supprimer la bande vide sous les boîtiers PAL. Titre et étoiles suivent immédiatement ; repli sans image toujours carré.
- Vérifié : formatage ciblé et diff CSS. Validation visuelle par Henri.

## CD Dreamcast centré en hauteur — 2026-10-17

- Sidebar : CD remonté de 20 % de son cadre (environ 60 px sur la capture fournie), pour aligner son centre avec celui de la boîte. Taille et position de la boîte conservées.
- Vérifié : formatage ciblé et diff CSS. Validation visuelle par Henri.

## Proportions et placement Dreamcast — 2026-10-17

- Sidebar : boîte et CD descendus de 24 px, espace sous la scène augmenté d’autant. CD réduit d’environ 15 % (cadre de 94 % à 80 %) pour rester plus petit que le boîtier, proportions des images conservées.
- Vérifié : formatage ciblé et diff CSS. Validation visuelle par Henri.

## Préremplissage plateforme à l’ajout — 2026-10-16

- Conflit de navigation reproduit : la galerie sortante pouvait restaurer ses filtres sur /games/new et effacer le paramètre de plateforme. Chemin de galerie désormais issu de sa propre route, avec garde empêchant une restauration après départ.
- Vérifié dans le navigateur : ajout depuis le header PS2, GameCube, Xbox et Dreamcast, paramètre conservé et bonne console présélectionnée. Aucun jeu créé. TypeScript, lint ciblé et tests de préférences validés.

## Identités PS2, GameCube, Xbox et Dreamcast — 2026-10-16

- Quatre plateformes déjà présentes au catalogue : douze assets fournis intégrés à l’accueil, Mes plateformes et aux sidebars de repli. Visuels personnels prioritaires.
- Galeries : boîtes verticales PS2/GameCube/Xbox, carrées Dreamcast, titre sur une ligne et étoiles. Ma bibliothèque et À découvrir : logo console, titre et année renseignée, images entières dans le cadre commun.
- Scènes boîte/disque adaptées en sidebar et fiche complète, mini-disque GameCube plus petit. Options, filtres, préférences et imports communs conservés. Aucun jeu ni média personnel ajouté.
- Vérifié : TypeScript, lint ciblé, compilation, formatage et diff ; douze copies identiques, dimensions et transparence contrôlées. Quatre pages et douze assets servis en HTTP 200, classes/logos/consoles présents dans le HTML local. Validation visuelle finale par Henri.

## Cartouche N64 décalée à droite — 2026-10-16

- Cartouche décalée vers la droite de 11,5 cqw avant réduction dans la sidebar, en complément de la boîte alignée à gauche. Taille et hauteur conservées.
- Vérifié : formatage et diff CSS. Validation visuelle par Henri.

## Boîte N64 alignée à gauche — 2026-10-16

- Boîte décalée vers la gauche dans la sidebar avec cartouche, pour retrouver l’alignement Amiga/PS1 après la réduction de l’ensemble. Taille, hauteur et position de la cartouche conservées.
- Vérifié : formatage et diff CSS. Validation visuelle par Henri.

## Boîte et cartouche N64 réduites et abaissées — 2026-10-16

- Dans la sidebar, ensemble boîte/cartouche réduit de 20 % et descendu de 24 px, proportions et alignement conservés. Marge sous la scène augmentée de 24 px pour préserver la séparation avec la note.
- Vérifié : formatage et diff CSS. Validation visuelle par Henri.

## Univers sans limite d’affichage — 2026-10-16

- Plafond de six plateformes supprimé dans « Mes univers » et les raccourcis du header : toutes les plateformes avec au moins un jeu sont affichées, dont la Super Nintendo. Liste fixe des raccourcis supprimée également.
- Header et raccourcis avec retour à la ligne quand la largeur manque. Aucun changement des données.
- Vérifié : TypeScript, lint ciblé, formatage et diff. Validation visuelle par Henri.

## Boîte importée automatiquement principale — 2026-10-15

- Import réussi depuis Boîte / jaquette dans la mise en scène : nouvelle image étoilée automatiquement, ancienne désélectionnée ; coverId synchronisé par le formulaire existant. Applicable à toutes les plateformes.
- Autres imports et sélection d’images existantes conservés ; choix modifiable ensuite avec l’étoile. Aucune modification rétroactive des jeux ; persistance à l’enregistrement de la fiche.
- Vérifié : TypeScript, lint ciblé, tests médias existants, formatage et diff.

## Objets PS1 légèrement abaissés — 2026-10-15

- Boîte et CD descendus ensemble de 12 px dans la sidebar, taille conservée. Espace sous la scène augmenté de 12 px pour préserver la séparation avec la note.
- Vérifié : formatage et diff CSS. Validation visuelle par Henri.

## Décor PS1 plus visible dans la sidebar — 2026-10-15

- Cadre de boîte ramené de 140 % à 112 % et cadre de CD de 118 % à 94 % de la hauteur des objets. Images entières, alignement inférieur conservé : leur bord supérieur descend et laisse davantage de place au décor.
- Note, souvenirs, fiche complète et autres plateformes inchangés.
- Vérifié : formatage ciblé et diff (CSS uniquement). Validation visuelle par Henri.

## Ctrl + molette dans Mes plateformes — 2026-10-15

- Raccourci sur la grille, même sens et cadence (160 ms) que la bibliothèque : bas ajoute une colonne, haut en retire une, bornes 1 à 4 et départ depuis le nombre affiché.
- Sélecteur et localStorage synchronisés via une action commune. Écoute native non passive nettoyée au démontage ; dialogue et saisie active exclus, défilement normal conservé sans Ctrl.
- Vérifié : TypeScript, lint ciblé, formatage et diff. Validation du geste par Henri.

## Plateformes en pleine largeur — 2026-10-15

- Suppression du plafond de 1540 px uniquement pour Mes plateformes : titre, filtres et cartes utilisent la largeur disponible avec des marges latérales de 20 à 64 px.
- Choix mémorisé de 1 à 4 colonnes et adaptation mobile conservés. Aucun changement aux autres pages.
- Vérifié : formatage ciblé et diff ; changement CSS uniquement. Validation visuelle par Henri.

## Nombre de colonnes des plateformes — 2026-10-15

- Sélecteur Colonnes (1 à 4, défaut 2) à droite des filtres de Mes plateformes. Réglage conservé dans localStorage, restauré après hydratation, accès au stockage protégé.
- Grille adaptative : cartes de 280 px minimum si possible, une colonne sur mobile. Préférence conservée lors des changements de filtre ; accueil et bibliothèques de jeux inchangés.
- Vérification : TypeScript, lint ciblé, compilation, formatage et diff. Validation visuelle par Henri.

## Filtre Consoles — 2026-10-15

- Ajout de « Consoles » après « Ordinateurs » dans Mes plateformes : regroupe toutes les marques de consoles, de salon et portables, en excluant la famille Ordinateurs. Tri par nombre de jeux conservé.
- Section des PC personnels limitée aux filtres Toutes et Ordinateurs ; état actif des boutons annoncé avec aria-pressed.
- Vérification : TypeScript, lint et formatage ciblés, diff. Aucun changement de données.

## Identités PlayStation et Nintendo 64 — 2026-10-15

- Six assets fournis copiés sans modification dans `public/platforms/ps1/` et `public/platforms/n64/` : fonds, logos et consoles/manettes. Cartes, logos des galeries mixtes, accueil de sidebar et raccourcis Mes univers raccordés ; visuels personnels prioritaires.
- Galeries PS1 carrées et N64 horizontales : titre sur une ligne et étoiles dessous, étoiles vides sans note, Megastar conservé. Densité et préférences existantes conservées.
- Scènes sidebar/fiche complète adaptées aux boîtiers et CD PS1, boîtes et cartouches N64. Médias affichés entiers ; aucun jeu ni média de jeu ajouté.
- Vérifié : TypeScript, lint ciblé, compilation, formatage et diff. Six copies identiques aux originaux, dimensions et transparence contrôlées. Pages PS1/N64 et six assets servis en HTTP 200 ; nouvelles classes et images confirmées dans le HTML local. Validation visuelle finale par Henri, notamment avec les futurs médias de jeux.

## Préférences de bibliothèque par plateforme — 2026-10-14

- Mémorisation localStorage existante complétée : restauration également lors d’un retour sans filtres sur la même plateforme, sans remontage du composant.
- Portée affichée enregistrée explicitement lors des changements ; choix d’un lien explicite mémorisés à l’entrée. Joués / À découvrir / Possédés / Tous mes jeux, Megastar et autres options restent indépendants par galerie ; recherche temporaire.
- Vérification : TypeScript, lint et tests ciblés de préférences (quatre portées, Megastar et isolation SNES/Amiga). Validation visuelle par Henri.

## Étoiles sous les titres Super Nintendo — 2026-10-14

- Cartes SNES en grille : étoiles sous le titre, espacement et marge intérieure identiques aux autres univers ; titre toujours sur une ligne.
- Vérification : formatage ciblé et diff (CSS uniquement). Validation visuelle par Henri.

## Cartes Mega Drive et Super Nintendo — 2026-10-14

- Activation de la classe plateforme Mega Drive manquante : sous la jaquette, titre sur une ligne et étoiles, sans année, plateforme, statut ni souvenir, comme Amiga/Atari/Amstrad.
- Étoiles vides pour les jeux Mega Drive et Super Nintendo sans note, sans leur attribuer une note zéro. Titres SNES sur une ligne aussi en liste ; nom complet au survol.
- Vérification : TypeScript, lint et formatage ciblés, diff. Validation visuelle par Henri.

## Plateformes par nombre de jeux — 2026-10-13

- Mes plateformes : classement par nombre total de jeux décroissant, y compris sous les filtres de famille. Égalités départagées par nom en français ; plateformes vides en dernier. Même départage sur l’accueil, déjà trié par nombre de jeux.
- Vérification : TypeScript, lint et formatage ciblés, diff. Aucun changement des données.

## Identité Mega Drive — 2026-10-13

- Assets de présentation fournis (console/manette, logo et fond quadrillé rouge/graphite) copiés sans modification dans `public/platforms/megadrive/`. Carte d’accueil et Mes plateformes composée comme la référence ; logo aussi dans les galeries mixtes et raccourci d’univers dès qu’un jeu existe.
- Sidebar sans sélection : logo et composition console sur le fond fourni, responsive, en repli des bandeaux/affiches personnels. Aucun média personnel ni exemple Orbital importé dans la bibliothèque.
- Galerie verticale 2:3, titre et étoiles comme Amiga/Atari ST. Consultation : boîte verticale agrandie et cartouche large à droite, proportions conservées dans la sidebar et la fiche complète. Fond propre au jeu toujours disponible via l’éditeur commun.
- Vérifié : TypeScript, lint ciblé, compilation, formatage et diff ; dimensions/transparence des trois assets contrôlées. Validation visuelle finale par Henri.

## Supprimer depuis l’édition — 2026-10-10

- Action « Supprimer ce jeu » en rouge tout en bas de l’édition, avec confirmation nominative. Suppression puis retour à la galerie d’origine et notification ; doubles soumissions bloquées pendant import/sauvegarde/suppression. Action existante des détails conservée.
- Fiche et relations supprimées en cascade ; médias propres au jeu et à ses possessions retirés de la base et du disque. Images partagées conservées. Nettoyage des miniatures de la révision courante et de l’ancienne clé identifiable, après drainage des conversions ; dossiers média vides retirés. Échec disque/verrou signalé dans la notification sans annoncer un échec de suppression de fiche.
- Vérifié : TypeScript, lint, 39 tests, compilation et contrôle DB avec fixtures temporaires (partage, possessions, lignes média, original et cache). Les conversions Sharp et le contrôle DB nécessitent l’accès local hors isolation. Validation visuelle par Henri. Anciennes révisions de cache devenues non identifiables et imports abandonnés sans association : aucune purge globale ajoutée.

## Fonds Amiga et Amstrad — 2026-10-10

- Cartes de l’accueil et de Mes plateformes : nouveaux fonds fournis par Henri, arc-en-ciel sur anthracite pour Amiga et graphite/rouge pour Amstrad. Copies inchangées dans `public/platforms/amiga/graphite.webp` et `public/platforms/amstrad/graphite.webp`, centrées en `cover`. Dégradés et anciennes couches de rayures atténuées retirés ; placements du logo/matériel, dimensions et responsive conservés. Même fond appliqué aux bandeaux historiques masqués.
- Vérifié : empreintes des copies identiques aux sources, formatage ciblé et diff ; deux cartes complètes affichées dans Chrome sur l’accueil. Serveur Vite local relancé en arrière-plan sur le port 3000. Changement CSS/assets uniquement.

## Fond Super Nintendo — 2026-10-10

- Carte Super Nintendo sur l’accueil et Mes plateformes : fond Aurora remplacé par le fond graphite aux quatre formes colorées fourni par Henri, copié sans modification dans `public/platforms/snes/graphite.webp`. Ancien voile diagonal retiré ; même fond appliqué au bandeau historique masqué. Placement du logo/console et dimensions conservés.
- Correction du fond uni reproduit dans Chrome : le serveur répondait 200 et le CSS référençait l’image, mais elle restait absente même après rechargement. Renommage de `background.webp` en `graphite.webp` : fond désormais visible dans Chrome après actualisation CSS, fichier inchangé. Cause exacte du blocage de l’ancien chemin non établie.
- Vérifié : copie identique à l’original, rendu réel de la carte sur l’accueil dans Chrome, formatage ciblé et diff. Changement CSS/asset uniquement.

## Atari ST — 2026-10-10

- Plateforme ajoutée au catalogue et à la base locale : `atari-st`, famille Ordinateurs, 1985, IGDB 63 (Atari ST/STE confirmé par l’API). Disponible dans les filtres et l’ajout manuel/IGDB ; ajout depuis son univers prérempli.
- Trois assets fournis copiés sans modification dans `public/platforms/atari-st/` : fond bleu marine à diagonales, logo bleu/blanc et ordinateur avec souris. Carte de même format que l’Amiga, logo à gauche et matériel à droite ; adaptation mobile. Logo aussi dans les galeries mixtes et l’accueil de l’univers, avec fond/matériel de repli en attendant des visuels personnels.
- Galerie comparable à l’Amiga : jaquettes verticales entières, alignées en haut, titre sur une ligne et étoiles, Megastar conservé. Raccourci du header disponible dès qu’un jeu Atari ST est enregistré. Quatre statistiques et éditeur de visuels communs conservés.
- Vérifié : TypeScript, lint ciblé, compilation, formatage et diff. Pages Mes plateformes/Atari ST et trois images servies en HTTP 200 ; octets des images servis identiques aux fichiers copiés. Serveur local démarré sur le port 3000 ; validation visuelle finale par Henri.

## Jaquettes chargées mais invisibles dans Chrome — 2026-10-10

- Symptôme reproduit dans Chrome sur la grille Amiga : Beneath a Steel Sky, Banshee, The Chaos Engine et Guy Roux Manager restent vides alors que leurs images sont complètes, avec dimensions et source valides. Le blocage est au rendu, pas à la génération des miniatures.
- Retrait de `decoding="async"` forcé dans le helper commun des images ; retour au choix natif du navigateur. Après modification et reconstruction de la grille par changement de filtre au clavier, les deux premières rangées s’affichent entièrement sans survol des cartes ni défilement. Sources responsives, chargement différé et cache disque conservés.
- Vérifié : TypeScript, lint ciblé, formatage et diff ; contrôle visuel Chrome Amiga puis SNES sans survol/défilement. Aucun changement serveur ou de données.
- Pour les contrôles Chrome : ouvrir une nouvelle galerie depuis un lien de Luden avec Ctrl+clic évite l’erreur générique rencontrée avec les ouvertures directes automatisées. Ne pas quitter/recharger un formulaire en cours dans l’onglet utilisateur ; contrôle effectué dans un onglet séparé.

## Cache des miniatures stable après lecture/synchronisation — 2026-10-10

- Audit sur trois jaquettes, quatre accès chacune : les variantes déjà identifiées sont réutilisées sans réécriture. Sur deux sources, la première lecture a changé `ctime` alors que taille, `mtime` et SHA-256 du contenu restaient identiques ; l’ancienne clé incluait cette date de métadonnées et pouvait perdre la référence au cache.
- Clé désormais fondée sur chemin, taille et `mtime`, sans `ctime`. Un changement de métadonnées seul ne déclenche plus de conversion. Les anciennes variantes encore identifiables sont reprises par copie atomique, sans recalcul ; une ancienne révision devenue introuvable nécessite une génération unique. Originaux et comportement non bloquant conservés.
- Tests : changement de métadonnées sans modification du contenu conserve octets, date et dossier de miniature ; reprise de l’ancien cache sur trois accès avec zéro conversion. Modification du contenu, suppression et conversions en arrière-plan toujours couvertes.
- Vérifié : TypeScript, lint, 38 tests, compilation, formatage et diff. Après correction, contrôle HTTP sur trois jaquettes × quatre accès : miniatures servies dès la reprise de l’ancien cache, dates d’écriture inchangées aux accès suivants et contenu original intact.

## Affichage immédiat quand les miniatures manquent — 2026-10-10

- Correction de la régression au premier affichage : les réponses image attendaient les conversions, limitées à deux simultanément. Les grandes grilles formaient une file d’attente visible.
- Miniature absente/en cours : original servi sans attendre la conversion, avec `private, no-store`. Génération en arrière-plan, toujours mutualisée et limitée à deux traitements ; miniature réutilisée aux affichages suivants. Aucun changement aux médias, à la présentation ou au chargement différé existant.
- Test de régression avec conversion volontairement bloquée : huit requêtes retournent les originaux avant sa libération, une seule miniature générée puis réutilisée. Contrôle HTTP local à froid : original servi en 41 ms ; demande suivante avec miniature en cache, dimensions et en-têtes corrects. Mesure ponctuelle d’une image, pas un temps global de navigation.
- Vérifié : TypeScript, lint, 37 tests, compilation, formatage et diff. Rendu visuel à confirmer par Henri.

## Miniatures automatiques — 2026-10-10

- Variantes WebP de 320, 640 et 1280 px de large, créées au premier affichage puis conservées sous `LUDEN_DATA_DIR/cache/thumbnails/v1`. Fonctionne pour les médias existants et futurs imports, sans migration ; proportions/transparence conservées et aucun agrandissement.
- Jaquettes des galeries, boîtes/supports/logos des sidebars et petites captures/galeries média utilisent des sources adaptées à leur taille. Grandes scènes et agrandissements conservent les originaux ; fonds et illustrations de plateformes inchangés.
- Deux conversions simultanées maximum, requêtes identiques mutualisées, écriture atomique et repli sur l’original si le cache échoue. Contrôles local/propriétaire conservés, trois tailles autorisées seulement. Entrée Sharp en mémoire pour libérer les fichiers Windows après génération. Anciennes variantes non purgées automatiquement ; cache régénérable et excluable des sauvegardes.
- Mesure locale sur trois jaquettes réelles : 320 px de 80 à 91 % plus légères, lectures du cache d’environ 1 à 3 ms. Cela mesure les fichiers, pas le temps complet de chargement de la bibliothèque ; rendu de toutes les cartes encore conservé.
- Vérifié : TypeScript, lint, 36 tests, dont trois tests de miniatures (dimensions/transparence, original intact, concurrence/cache, remplacement/suppression, échecs et chemins bornés), compilation. Contrôle HTTP réel : galerie avec sources adaptées, variantes 320/640 valides, taille invalide 400, origine étrangère et média absent 404. Le navigateur piloté affiche la page d’erreur générique sans diagnostic console, tandis que le contrôle HTTP réussit ; rendu visuel final à confirmer par Henri.

## Titres des cartes sur une ligne — 2026-10-10

- Bibliothèque et découverte, grille et liste : titre limité à une ligne avec points de suspension ; titre complet au survol. Rangée de titre réduite de 40 à 20 px en grille.
- Vérifié : formatage ciblé et diff. Validation visuelle par Henri ; correction CSS seule.

## Cartes mixtes simplifiées et vrais logos — 2026-10-09

- Bibliothèque et découverte, grille et liste : jaquette, logo de plateforme, année et titre uniquement, avec le sceau Megastar conservé. Retrait des notes, mentions « Pas encore noté », statuts, possession et extraits de souvenirs sur ces cartes ; données toujours accessibles dans la consultation.
- Logos existants Amiga, Amstrad et Super Nintendo affichés entiers jusqu’à 140 × 32 px ; suppression des étiquettes colorées. Nom court simple pour les plateformes sans logo disponible.
- Grille ramenée à deux rangées sous la jaquette (logo/année 36 px, titre 40 px), sans espaces réservés aux informations retirées. Autres pages conservées.
- Vérifié : TypeScript, lint ciblé, formatage et diff ; logos sources inspectés. Validation du rendu final par Henri.

## Plateformes mieux identifiées dans les galeries mixtes — 2026-10-09

- « Ma bibliothèque » et « À découvrir », grille et liste : étiquette de plateforme en 12 px gras clair, fond/bordure colorés et pastille, nom complet au survol. Année séparée à droite ; nom long tronqué si nécessaire.
- Rangée de plateforme portée à 28 px dans les grilles homogènes ; titres, notes et souvenirs restent alignés. Présentation discrète conservée sur les autres pages.
- Vérifié : TypeScript, lint ciblé, formatage et diff. Validation visuelle par Henri ; aucun changement de données.

## Barre stable en tri aléatoire — 2026-10-09

- Sélecteur de tri et bouton « Remélanger » réunis dans un bloc de largeur fixe (190 px, 160 px sur mobile). Le bouton réduit l’espace du sélecteur sans élargir les contrôles : choisir Aléatoire ne déclenche plus de retour à la ligne supplémentaire.
- Correction commune à toutes les galeries ; repli responsive et actions accessibles conservés.
- Vérifié : TypeScript, lint ciblé, formatage et diff. Validation visuelle par Henri.

## Plateformes homogènes sur l’accueil — 2026-10-09

- Les cartes de plateformes de l’accueil partagent désormais le format de « Mes plateformes » : deux par ligne, 250 px de haut, marges et textes identiques ; une par ligne et 190 px de haut sur mobile.
- Règles CSS communes pour les cartes illustrées et les visuels de repli.
- Vérifié : formatage ciblé et diff. Validation visuelle par Henri ; correction CSS seule.

## Découverte homogène entre plateformes — 2026-10-09

- « À découvrir » partage les styles de « Ma bibliothèque » : cartes de même largeur, jaquettes entières dans un cadre carré, titres sur deux lignes et informations alignées, même sans note ou souvenir.
- Densité manuelle, filtres et tri communs conservés ; deux colonnes sur mobile. Vue liste et univers plateforme inchangés.
- Vérifié : lint ciblé, formatage et diff. Validation visuelle par Henri ; aucun changement de données.

## Tri aléatoire commun — 2026-10-09

- « Aléatoire » dans toutes les galeries (bibliothèque, plateformes, collections, découverte), en grille/liste ; bouton accessible « Remélanger les jeux », désactivé sous deux résultats.
- Rang déterministe par identifiant et graine mémorisée dans l’URL/préférences : ordre stable après filtrage, édition, changement de densité et retour de fiche. Regroupement conservé, mélange à l’intérieur de chaque catégorie. Aucune écriture en base.
- Calcul O(n log n), un rang par jeu. Mesure locale sur données fictives (hors rendu/images) : médiane 0,3 ms pour 1 000 jeux, 3,6 ms pour 10 000 et 24,7 ms pour 50 000.
- Vérifié : TypeScript, lint, 33 tests dont quatre nouveaux, formatage et diff. Le test existant de rangement a rencontré EPERM dans le temporaire protégé Windows ; relancé avec succès dans `.local/test-tmp`. Validation visuelle par Henri.

## Bibliothèque homogène entre plateformes — 2026-10-09

- Grille de « Ma bibliothèque » : une colonne par jeu, cadre carré commun pour les jaquettes entières, centrées et non déformées. Colonnes automatiques de 200 px minimum, deux sur mobile ; densité manuelle conservée.
- Plateforme/année, titre sur deux lignes, note, statut et souvenir alignés dans des rangées de hauteur commune, y compris sans note ou souvenir. Vue liste et univers plateforme conservés.
- Vérifié : TypeScript, lint ciblé, formatage et diff. Validation visuelle par Henri ; aucun changement de données.

## Cartes de plateformes de même taille — 2026-10-09

- « Mes plateformes » : toutes les cartes adoptent le format Amiga/Amstrad/Super Nintendo, deux par ligne et 250 px de haut ; une par ligne et 190 px sous 720 px. Marges intérieures, noms et compteurs harmonisés.
- Styles limités à cette page ; illustrations existantes et visuels de repli conservés.
- Vérification : formatage ciblé et diff ; validation visuelle par Henri. Correction CSS seule.

## Trois lignes de souvenirs et contrôles regroupés — 2026-10-04

- Toutes les sidebars : extrait d’au moins trois lignes si le texte est assez long ; quatre ou six suivant la hauteur disponible. Suppression du calcul de lignes en fonction d’un bloc lui-même rétréci, qui pouvait ramener certains souvenirs à une ligne. Texte court toujours ajusté à son contenu ; lecture complète et aperçu conservés.
- Lien de pied « Ouvrir la fiche complète » supprimé ; scène cliquable et Entrée conservées. Collections et types réelle/rêvée placés à la suite des statuts, avec repli si la largeur manque, sans masquage en petite hauteur.
- Si la fenêtre est exceptionnellement trop petite, seul le contenu inférieur peut défiler pour garder le minimum de trois lignes accessible. Visuels supérieurs conservés.
- Vérifié : TypeScript, lint ciblé, formatage et diff. Navigateur intégré sur Kick Off 2 : six lignes à 2560 × 1440, trois lignes à 1440 × 800 sans débordement (346/346 px), collections alignées aux statuts en grande largeur, lecture complète et ouverture de fiche par la scène. Aucune donnée personnelle modifiée.

## Souvenirs au premier plan — 2026-10-04

- Sidebar commune à toutes les plateformes : « Mes souvenirs » immédiatement après les étoiles et Megastar, avant métadonnées, statuts et collections. Ordre du DOM identique à l’ordre visuel ; fiche complète conservée.
- Fond brun doré plus marqué, liseré ambre, texte ivoire en 20 px (18 px quand la hauteur manque). Bloc ajusté au contenu, jusqu’à six lignes, sans grand vide sous un souvenir court ; hauteur naturelle conservée pour permettre à l’extrait de grandir après redimensionnement.
- Petites hauteurs : une ligne lisible et « Lire la suite » prioritaires, collections masquées et galerie réduite. Lecture complète, aperçu au survol et édition conservés.
- Vérifié : TypeScript, lint ciblé, formatage et compilation. Navigateur : ordre, souvenir court (34 px de texte dans un bloc de 92 px), lecture complète ; version compilée à 1440 × 800 sans chevauchement/débordement, puis retour à 20 px à 2560 × 1440. Aucune donnée personnelle modifiée. Validation esthétique finale par Henri.
- L’ouverture automatisée de nouvelles pages dans Chrome a affiché une erreur générique ; non reproduite dans le navigateur intégré ni par HTTP local. Serveur compilé temporaire de contrôle arrêté après vérification.

## Bouton principal de l’accueil — 2026-10-03

- « Parcourir mes souvenirs » adopte le violet, le texte blanc, la bordure lavande et l’ombre discrète du bouton « Ajouter un jeu ». Même traitement pour « Commencer mon histoire » en bibliothèque vide ; destination et dimensions conservées.
- Vérifié : styles calculés identiques au bouton du header dans le navigateur, lien vers la bibliothèque conservé, formatage et diff propres. Correction CSS seule.

## Glissement plus doux de la galerie — 2026-10-03

- Chaque déplacement utilise une transition de 750 ms avec départ et arrivée progressifs, au lieu de la durée native du navigateur. Cadence de 2 secondes et boucle continue conservées, flèches comprises. Interactions directes et préférence de mouvement réduit respectées ; animation nettoyée au changement de vue/jeu.
- Vérifié : TypeScript, lint ciblé, formatage ; navigateur : positions intermédiaires puis arrivée exacte à la vignette suivante, retour progressif et franchissement de la jonction de boucle. Validation du ressenti par Henri.

## Lecture des souvenirs — 2026-10-03

- Correction de la règle générique des fenêtres qui réduisait le texte complet à 12 px : souvenir en 18 px contrasté, interligne 1,75 et fenêtre jusqu’à 720 px. Lien « Lire la suite » agrandi à 16 px.
- Aperçu flottant du souvenir entier après 350 ms de survol ou au focus clavier. Transfert du pointeur vers l’encadré possible, Échap ferme l’aperçu sans fermer le jeu ; clic conserve la fenêtre complète. Texte long défilable dans l’aperçu, sidebar inchangée en hauteur.
- Petites hauteurs : espacements et vignettes réduits pour que le lien agrandi ne chevauche pas la galerie. Vérifié : TypeScript, lint ciblé, formatage ; navigateur : aperçu au focus, Échap, ouverture au clic, styles calculés 16/18 px, fenêtre 720 px et panneau sans débordement (641/641 px).

## Galerie de tous les médias en sidebar — 2026-10-03

- « Captures d’écran » devient « Galerie » dans la sidebar de toutes les plateformes. Captures en premier, puis toutes les autres images associées au jeu dans leur ordre enregistré : jaquettes, boîtes, publicités, supports, documents et divers. Galerie disponible même sans capture.
- Compteur, Voir tout, libellés de navigation et agrandissement adaptés ; catégorie affichée dans la fenêtre d’image. Boucle continue et rythme conservés. La fiche complète garde ses captures et ses médias séparés.
- Vérifié : TypeScript, lint ciblé et formatage ; navigateur sur Bruce Lee : 9 images (5 captures, 2 jaquettes, 2 divers), aperçu complet, jaquette agrandie avec le bon compteur/catégorie, sections de la fiche complète conservées.

## Molette au-dessus de la sidebar — 2026-10-03

- Suppression du confinement vertical du défilement (`overscroll-behavior: contain`) sur la sidebar commune. La molette continue naturellement vers la galerie lorsque le panneau ne défile pas, accueil plateforme et aperçu jeu compris.
- Vérifié dans le navigateur : défilement sur l’accueil, la scène du jeu et les captures dans les deux sens ; position de page modifiée, scrollTop du panneau maintenu à 0. Formatage et diff vérifiés ; correction CSS seule.

## Boucle continue des captures — 2026-10-03

- La première capture suit désormais la dernière dans la bande, sans retour animé vers la gauche. Copies visuelles et repositionnement invisible avant le pas suivant ; flèches circulaires dans les deux sens. Largeurs fractionnaires prises en compte pour éviter une dérive du raccord.
- Rythme de 2 secondes, plusieurs vignettes visibles, pause et agrandissement conservés. La boucle se désactive si toutes les images tiennent dans le panneau ; adaptation à sa largeur par ResizeObserver.
- Vérifié : TypeScript, lint ciblé, formatage ; navigateur sur Bruce Lee : fin de bande affichant 5 puis 1, suite vers 2/3, flèche précédente et ouverture de la capture répétée comme capture 1 sur 5. Aucune donnée personnelle modifiée.

## Confirmation Megastar — 2026-10-03

- Dans la sidebar de toutes les plateformes, activer ou retirer Megastar ouvre une confirmation nommant le jeu et l’action. Aucune sauvegarde avant validation ; annulation/fermeture sans modification. Boutons bloqués pendant l’enregistrement, erreur affichée dans la fenêtre pour réessayer.
- Vérifié : TypeScript, lint ciblé et formatage ; navigateur : ajout sur Bruce Lee annulé, retrait sur Match Day II fermé par Échap, états initiaux conservés. Aucune donnée personnelle modifiée pendant les essais.

## Captures animées dans la sidebar — 2026-10-03

- Bande commune à toutes les plateformes : avance douce d’une vignette toutes les 2 secondes et retour au début, plusieurs images toujours visibles. Bouton pause/reprise discret, flèches et agrandissement conservés. Aucun changement de dimensions de la scène supérieure.
- Pause au survol/focus, dans une modale ou un onglet masqué ; automatisme désactivé avec la préférence de mouvement réduit et quand les images tiennent déjà dans la bande. Fiche complète inchangée.
- Vérifié : TypeScript, lint ciblé, formatage ; navigateur sur Bruce Lee : avance automatique, position conservée après pause, ouverture de la capture 2 en grand. Validation du rythme par Henri.

## Raccourcis d’historique et plateformes — 2026-10-03

- Changement de plateforme déplacé vers Alt + Maj + gauche/droite (infobulles et accessibilité mises à jour). Alt + gauche/droite n’est plus intercepté : les souris qui émettent ces raccourcis peuvent utiliser le retour/avance navigateur.
- Vérifié dans le navigateur : Alt + gauche/droite ne change plus de plateforme ; retour natif depuis fiche et édition restaure le même jeu en sidebar, avance rouvre la fiche ; Alt + Maj + droite change de plateforme. Le matériel souris lui-même reste à valider par Henri. TypeScript, lint ciblé et formatage vérifiés.

## Survol de la scène — 2026-10-02

- Sur toutes les plateformes, seul le curseur passe en main au survol de la scène supérieure : suppression du cadre, du voile et de l’étiquette. Clic vers la fiche complète et repère de focus clavier conservés.
- Vérifié : TypeScript, lint ciblé et formatage.

## Retour souris depuis une fiche — 2026-10-02

- Dans l’explorateur des galeries, l’ouverture de la fiche complète ou de l’édition ajoute une étape à l’historique du navigateur sans changer l’URL. Détail → édition remplace cette étape : Retour souris/navigateur rejoint directement la galerie avec le jeu courant en sidebar, filtres et défilement conservés.
- Échap/retour de la fiche consomment la même étape, sans empiler de retours vides. Annuler/Enregistrer dans l’éditeur gardent leur destination précédente ; l’avance navigateur peut rouvrir la vue. Navigation bloquée pendant une sauvegarde ou un import ; brouillon non enregistré abandonné comme avec Annuler.
- Vérifié : TypeScript et lint ciblé, compilation ; navigateur : retour depuis détail, édition depuis détail/sidebar, retours répétés et avance, même jeu sélectionné et défilement 2531 px restauré après ouverture clavier. URLs directes de jeu hors explorateur inchangées.

## Refonte de la sidebar — 2026-10-02

- Présentation commune à toutes les plateformes : note en grandes étoiles, Megastar distinct, crayon d’édition discret ; souvenirs dans un bloc chaud doré, trois captures sans cadre imbriqué (deux en panneau étroit), lien sobre vers la fiche. « Ajouter un jeu » passe au violet ; édition de l’accueil plateforme réduite à un crayon.
- Haut strictement conservé : dimensions, logos, boîtes et supports, ajustements Amiga compris. Zone cliquable transparente couvrant la scène et ses objets, avec indication au survol/focus ; flèches et retour indépendants, raccourcis conservés.
- Desktop sans défilement vertical de sidebar : hauteur inférieure flexible, extrait jusqu’à six lignes entières et captures adaptés à l’espace. Métadonnées secondaires/aide clavier masquées lorsque la place manque. Souvenir complet et édition dans une fenêtre ; mobile garde son défilement de page.
- Demi-étoiles à la souris et au clavier : aucune note enregistrée avant confirmation explicite, suppression comprise. Annulation conserve l’ancienne note. États compacts joué/possession/découverte indépendants ; collections nommées réelles/rêvées affichées séparément, sans modifier les règles métier.
- Vérifications : TypeScript, lint, 29 tests et compilation réussis. Navigateur : confirmation 5 → 4,5 annulée (5 conservé), clic scène, flèches/Entrée/Échap, lecture complète et édition annulée ; Amiga/SNES/Amstrad sans débordement vertical aux formats contrôlés. Aucune donnée personnelle modifiée. Validation esthétique finale par Henri.

## Navigation circulaire des jeux — 2026-10-02

- Gauche sur le premier jeu rejoint le dernier ; droite sur le dernier revient au premier. Ordre filtré/regroupé conservé dans la galerie, la sidebar et la fiche complète, y compris les URLs directes. Boutons précédent/suivant actifs aux extrémités, désactivés pour un seul jeu. Haut/bas dans la grille restent liés aux rangées, sans boucle.
- Vérifié : TypeScript, lint ciblé, formatage et quatre tests de navigation (boucle dans les deux sens, listes vide/unique, cible filtrée et rangées). Aucun serveur supplémentaire lancé.

## Serveur compilé et navigation clavier — 2026-10-02

- Le serveur sur le port 3000 utilisait encore la compilation du 1er octobre à 15 h 22, antérieure aux derniers raccourcis et corrections de focus. Serveur arrêté, compilation actuelle générée puis serveur redémarré sur l’interface locale. Aucune modification du code de navigation nécessaire pour les symptômes reproduits sur cette ancienne version.
- Vérification avec des frappes sur le focus courant, sans clic ni focus forcé par le test : rechargement → Entrée ouvre le jeu ; deuxième Entrée ouvre la fiche complète ; Échap revient à la sidebar et droite change de jeu ; Échap revient à l’accueil et droite navigue dans les jaquettes ; sidebar masquée, droite puis Entrée rouvre le jeu. Alt + droite passe à Amstrad ; rechargement puis Entrée ouvre directement la première jaquette.
- Compilation réussie. README précise la différence entre serveur compilé et développement ainsi que la procédure de mise à jour.

## Navigation clavier sans sidebar — 2026-10-01

- Arrivée dans une plateforme : focus sur la première jaquette, puis navigation aux flèches sans ouverture de jeu, même si l’accueil de la plateforme est affiché. Entrée ouvre la sidebar du jeu ciblé. Le focus initial ne se répète pas à la fermeture d’un jeu ni au changement de filtre sur la même page.
- Vérifié pour l’arrivée : TypeScript, lint ciblé et formatage ; navigateur Amiga → Amstrad : première jaquette ciblée, droite déplace le focus en conservant l’accueil, Entrée ouvre Daley Thompson’s Decathlon dans la sidebar.
- Sidebar masquée : les quatre flèches déplacent le focus entre les jaquettes visibles, à partir du dernier jeu consulté (premier résultat si absent). Aucun panneau ne s’ouvre avant Entrée sur la jaquette ; une deuxième Entrée dans la sidebar ouvre ensuite le détail. Ordre filtré/regroupé et rangées réelles respectés, sans contour de sélection conservé à la fermeture. Boucle horizontale ajoutée le 2 octobre.
- Alt + gauche/droite change d’univers avec la même boucle et le même ordre que les flèches du bandeau, sidebar visible ou masquée. Ces touches remplacent l’historique navigateur uniquement sur une page de plateforme, hors champs, édition, modales et fermeture animée. Tab conserve son usage habituel.
- Vérifié : TypeScript, lint ciblé, formatage et trois tests de navigation ; navigateur : double Échap → droite/bas sans panneau ni jeu sélectionné → Entrée sur Rick Dangerous 2 ouvre sa sidebar → Entrée ouvre le détail ; Alt + droite/gauche : Amiga → Amstrad → Amiga.

## Raccourci vers la fiche complète — 2026-10-01

- Entrée ouvre la vue détaillée du jeu sélectionné dans la sidebar, avec la même mémorisation du défilement que le bouton. Disponible aussi depuis l’aperçu d’une URL directe. Champs, contrôles/liens, édition, composition de texte et modales protégés ; rappel dans l’aide clavier et sur le bouton.
- Vérifié : TypeScript, lint ciblé et formatage ; navigateur : Entrée sur Another World ouvre le détail, Échap revient à l’aperçu, Entrée sur « Jeu suivant » conserve l’action native et ouvre Hunter dans la sidebar.

## Fond de la fiche complète — 2026-10-01

- Toutes plateformes : fond sorti du bandeau supérieur pour passer derrière le contenu de la fiche complète, à pleine largeur et hauteur proportionnelle. Fondu au bas de l’image, voile sombre et cartes plus opaques pour la lisibilité. Logo, boîte et support gardent leur place en haut ; cadrage de sidebar et repli sans fond conservés.
- Vérifié : TypeScript, lint ciblé et formatage ; contrôle navigateur sur Player Manager (fond haut de 712 px pour un en-tête de 280 px à 1280 px de largeur), cartes lisibles et cadrage de sidebar retrouvé au retour.

## Sidebar des jeux Amiga — 2026-10-01

- Boîte agrandie de 15 % en hauteur par rapport à son cadre précédent (112 → 128,8 %), proportions conservées. Recentrage horizontal annulé : positions et répartition précédentes restaurées. Disquette toujours abaissée de 8 px pour partager le même ancrage inférieur que la boîte. Réglages limités à la sidebar Amiga.
- Vérifié : TypeScript, lint ciblé et formatage ; contrôle navigateur sur Another World, cadres de la boîte et du support alignés en bas.

## Désélection d’un jeu — 2026-10-01

- À la fermeture de la fiche par Échap ou le bouton retour, le focus rejoint l’accueil de la sidebar (ou le contenu principal hors univers), plutôt que la jaquette. Le contour de focus ne peut plus laisser croire que le jeu reste sélectionné. Le retour de la vue détaillée vers la fiche sidebar conserve sa sélection.
- Vérifié : TypeScript, lint ciblé et formatage ; navigateur sur Another World : Échap et retour souris retirent la sélection, le contour et le halo, avec focus sur l’accueil de l’univers.

## Barre de filtres — 2026-10-01

- Bouton de réouverture « Sidebar » placé à l’extrémité droite de la barre, après le compteur et la réinitialisation, du côté du panneau. Action et identifiant de focus conservés.
- Recherche globale de l’en-tête vidée au changement de page et après lancement d’une recherche ; la requête envoyée à la bibliothèque reste appliquée aux résultats.
- Compteur compact « affichés / total » et icône de réinitialisation intégrés à la ligne principale, avec libellés accessibles et infobulles. Recherche de 200 px maximum et densité réduite à 88 px, `Auto` conservé. TypeScript/lint ciblé et formatage validés ; navigateur : une ligne et hauteur 66 px à 2560 px avec sidebar, repli sans débordement à 1280 px.

## Visuels des plateformes — 2026-10-01

- Navigation entre univers allégée : texte « Univers » retiré, deux flèches conservées au même emplacement, avec destination en infobulle et libellé accessible. Style du texte devenu inutile supprimé.
- Essai de raccord bandeau/galerie : point de retour créé avant modification `2f29c5e`. Bordure et fond de séparation retirés, affiche remontée derrière le bandeau de 24 px (12 px sur mobile), masque transparent progressif limité au bas du bandeau. Assets et proportions conservés, aucun flou ; raccord partagé par toutes les affiches et animations. Contrôlé dans le navigateur : chevauchements 24/12 px, ratio du bandeau conservé, absence de bordure/filtre et de débordement mobile. Retour possible en annulant le commit de cet essai.
- Navigation « Univers » en haut à gauche de la sidebar : liens précédent/suivant entre plateformes contenant des jeux, dans l’ordre alphabétique de la bibliothèque, avec boucle aux extrémités et destination en infobulle. Galerie et sidebar changent ensemble ; choix de galerie et affiche mémorisée restaurés par plateforme. TypeScript/lint ciblé validés, parcours Amstrad → SNES → Amiga vérifié dans le navigateur.
- Réapparition de l’accueil sidebar : animation inverse de la fermeture (arrivée depuis la droite et fondu, 260 ms), à la réouverture et au retour depuis un jeu. Réduction des animations respectée ; débordement horizontal masqué durant l’entrée comme la sortie.
- Vérifié : formatage/diff CSS, fermeture puis réouverture dans le navigateur avec animation `universe-sidebar-show` de 260 ms et sans débordement horizontal.
- Navigation sidebar : icône de panneau à masquer sur l’accueil, flèche de retour et libellé contextualisé sur le jeu. Fermeture de l’accueil par glissement/fondu 260 ms, au clic comme avec Échap, puis réallocation de la galerie ; annulation du délai si navigation/changement de jeu, réduction des animations respectée. TypeScript/lint ciblé et navigateur validés : animation, panneau masqué, ouverture d’un jeu et retour à l’accueil.
- Affiches de sidebar : glissement horizontal de 450 ms, suivant vers la gauche / précédent vers la droite, automatique dans le sens suivant. Image sortante conservée pendant la transition, voisines préchargées, clics supplémentaires ignorés le temps du mouvement ; bandeau fixe et préférence de réduction des animations respectée. TypeScript/lint ciblé validés ; sens des transformations et bandeau immobile contrôlés dans le navigateur.
- Enregistrer la présentation de la sidebar ramène à la collection de la plateforme après sauvegarde et actualisation des données. En cas d’erreur, le formulaire reste ouvert avec le brouillon.
- En-tête de statistiques généralisé à toutes les plateformes : bibliothèque, joués, Megastar et possédés, même disposition/couleurs que SNES. Compteurs et libellés accessibles liés à la plateforme courante. Anciens bandeaux conservés masqués ; les quatre cartes disparaissent avec la sidebar pour tous les univers.
- Vérifié : TypeScript, lint ciblé et formatage ; navigateur Amiga/Amstrad avec quatre compteurs propres à chaque plateforme et ancien bandeau en `display: none`.
- Zones « Ajouter des bandeaux / affiches » : curseur main sur le libellé, le champ fichier et son bouton natif. Vérification CSS et formatage.
- Dernière affiche mémorisée par plateforme dans localStorage, avec repli sur le défaut actif si l’image disparaît. Éditeur : défilement automatique facultatif et durée de 3 à 120 s (8 s initialement), enregistrés sur Platform. Pause/reprise sur la galerie, temporisateur suspendu en onglet caché et nettoyé au démontage ; bandeau fixe. Migration additive `20261001120000_platform_slideshow` appliquée ; export v6 inclut les plateformes et leurs réglages.
- Vérifié : TypeScript, lint, 27 tests, compilation et contrôle DB isolé des réglages/export. Navigateur : sauvegarde de durée, défilement, pause et restauration de la dernière affiche après rechargement. SNES remise à défilement désactivé / 8 secondes après vérification.
- Suppression de bandeaux/affiches depuis chaque carte de l’éditeur, avec confirmation. Retrait immédiat de la ligne et du fichier Luden, source importée intacte ; remplacement du défaut par la première image active du même type, sinon repli. Autres modifications du formulaire conservées. Contrôle propriétaire/plateforme et transaction verrouillée ; avertissement en cas de nettoyage disque impossible.
- Vérifié pour la suppression : TypeScript, lint et 25 tests ; contrôle DB/fichiers sur médias temporaires (mauvaise plateforme refusée, remplacement du défaut, retrait de la dernière image). Confirmation et annulation vérifiées dans le navigateur sans supprimer de média personnel.

- Sidebar d’accueil en deux parties : bandeau fixe entier et affiche en dessous, navigation par flèches/compteur dès deux affiches actives. « Modifier » ouvre `/platforms/<id>/edit` : imports multiples, nom, ordre, images actives et défaut par type. Les inactives restent en base et sur disque.
- `PlatformVisual` et migration additive appliquée : propriétaire, plateforme, type, chemin, dimensions, état et défaut unique actif. Stockage `media/plateformes/<id>/bandeaux|affiches/<uuid>.webp`, lecture locale `/platform-media/<id>`, export JSON v5. Aucune image personnelle dans Git/public. Imports immédiatement persistés inactifs ; activation après enregistrement.
- SNES : bandeau corrigé 2168 × 340 et nouvelle affiche 1024 × 1536 importés et définis par défaut ; premier bandeau 1400 × 467 conservé inactif dans le formulaire. Ancien `sidebar.webp` supprimé à la demande et ancien service conventionné retiré. Originaux fournis laissés à leur emplacement source.
- Vérifié : TypeScript, lint, 24 tests et compilation ; contrôle DB isolé (imports, défauts, validation, conservation des inactives, lecture, export). Navigateur : images chargées sur mobile/desktop, formulaire et sauvegarde confirmée. Rangement des médias de jeux exclut explicitement `plateformes/`, y compris les images inactives.

## Rangement des médias — 2026-09-30

- Imports provisoires dans `media/_imports/`, puis classement automatique à l’enregistrement sous `media/jeux/<plateforme>/<titre>--<id-jeu>/<catégorie>-<id-média>.webp`. Renommage et changement de plateforme/catégorie suivis ; médias des exemplaires inclus, fichiers partagés préservés. Avertissement si rangement différé après sauvegarde.
- Migration réelle terminée : **1 122 fichiers** (SNES 196, Amiga 803, Amstrad 123), chemins en base mis à jour, empreintes SHA-256 identiques. Une ancienne entrée sans fichier ni jeu a été nettoyée. Aucun fichier sans référence trouvé. Simulation finale : aucun déplacement restant.
- Sauvegarde PostgreSQL et journal dans `LUDEN_DATA_DIR/backups/rangement-medias-2026-09-30T16-07-50-974Z/`. Code de migration reprenable ; copie vérifiée avant changement de chemin puis retrait de l’original. URLs et identifiants médias conservés, aucune migration de schéma.
- Vérifié : TypeScript, lint, 18 tests, compilation ; contrôle DB temporaire des imports, rangement, changement de titre/plateforme, partage et suppression ; contrôle HTTP des médias des trois plateformes (200 WebP). Procédure de simulation/application/reprise dans `docs/media.md`.

## Consultation des jeux — 2026-09-30

- Raccourcis galerie : Ctrl + molette sur les jaquettes ajuste les colonnes et mémorise la préférence (haut = agrandir, bas = densifier, limites 4–10 / 6–12). Haut/bas parcourent les rangées visibles, catégories et rangées incomplètes comprises ; précédent/suivant en fiche complète et mobile. Champs, modales et liste protégés ; rappel dans l’infobulle de densité et aide clavier de la fiche.
- Vérifié : TypeScript, lint et 22 tests ; quatre flèches contrôlées dans le navigateur (Super Metroid ↔ NBA Jam verticalement, Super Metroid ↔ Super Star Wars horizontalement). Animation de survol exclue du calcul des rangées. Limites de molette testées par logique ; geste Ctrl + molette physique restant à valider par l’utilisateur.

- Galerie SNES : les quatre cartes de statistiques disparaissent lorsque la sidebar est masquée et reviennent à sa réouverture (accueil ou jeu), en complément des deux colonnes supplémentaires. Titre accessible conservé. Fermeture/réouverture vérifiées dans le navigateur ; TypeScript, lint ciblé et formatage validés.

- Sidebar masquée : bouton « Sidebar » avec icône de panneau dans les réglages de galerie pour réafficher l’accueil de l’univers. Focus clavier restauré et nombre de colonnes réajusté automatiquement à l’ouverture. Vérifié dans le navigateur : fermeture → 9 colonnes, bouton → accueil et 7 colonnes, Échap → bouton avec focus. TypeScript, lint ciblé et formatage passent.

- Carte de statistiques SNES « Megastar » : remplace « coups de cœur », avec le trophée partagé par la sidebar et le filtre et des accents lavande. Fond et bordure standards comme les trois autres cartes, sans halo. Compteur et pourcentage des favoris conservés. Vérification du diff CSS et du formatage.

- Colonnes desktop : +2 quand la sidebar est masquée, retour à la référence lorsqu’elle revient (accueil ou jeu). Préférence stockée stable, sélecteur ajusté 4–10 / 6–12 ; Auto mesure la grille ouverte puis ajoute deux colonnes à la fermeture. Vérification navigateur à 2560 px : 7 → 9 → 7, Auto 7 → 9, sélection 12 sans sidebar → 10 avec. TypeScript, lint et 20 tests passent.

- Sidebar d’accueil affichée par défaut dans chaque univers, remplacée par la fiche au clic. Croix/Échap : jeu → accueil → masqué ; retour dans un univers = accueil réaffiché. Image SNES fournie rangée dans `media/plateformes/snes/sidebar.webp`, sans conversion ni inclusion dans Git ; autres plateformes avec identité de repli. Mobile : accueil court au-dessus de la galerie. Parcours souris/clavier, image et mobile vérifiés. Colonnes déjà persistées par galerie dans localStorage : restauration à 7 vérifiée après visite sans paramètres URL, test de sauvegarde ajouté. TypeScript, lint et 20 tests passent.

- Page SNES : en-tête limité aux quatre cartes bibliothèque/joués/Megastar/possédés ; titre visuellement masqué, textes et tags retirés. Comptage dynamique des jeux distincts possédés actuellement et pourcentages sur le total SNES, sans tenir compte des filtres. Ancien bandeau conservé et masqué avec `hidden` + CSS explicite ; autres plateformes inchangées. Présentation responsive sur quatre puis deux colonnes.

- Barre de galerie : filtres, recherche, tri/regroupement, vue et densité regroupés sur une seule ligne à la largeur desktop cible. Compteur/réinitialisation déplacés en dessous, sur une ligne de 18 px ; barre de 89 px avec sidebar à 2560 px, contrôlée dans le navigateur. Repli conservé si la place manque.

- Sidebar : édition des souvenirs sur place via « Modifier » / « Écrire », champ multiligne, enregistrer/annuler, erreur avec brouillon conservé. Action partielle `memory` (20 000 caractères) sans toucher aux autres données ; navigation suspendue pendant l’édition. Bouton de modification complet conservé en bas. Vérifié : parcours navigateur, création/modification/effacement sur jeu temporaire avec note/statut/période préservés, TypeScript, lint et 19 tests.

- Sidebar : souvenirs avec icône et accès « Modifier » / « Écrire » ; galerie sur fond sombre encadré, quatre vignettes (trois sur panneau étroit), sélection lumineuse et flèches. « Voir tout » ouvre une grille puis l’agrandissement avec navigation et retour à la grille. Parcours vérifié dans le navigateur, TypeScript et lint validés. Spécificité du style du sélecteur de note corrigée pour préserver son étoile et ses espacements.

- Sidebar : sélecteur de note compact avec étoile dorée, valeur seule sans « / 5 », chevron et bordure dorée discrète ; menu sombre, focus clavier visible, tiret pour une note absente. Modification rapide par demi-point conservée.

- Sidebar : note chiffrée masquée à côté des étoiles, note accessible et sélecteur conservés. Tous les genres du jeu sont affichés sur la ligne d’informations, sans limite à deux tags.

- Sidebar : nouvelle version recadrée du logo Super Metroid importée (600 × 266, transparence conservée), affectée au jeu et rangée dans ses médias ; ancien logo conservé dans la galerie. Position du logo à 16 px du haut, ce qui remonte le dessin après retrait des marges transparentes. Boîte abaissée seule de 16 px ; cartouche fixe. Média servi en HTTP 200, vérification du formatage et du diff CSS.

- Sidebar : boîte avec cartouche alignée à gauche sur la marge des étoiles (24 px, 18 px sur petit mobile) : suppression du centrage interne de son image et position calculée depuis la marge commune. Taille/hauteur et position de la cartouche conservées ; boîte seule centrée. Vérification CSS/formatage.

- Sidebar : logo titre et texte de repli désormais droits, sans rotation ni perspective. Taille, centrage et hauteur conservés. Vérification CSS/formatage.

- Sidebar : logo titre légèrement réduit (38 → 34 % du panneau), centré dans l’espace libre entre navigation gauche et fermeture droite, remonté de 6 px. Largeur limitée à cet espace sur petit panneau ; titre texte de repli également centré. Boîte et cartouche inchangées.

- Sidebar : boîte décalée nettement vers la gauche (translation de −7 % de son cadre, soit environ 40 px plus à gauche que précédemment sur grand écran). Cartouche fixe, espace accru entre les deux ; taille, hauteur et centrage de la boîte seule conservés. Vérification CSS/formatage.

- Sidebar : espace boîte/cartouche augmenté en ramenant le décalage horizontal de la boîte de 5 % à 1 % de son cadre (environ 20 px d’écart supplémentaires sur le grand écran). Taille et position verticale conservées. Vérification CSS/formatage.

- Sidebar : boîte agrandie de 12 % en hauteur, bas conservé au même niveau ; déplacement vers la droite de 5 % de son cadre en présence d’une cartouche pour réduire l’écart entre les objets. Boîte seule toujours centrée, cartouche et disposition de la fiche complète inchangées. Vérification CSS/formatage.

- Sidebar : boîte/cartouche abaissées de 40 px supplémentaires (débordement 148 px), espace réservé ajusté pour garder les étoiles dégagées. Les trois cartes actives ont un fond opaque vert/corail/violet plus soutenu, une bordure nette et une coche.
- Vérifié : TypeScript/lint, contrôle des trois états actifs et des coches, 2560 × 1280 sans défilement interne et 26 px entre le groupe de visuels et la notation ; rendu étroit contrôlé.

- Sidebar : capsule remplacée par deux cartes distinctes « Joué » et « À découvrir », de même style que « Dans ma collection ». Trois bascules indépendantes, même hauteur et bordure ; états actifs vert/corail/violet, inactifs gris. Trois cartes sur une ligne en largeur suffisante ; collection au-dessus des deux autres sous 540 px.

- Sidebar : menu de parcours remplacé par une capsule à deux boutons « Joué » (corail) / « À découvrir » (violet), à côté de « Dans ma collection » ou dessous si la largeur manque. Bascules indépendantes, statuts détaillés conservés dans la fiche complète et l’édition. Libellé découverte raccourci ; titre répété au-dessus des étoiles masqué visuellement, conservé pour l’accessibilité.
- Vérifié : TypeScript/lint ; rendu compact à 1280 px et alignement sur une ligne à 2560 × 1280 sans défilement interne, état Joué actif et disparition du menu de parcours dans la sidebar.

- Densité de galerie : commande compacte icône + `Auto` / 4–10 à côté du choix grille/liste, mémorisée par galerie et dans l’URL. Chaque carte occupe une colonne en mode manuel ; réduction sur espace étroit pour une largeur minimale de 150 px. Réglage sans fermer la sidebar, désactivé en liste.
- Menu de densité : fond opaque sombre, texte clair et `color-scheme: dark` explicites sur le sélecteur/options pour éviter la liste native blanche illisible sous Windows.
- Libellé `Auto` : espace de texte élargi, padding droit réduit et compression flex désactivée ; commande de 104 px pour conserver le mot entier à côté de la flèche native.
- Vérifié : TypeScript/lint et 19 tests ; contrôle navigateur de quatre colonnes avec sidebar maintenue, préférence restaurée à la réouverture, état désactivé en liste et commande de 92 px de large.

- Badges sidebar : « Dans ma collection » bascule désormais la possession actuelle sur place, sans ouvrir le formulaire ; « À découvrir / rejouer » conserve sa bascule directe. États accessibles `aria-pressed`, commandes bloquées pendant la sauvegarde. Désactivation vers possessions anciennes ; réactivation d’une ancienne ou création physique par défaut, sans supprimer historique, médias ni collections nommées.
- Vérifié : TypeScript/lint et 18 tests réussis ; contrôle DB sur fiche temporaire des deux bascules, activations concurrentes sans doublon, conservation des identifiants, formats, boutique, médias, collection et expérience. Données de contrôle nettoyées.

- Identité Megastar actualisée : sceau WebP transparent fourni intégré aux jaquettes à la place du cœur, débordant en haut à droite sans rognage ; variante réduite en liste et coins de cartes conservés. Sidebar et filtre partagent trophée, séparateur vertical et palette violet/bleu électrique de la maquette, halo actif et lavande inactif. Les données de favoris restent identiques.
- Vérifié : TypeScript/lint, contrôle navigateur du sceau chargé et débordant, filtre actif (8 jeux), états actifs/inactifs et alignement compact de la sidebar.

- Filtre Megastar de la barre commune harmonisé avec la sidebar : même trophée étoilé (composant partagé), aspect grisé au repos et doré quand le filtre est actif. Fonctionnement du filtre favori conservé dans toutes les galeries.
- Ajustement sidebar : cartouche droite avec ombre de contact elliptique ; boîte/support abaissés de 46 px supplémentaires (débordement 108 px). Découverte/rejeu affiche désormais son texte. Favori remplacé dans la sidebar par un trophée SVG étoilé « Megastar · Jeu culte » à côté de la note : doré actif/gris inactif, conserve les favoris existants et leur bascule. Aucun champ d’appréciation ajouté.
- Vérifié : TypeScript/lint, contrôle ciblé Super Metroid (2560 × 1280 sans scroll interne, support sans rotation, débordement 108 px), trophée actif sur Super Mario World et ligne de notation sans débordement à 1280 px. Serveur Vite relancé sur 3000.
- Sidebar rapprochée de la maquette : fond derrière les flèches/fermeture, retrait du surtitre plateforme/année, logo agrandi/incliné, boîte et cartouche agrandies et débordant sous le fond ; perspective CSS du support. Étoiles sous le titre, métadonnées/parcours sur une ligne, boutons collection et favori toujours visibles avec états gris/vert/rose. Collection ouvre l’édition des possessions ; favori et découverte restent des mutations rapides. Présentation de la fiche complète conservée.
- Contrôle ciblé Super Metroid à 2560 × 1280 : sidebar sans défilement interne, fond et navigation au même niveau, boîte débordant de 62 px. Rendu vérifié à 1280 px, états collection/favori actifs vérifiés sur Super Mario World et retour fiche complète → sidebar. TypeScript, lint et 18 tests réussis.
- Refus d’import signalé : essai HTTP PNG réussi (200), média temporaire nettoyé ; cause initiale non reproduite. Message d’erreur remonté au-dessus des commandes d’import avec focus, au lieu du bas de galerie hors écran.
- Formulaire des visuels : dimensions du fond **2 560 × 1 440 px (16:9)** mises en évidence dans un encadré permanent au-dessus des quatre rôles. Choix automatique du visuel principal expliqué sous le champ boîte : image classée Boîte, sinon image principale de bibliothèque.
- Fiche complète desktop compactée : bandeau de 280–340 px selon la hauteur de fenêtre (auparavant jusqu’à 590 px), visuels limités à 260 px et titre/logo réduits. Composition alignée sur le contenu, expérience et captures rapprochées ; captures de 96–140 px. Contrôle ciblé Super Punch-Out!! à 2560 × 1280 : bandeau 333 px, expérience/souvenirs et captures entièrement visibles, informations détaillées dès 936 px.
- Sidebar compactée pour les grands écrans : scène au ratio paysage 16:7 sur desktop, captures limitées à 80–112 px selon la hauteur disponible, espacements réduits entre sections. Aperçu de cadrage aligné sur ce nouveau ratio ; format mobile conservé. Contrôle ciblé à 2560 × 1280 : Super Mario World tient sans défilement interne, captures et actions comprises.
- Carte sélectionnée renforcée : contour bleu clair de 3 px autour de toute la carte, halo et fond contrasté sous le titre. L’ancien contour sur l’image était rogné par les cartes avec débordement masqué. Toutes plateformes et vue liste ; dimensions conservées. Vérification ciblée CSS/formatage, validation visuelle par Henri.
- Parcours commun à toutes les plateformes : clic → sidebar à droite (environ un tiers), puis fiche complète immersive. La grille se réduit ; sous 800 px, la sidebar occupe la largeur disponible.
- Gauche/droite suivent les jeux filtrés, triés et regroupés au moment de l’ouverture, sans boucler. Échap revient de la fiche complète à la sidebar du jeu courant, puis ferme celle-ci. Les champs de saisie et modales gardent leur clavier.
- La bibliothèque reste montée pendant la consultation : filtres et position conservés. L’ordre de consultation reste stable pendant les modifications rapides ; un changement de filtre ferme le panneau. Ouverture directe `/games/:id` toujours disponible, avec le même composant de fiche.
- Note personnelle, statut, coup de cœur, découverte/rejeu et envie modifiables à la volée. Mutation partielle dédiée : souvenirs, possessions, médias et collections préservés. Captures agrandissables dans les deux vues ; pas d’action de lancement.
- Formulaire : quatre rôles facultatifs (boîte/jaquette, support, logo transparent, fond), import direct dans chaque rôle ou sélection d’un média existant. Vignette de bibliothèque indépendante. Replis : boîte/jaquette existante, titre texte, fond sobre, support absent.
- Choisir/importer un fond ouvre le cadrage sidebar : glisser, zoom, réglages clavier, recentrage. Géométrie partagée entre aperçu et affichage ; cadrage enregistré sans découper l’image. Fond général conseillé : **2 560 × 1 440 px (16:9)**, rappel dans le formulaire.
- Migration additive `20260930120000_game_presentation` appliquée ; Prisma régénéré, serveur Vite relancé sur 3000. Export JSON v4, imports optimisés jusqu’à 2560 px par côté ; médias existants conservés.
- Vérifié : TypeScript, lint, 16 tests, compilation ; contrôle DB temporaire des mises à jour partielles, cadrages et retrait des références ; contrôle navigateur ponctuel SNES (sidebar, fiche, flèches/Échap, formulaire/cadrage et petit écran). Aucun média ni paramètre personnel changé lors du contrôle.
- À affiner avec Henri : rendu des compositions lorsque ses assets boîte/cartouche/logo/fond seront fournis. La structure est opérationnelle avec les images existantes.

## Évolutions précédentes

- Navigation : accès directs Amiga, SNES et Amstrad dans le header pour les univers ayant des jeux. Ils restent visibles quand le menu principal est replié ; « Mes univers » est conservé. Univers actif indiqué dans la barre.

- Vignettes Amiga et Amstrad agrandies : colonnes de 210 px minimum au-dessus de 700 px, contre 175 px auparavant. Ratio des jaquettes conservé ; grille mobile et vue liste inchangées.

- Cartes Amstrad : images au ratio 3:4, sans padding autour du visuel et sans recadrage. Titre sur une ligne avec ellipse, étoiles sans note chiffrée ; métadonnées et statut masqués, marque-page des coups de cœur conservé.

- Coups de cœur : marque-page doré à découpe en V et cœur sombre dans le coin supérieur droit, sur toutes les cartes et indépendamment du filtre Megastar. Contour complet retiré ; variante réduite en vue liste, dimensions des cartes inchangées.

- Univers Amstrad CPC : carte illustrée et bandeau compact avec logo, CPC et diagonales. Dimensions alignées sur SNES/Amiga, matériel adapté aux petits écrans. Disquette retirée. Crocodile V2 au milieu du bandeau, mains débordant de 18 px ; décor non interactif, masqué sous 1200 px.

- Fiche de jeu : retour contextuel vers la plateforme, la collection, À découvrir ou Ma bibliothèque selon la carte d’origine. Filtres transmis dans l’URL et conservés après édition ; ouverture directe sans origine retourne à Ma bibliothèque.

- Cartes Amiga : images alignées en haut du cadre pour supprimer l’espace lié au centrage des ratios différents, sans recadrage. Titres en 13 px sur une seule ligne, tronqués par « … » et nom complet au survol.

- Grille Amiga : padding retiré autour des jaquettes, conservé uniquement autour du titre et des étoiles. Proportions des images conservées, vue liste inchangée.

- Médias : catégorie « Publicités » (`ADVERTISEMENT`) ajoutée à l’import, au classement et à la galerie. Migration additive appliquée en base et client Prisma régénéré ; serveur Vite redémarré sur le port 3000. Données existantes conservées.

- Barre commune : bouton cœur « Megastar » pour activer/désactiver les coups de cœur, combinable avec la vue courante. Réutilise le filtre favori et sa mémorisation navigateur ; infobulle « Mes coups de cœur ».

- Toutes les galeries : compteur de jeux et réinitialisation intégrés dans la barre de filtres, ligne inférieure supprimée. Retour à la ligne dans la barre si nécessaire, compteur annoncé aux lecteurs d’écran.

- Cartes de jeux Amiga allégées : jaquette, titre et étoiles conservés ; plateforme/année, statut, icônes de possession, extrait de souvenir et note chiffrée masqués. Format vertical et favori conservés, détails toujours dans la fiche.

- Bandeau Amiga : composition élargie pour espacer joystick et ordinateur, sans agrandir les objets ni augmenter la hauteur.

- Préremplissage plateforme : corrigé aussi pour « Ajouter mon premier jeu » dans une galerie vide, sur toutes les plateformes. Le header transmettait déjà la plateforme ; les deux accès initialisent désormais recherche IGDB et fiche via le même paramètre URL.

- Bandeau Amiga : ordinateur et Quickjoy agrandis, cadrage partiel masqué par le bandeau, hauteur inchangée. Zoom réduit sous 1100 px ; matériel toujours masqué sur mobile. Carte de plateforme inchangée.

- Navigation et plateformes compactées : fil d’Ariane/seconde ligne supprimés, Mes univers en menu dans le header. Bandeaux plateforme d’environ 120 px sur desktop, sans textes décoratifs, alignés avec les filtres sur la largeur des jeux. Logos, compteurs et matériel conservés. TypeScript/lint validés ; rendu à valider par Henri.

- Navigation horizontale : recherche et Ajouter/Enregistrer persistants, menu dépliable sous 1650 px, informations locales en pied de page. Styles isolés dans `src/styles/header.css`. Version avant passage à la navigation horizontale : `21d7f4e`.

- Titre de Mes plateformes : Chakra Petch 600, rétro légèrement carrée, servie localement via Fontsource. Application limitée à ce titre ; couleur et taille conservées.

- Mes plateformes : en-tête simplifié en un seul titre « Les machines de votre histoire », sans surtitre ni sous-titre.

- Mes plateformes : celles avec au moins un jeu enregistré passent en premier, puis tri alphabétique français dans chaque groupe (avec/sans jeux), également sous les filtres de famille. Ordre calculé, sans stockage ni glisser-déposer pour le moment.

- Barre de galerie commune partout (bibliothèque, collections, découverte, toutes les plateformes) : Joués / À découvrir / Possédés / Tous mes jeux, recherche, regroupement, tri et vue. Plateformes ouvertes sur Joués, Découverte sur À découvrir ; préférences navigateur prioritaires. Les collections restent limitées à leurs jeux.

- Identité Amiga : carte large et bandeau intérieur avec logo, Amiga 500, arc-en-ciel et Quickjoy (bandeau). Assets fournis copiés dans `public/platforms/amiga/`, fond graphite chaud, adaptation mobile. Galerie inchangée ; rendu à valider par Henri.

- Import d’image par URL : erreur affichée directement sous la ligne de saisie, associée au champ pour l’accessibilité et effacée à sa modification ou à une nouvelle tentative.

- Ajout depuis une bibliothèque plateforme : le bouton du header transmet la plateforme au formulaire via l’URL ; recherche IGDB et champ plateforme préremplis, toujours modifiables. Une plateforme inconnue est ignorée ; ajout général et édition inchangés.

- Sauvegarde de jeu : attendre le rafraîchissement complet des données (`invalidate({ sync: true })`) avant la navigation, pour éviter de revenir sur une bibliothèque encore obsolète. Signalement Magical Quest : deux ajouts étaient enregistrés ; doublon supprimé par l’utilisateur, aucune donnée modifiée pour le correctif. Cause exacte non reproduite.

- Bibliothèques : « Sans regroupement » par défaut. Filtres, tri, vue et regroupement mémorisés en localStorage par bibliothèque, hors texte de recherche. URL explicite prioritaire ; aucune écriture en base.

- Après création d’un jeu : ouverture de sa bibliothèque plateforme, tri récent ; vue Joués ou Tous si le nouveau jeu est non joué. Après édition : retour à la fiche conservé.

- Création/édition : le header remplace « Ajouter un jeu » par « Enregistrer » et reste visible au défilement. Soumission du même formulaire, désactivée pendant import/sauvegarde, erreurs focalisées. Retour au bouton Ajouter en quittant le formulaire.

## Catégories de rangement

- Une catégorie facultative par jeu, distincte des genres IGDB. Onze catégories initiales.
- Galerie par sections successives en option ; sans regroupement par défaut, choix mémorisé dans le navigateur.
- Renommage, ajout et ordre dans Paramètres. Jeux existants conservés dans « À classer ».
- Migration additive appliquée ; client Prisma régénéré et serveur Vite relancé sur le port 3000.
- TypeScript, lint et trois tests ciblés réussis. Aucun test visuel effectué.
- Voir `docs/categories.md` pour le modèle, l’export et les fichiers concernés.

- Création de jeu : statut « Joué » présélectionné, modifiable. L’édition conserve le statut existant.

- Navigation plateforme : fil d’Ariane « Mon espace / Mes plateformes / nom de la plateforme », parents cliquables. Retour redondant supprimé ; fil visible aussi sur écran étroit.

## Carte plateforme SNES

- Bandeau intérieur harmonisé : mêmes logo, console et fond Aurora que la carte ; titre accessible conservé via le logo.
- Logo et console fournis par Henri copiés sans modification dans `public/platforms/snes/`.
- Carte SNES large (deux colonnes), fond Aurora en CSS, nom et compteur en HTML.
- Assets de présentation du site versionnés ; distincts des médias personnels de la collection.

## Première page plateforme : SNES

- Boutons de vue, recherche et tri regroupés dans une même barre ; retour à la ligne si l’espace manque.
- Desktop : galeries plateforme pleine largeur ; bannière et filtres centrés, largeur limitée.
- Cartes SNES : titre et étoiles sur une même bande de 32 px, titres longs tronqués avec nom complet au survol ; icônes de possession masquées. Vue compacte inchangée.
- Cartes allégées : plateforme, année, statut et icônes de possession masqués.
- Habillage PAL dans `src/styles/platforms.css`, illustration locale `public/snes-console.svg`.
- Boîtes horizontales à plat, proportions conservées ; titre et étoiles au premier plan.
- SNES affiche les jeux joués par défaut (en cours, terminés et abandonnés inclus).
- Vues visibles : Joués, À découvrir, Possédés actuellement, Tous mes jeux. Filtres dans l’URL.
- Aucune modification des données ni des autres habillages plateforme. Amiga à travailler ensuite.
- TypeScript et un test ciblé des filtres validés ; rendu à valider par Henri.

## Correction sidebar responsive

- Collision de variables corrigée : largeur via `--sidebar-width`, couleur via `--sidebar-background`.
- Sidebar et décalage du contenu partagent la même largeur : 236 px, 206 px puis 76 px sous 980 px.
- Vérification ciblée CSS et formatage ; validation visuelle par Henri.

## Palette bleu nuit / Aurora

- Palette centralis�e dans `src/styles/palette.css`, appliqu�e par `theme.css`.
- Surfaces bleu nuit, interactions bleues, hero violet/mauve, boutons corail, �toiles jaunes.
- Logo, favicon et illustration recolor�s. Structure et dimensions inchang�es.
- Variante pr�c�dente Console 90 : `761bdca`. Validation visuelle laiss�e � Henri.
- V�rification limit�e au formatage et au diff ; aucun test visuel ou op�rationnel.

- Compteurs d'accueil : libellés 14 px, chiffres 30 px, contraste renforcé et survol sombre corrigé.

- Accueil : introduction « Votre vie, côté jeux » supprimée ; le bandeau illustré porte désormais le h1.

- Logo revu : cartouche pixel avec monogramme L et lettrage vectoriel dessiné, fichiers
  `public/luden-logo.svg` et `public/favicon.svg`. Version symbole seul pour navigation compacte.

## Refonte visuelle rétro — 2026-09-26

- Socle aubergine/corail/jaune/turquoise, illustration vectorielle originale pixel art sur l'accueil.
- `src/styles/theme.css` centralise la nouvelle direction ; formulaires toujours structurés.
- `src/lib/presentation.ts` : ratios par plateforme. SNES/N64/GBA horizontaux, cartes plus larges,
  formats carrés et verticaux ; aucun crop des fichiers. Habillages plateforme à affiner ensemble.
- Fiche compacte : grande jaquette, étoiles, avis court, détails dépliables.
- Notes sur 5, demi-étoiles. Migration appliquée : anciennes notes /10 divisées par deux et
  arrondies à la demi-étoile la plus proche. Rien effacé.
- TypeScript, lint et build réussis. Aucun test visuel ni parcours opérationnel exécuté,
  conformément à la demande de l'utilisateur. Tests unitaires non relancés pour cette refonte.
- À faire : validation visuelle par Henri, puis ajustements des univers plateforme un par un.

## Notifications — 2026-09-26

- Confirmation de suppression explicitée : nom du jeu et « Oui, supprimer ce jeu ».
- Notification accessible après ajout, modification et suppression réussis ; persiste entre les routes,
  disparaît après 6 secondes ou fermeture manuelle. Composant `src/components/notifications.tsx`.
- Rangement plateforme/jeu/catégorie discuté ensuite : encore à implémenter, sans migration des anciens fichiers.

## Médias multiples — 2026-09-26

- Migration appliquée : anciennes jaquettes conservées comme COVER principale.
- Images par fichier ordinateur, URL directe et sélection IGDB ; catégories, légendes, ordre et principale.
- Galerie de fiche avec agrandissement ; vidéos/articles/tests/guides sous forme de liens uniquement.
- Recherche : vignettes agrandies, dates, filtre plateforme facultatif, choix obligatoire avant validation.
- Possessions à identifiants stables, rattachement Media réutilisable pour les futurs exemplaires.
- Export JSON v2. Documentation ciblée : `docs/media.md`.
- Vérifié : TypeScript, lint, 7 tests, build et parcours DB création/édition/nettoyage avec fixtures isolées.
- Appels IGDB réels et téléchargement d'une image publique vérifiés avec les identifiants configurés.
- Validation visuelle laissée à l'utilisateur. Aucune suite visuelle ajoutée.
- Dernier ajustement : bouton fichier renommé « Depuis mon ordinateur ».

## Historique V1 — 2026-09-26

- TanStack Start / React, backend intégré, Prisma 6, PostgreSQL 17.
- Conteneur `luden-db-1`, port local 5434, volume `luden_postgres_data`.
- `.env` local créé, mot de passe aléatoire ; aucun secret versionné.
- Accueil illustré, bibliothèque galerie/liste, filtres/recherche/tri, plateformes et PC personnels.
- Ajout/édition/suppression de fiches indépendantes par plateforme, notes/souvenirs/envies.
- Possessions actuelles/anciennes, physiques/digitales, boutiques.
- Collections réelle/rêvée personnalisées, création/édition/suppression sans supprimer leurs jeux.
- Images locales validées et converties en WebP, remplacement, route média ; export JSON.
- Recherche IGDB et copie locale de jaquette implémentées, facultatives.
- Bibliothèque vide : les données des contrôles ont été retirées.

## Vérifications effectuées

- `npm run check` : TypeScript, ESLint, 3 tests ciblés OK.
- `npm run build` puis serveur compilé : OK.
- Parcours serveur ponctuel : séparation des métadonnées, transaction, collection réelle avec possession
  ancienne, suppression de collection sans perte de jeux, image locale et export HTTP : OK.
- Une création depuis le navigateur : OK. Contrôle visuel ponctuel de l'accueil effectué.
- Audit npm : aucune vulnérabilité après correction de Sharp et override deepmerge-ts.
- Aucun test visuel automatisé et aucune suite E2E ajoutée.

## À configurer par l'utilisateur

1. `LUDEN_DATA_DIR` dans `.env` : chemin Windows/OneDrive absolu, puis redémarrage.
2. Facultatif : `IGDB_CLIENT_ID` et `IGDB_CLIENT_SECRET`, puis redémarrage.
   Configurés depuis ; appels réels vérifiés pendant l’évolution médias.

## Prochaine étape

Retours visuels/utilisation de l'utilisateur. Parcours conseillé : créer un PC si nécessaire,
ajouter deux versions d'un jeu, choisir des images, saisir un souvenir, tester les deux collections.
Ne pas relancer une grande batterie de tests pour des ajustements graphiques mineurs.

## Limites connues / futures

- Profil local uniquement, aucun partage/auth ; l'application refuse les hôtes non locaux.
- Catalogue fourni et plateformes personnelles créables dans Mes plateformes ; éditeur commun
  pour identité, catégories, visuels et présentation des jeux.
- Dates de sortie à l'année, période personnelle libre ; éditions détaillées reportées.
- Les métadonnées IGDB peuvent décrire plusieurs versions : vérification/correction manuelle disponible.
- Export sans fichiers binaires, pas de réimport ; pas de purge automatique des médias détachés.
- Sous Windows, arrêter `npm start` avant une recompilation (DLL Prisma verrouillée sinon).
- Quelques avertissements des dépendances sur les directives `use client` au build Nitro ; build fonctionnel.
