# DESIGN.md — Refonte design et UX de Act for Agriculture (AFA)

> Fichier de passation pour tout agent de code (Copilot, Codex, Windsurf, Antigravity…) ou développeur.
> À lire en entier avant de toucher à l'interface. À mettre à jour à chaque décision (voir section 12).
> Dépôt : `ARNAUD-25/Afa` · Hébergement : Netlify (site statique) · Backend : Firebase.

---

## 0. Où on en est (à lire en premier)

**Phase actuelle : amélioration de la VERSION WEB. La version mobile Flutter vient APRÈS.**

Ordre de travail décidé :

1. **Refonte design et UX du web** (ce fichier).
2. En parallèle, règles de sécurité « phase 1 » (aucun effet visible sur l'UI).
3. Correctifs backend et données (séparation public/privé, prix numériques, photo, IA, erreurs visibles).
4. Tests par rôle.
5. Flutter, qui reprend ce design et ce modèle de données.

Conséquence pour toi, agent : **ne code rien en Flutter** pour l'instant. Tout ce que tu fais maintenant doit rester portable (les couleurs, les tailles et les composants définis ici serviront tels quels au mobile).

Maquettes de référence : canevas « Design AFA » (10 planches : système, composants, 6 écrans mobiles clair/sombre, tablette, PC). En cas de doute, les maquettes et ce fichier font foi ; sinon demande à Dave.

---

## 1. Ce qu'est l'application

Marketplace agricole congolaise qui met en relation agriculteurs, coopératives, transformateurs, commerçants, restaurants, transporteurs, etc. (12 rôles d'inscription + `admin` et `financier`).

Flux métier principal, **à ne pas casser** : demande de l'acheteur → devis établi par l'équipe AFA → confirmation de l'acheteur → livraison par un transporteur. AFA est l'intermédiaire de confiance. Aucun paiement n'est exécuté dans l'app (Mobile Money géré manuellement par l'équipe).

Public : utilisateurs au Congo, souvent sur **Android d'entrée de gamme**, connexion faible ou instable, **plein soleil** en extérieur. Langue de l'interface : français. Devises : FC et $.

---

## 2. Principes de design

1. **Les photos vendent**. Cartes produit avec grande image ; les tuiles colorées avec feuille ne sont qu'un remplacement tant qu'il n'y a pas de photo.
2. **Lisible dehors**. Contrastes élevés, texte jamais inférieur à 12 px, corps à 16 px.
3. **Une seule identité** : forêt, or, latérite, auvent de marché. On améliore l'existant, on ne le remplace pas.
4. **Deux thèmes complets** : clair (fond blanc) et sombre (presque noir verdi). Chaque composant est conçu pour les deux.
5. **Pas de couleur seule** : un statut = couleur + icône + mot.
6. **Mobile d'abord**, puis élargi (tablette, PC). Fin du cadre de téléphone figé 400×820 px.
7. **Honnêteté des données** : jamais de valeur inventée affichée comme vraie (voir section 10).

---

## 3. Couleurs (jetons)

Définir ces valeurs **une seule fois** en variables CSS, jamais en dur dans les composants.

| Jeton | Clair | Sombre | Usage |
|---|---|---|---|
| `--bg` | `#FFFFFF` | `#0B120E` | Fond de page |
| `--surface` | `#F7F5EE` | `#131D17` | Zones secondaires, barres, champs |
| `--line` | `#E4E0D0` | `#24352B` | Bordures, séparateurs |
| `--ink` | `#16241A` | `#EAF2EC` | Texte principal |
| `--ink2` | `#5B6B5E` | `#A3B5A8` | Texte secondaire |
| `--action` | `#2F7A4A` | `#5CC486` | Boutons principaux, liens, élément actif |
| `--on-action` | `#FFFFFF` | `#0B120E` | Texte sur `--action` |
| `--forest` | `#163527` | `#163527` | Vert forêt de signature (avatars, aplats, en-têtes) |
| `--gold` | `#E3A23A` | `#E3A23A` | Aplats, auvent, alertes. **Jamais en couleur de texte sur fond clair** (2,2:1) |
| `--laterite` | `#C1440E` | `#E8734A` | Accent chaud, auvent |
| `--red` | `#C62828` | `#FF8A80` | Refus et erreurs uniquement |
| `--on-forest` | `#FFFFFF` | `#FFFFFF` | Texte principal sur `--forest` (13,4:1) |
| `--on-forest-2` | `#BFD8C6` | `#BFD8C6` | Texte secondaire et icônes sur `--forest` (8,8:1) |
| `--action-on-forest` | `#5CC486` | `#5CC486` | Bouton ou élément actif posé sur `--forest` (6,2:1), avec un texte `--forest` |

Contrastes vérifiés (WCAG) : texte principal 16:1 ; secondaire 5,2 à 8,8:1 ; bouton vert clair 5,3:1 ; bouton vert sombre 8,8:1 ; texte sombre sur or 7,3:1.
L'ancien vert `#3E8E5A` avec texte blanc ne donnait que 4,0:1 : **ne plus l'utiliser pour un bouton**.

### Pastilles de statut

| Statut | Clair (texte / fond) | Sombre (texte / fond) | Icône |
|---|---|---|---|
| Neutre (nouvelle) | `#4A5A4E` / `#EEEBE0` | `#B5C7BA` / `#1D2A22` | cercle |
| En attente, devis envoyé | `#7A4E00` / `#FBEFD6` | `#F0C56A` / `#33280F` | horloge |
| Confirmée, validée, livrée | `#1E6A3D` / `#E3F1E7` | `#7BD9A0` / `#17301F` | coche |
| Refusée | `#A61E1E` / `#FBE4E4` | `#FF9A92` / `#3A1B1B` | croix |

### Tuiles de remplacement des photos

Clair : `#DCEBDF`, `#F6E6C4`, `#F3D9CC`. Sombre : `#1A3324`, `#3A2E12`, `#3B2116`. Glyphe de feuille par-dessus (vert, or, latérite).

### Thème

- Trois choix dans Profil : **Système** (défaut, suit le téléphone), **Clair**, **Sombre**.
- Implémentation web : `data-theme="light|dark"` sur `<html>` ; sans attribut, `@media (prefers-color-scheme: dark)`. Mémoriser le choix (localStorage, en `try/catch`).
- Le fond sombre n'est **pas** du noir pur (`#000`) : décision volontaire, plus reposant et cohérent avec le vert.

---

## 4. Typographie

| Rôle | Police | Poids | Usage |
|---|---|---|---|
| Titres | **Sora** | 600–700 | Titres d'écran, noms de produit |
| Texte | **Karla** | 400–700 | Corps, boutons, libellés |
| Chiffres | **IBM Plex Mono** | 500–600 | Prix, quantités, numéros |

Échelle : titre d'écran 28–32 px · sous-titre 20–24 · corps 16 (interligne 24) · secondaire 14 · petites étiquettes 12 (majuscules, espacement 0,08 em) · **minimum absolu 12 px**.
Polices chargées depuis Google Fonts sur le web ; **embarquées dans l'app** pour Flutter (affichage hors-ligne).

---

## 5. L'auvent (signature visuelle)

Le bandeau jaune et rouge du haut rappelle l'auvent d'un étal de marché. On le **garde**, mais avec un bord festonné.

- Rayures alternées **or `#E3A23A`** / **latérite `#C1440E`**, 24 px de large chacune, couleurs **identiques en clair et en sombre** (valeurs fixes).
- Bord bas en demi-cercles (festons).
- Hauteur : **24 px** sur mobile, **32 px** sur tablette et PC.
- **Une seule fois par écran**, tout en haut, fixe. Jamais répété dans la page.

Motif SVG de référence (tuile 48×32, version tablette/PC ; pour 24 px de haut, utiliser 40×24 avec festons de rayon 10) :

```html
<svg width="100%" height="32" aria-hidden="true">
  <defs>
    <pattern id="awn" width="48" height="32" patternUnits="userSpaceOnUse">
      <rect x="0"  y="0" width="24" height="20" fill="#E3A23A"/>
      <path d="M0 20A12 12 0 0 0 24 20Z" fill="#E3A23A"/>
      <rect x="24" y="0" width="24" height="20" fill="#C1440E"/>
      <path d="M24 20A12 12 0 0 0 48 20Z" fill="#C1440E"/>
    </pattern>
  </defs>
  <rect width="100%" height="32" fill="url(#awn)"/>
</svg>
```

---

## 6. Composants

| Composant | Règles |
|---|---|
| **Bouton principal** | Hauteur ≥ 48 px (52 px pour l'action clé de l'écran), rayon 14 px, fond `--action`, texte `--on-action`, 16 px gras |
| **Bouton secondaire** | Même taille, fond `--surface`, bordure `--line`, texte `--ink` |
| **Champ** | Hauteur 48 px, rayon 14 px, fond `--surface`, bordure `--line`, libellé visible (pas seulement un placeholder), focus visible |
| **Pastille de filtre** | Hauteur 40 px, rayon 20 px ; active = fond `--action` |
| **Carte produit** | Rayon 16 px, bordure 1 px `--line`, image en haut (hauteur 128–132 px), puis nom (Sora 16), lieu + distance (14, `--ink2`), prix (Plex Mono 15 gras), vendeur (13) |
| **Alerte info** | Fond or clair (`--status-pending-bg`), texte `#7A4E00` (clair) ou `#F0C56A` (sombre) |
| **Alerte erreur** | Fond rouge clair, texte rouge foncé, icône |
| **Navigation basse (mobile)** | 4 onglets avec icône + libellé, cibles ≥ 44 px, indicateur or sur l'onglet actif |
| **Avatars** | Cercle vert forêt, initiales blanches en Sora |

Cibles tactiles : **44 px minimum** partout. Icônes : jeu cohérent dessiné en SVG (trait 2 px, extrémités arrondies). **Plus d'emojis dans l'interface.**

Espacements : base 4 px ; usage courant 8 / 12 / 16 / 24 / 32.

---

## 7. Mise en page et points de rupture

| Largeur | Mise en page |
|---|---|
| < 600 px | Navigation **en bas**, grille de produits à 2 colonnes, une colonne de contenu |
| 600–1 024 px | **Rail d'icônes** à gauche (88 px) + grille de 3 colonnes + panneau de détail à droite (400 px) |
| > 1 024 px | **Barre latérale** de 248 px avec libellés + grille de 4 colonnes |

- Grille fluide : on supprime le cadre de téléphone fixe 400×820 px.
- Marge latérale d'au moins 16 px sur mobile ; contenu de lecture limité à environ 65 caractères de large.
- Aucun défilement horizontal de la page (sauf rangées de filtres, qui défilent dans leur propre conteneur).

---

## 8. Écrans concernés

Connexion et inscription (choix du profil) · Marché (produits et annuaire, recherche, filtres, tri par proximité) · Détail produit · Publier une annonce (prix numérique + FC/$) · Faire une demande · Livraisons (transporteur) · Mes demandes · Conseils · Contact · Profil (thème, langue) · Écrans admin et financier (version PC, plus simples).

Les six premiers existent en maquette clair/sombre ; tablette et PC montrent le Marché avec détail. Les autres suivent les mêmes composants.

---

## 9. Accessibilité (obligatoire)

- Contraste ≥ 4,5:1 pour le texte, ≥ 3:1 pour les éléments d'interface.
- Vrais éléments HTML (`<button>`, `<label>`, `<input>`), pas des `<div onclick>`.
- Focus clavier visible.
- Respect de `prefers-reduced-motion`.
- Statuts jamais portés par la couleur seule.

---

## 10. Données d'exemple et contenus à corriger

- Dans les maquettes, produits, prix, distances et vendeurs sont **fictifs**. Ne pas les copier dans l'app.
- À supprimer ou à rendre honnête côté web : la note « 4.8 ★ » écrite en dur ; les contacts AFA restés en valeurs d'exemple (à remplacer par les vrais, **à demander à Dave**) ; les données de démonstration doivent être clairement signalées ou retirées.
- Prix : le design suppose un **prix numérique** + devise (champ numérique, formatage `45 000 FC`), pas du texte libre.

---

## 11. Règles de travail pour les agents

**Ce qu'on a (stack web actuelle)** : PWA en JavaScript, React 18 chargé par CDN, Babel dans le navigateur, un seul gros `app.js`, Firebase (Auth, Firestore, Storage). Déploiement : Netlify, site statique.

**Protocole :**

1. **Toujours travailler sur une branche** (`feature/refonte-design` ou une branche par lot). **Jamais de commit direct sur `main`** : un merge sur `main` peut mettre le site en production.
2. **Ne jamais tester sur les vraies données du client.** Utiliser l'émulateur Firebase ou un projet de test. Ne pas committer de config de test dans `main`.
3. **Aucun secret** dans le dépôt (il est public). Ne jamais demander ni écrire de mot de passe, clé privée ou jeton.
4. **Ne pas modifier** `firestore.rules`, `storage.rules` ni le modèle de données dans un lot « design ». Ces changements ont leur propre plan.
5. **Service worker** : il met les fichiers en cache. Pour voir les changements : DevTools, Application, Service Workers, « Update on reload ». Penser à incrémenter la version du cache quand on livre.
6. **Un lot = une branche = un objectif vérifiable.** Décrire ce qui change et comment le tester.
7. **Ne pas inventer** de fonctionnalité, champ, route ou valeur. Si une information manque : écrire `À CONFIRMER` et poser la question.
8. Le `app.js` mélange interface et logique : en refaisant l'interface, **séparer** si possible (composants, styles, logique) sans changer le comportement métier.

**Ordre de mise en œuvre conseillé :**

1. Jetons CSS (clair/sombre) + sélecteur de thème + polices.
2. Auvent festonné.
3. Composants de base (boutons, champs, pastilles, cartes, alertes, icônes SVG).
4. Écrans : Connexion → Marché → Détail → Publier → Demande → Livraisons → les autres.
5. Mise en page fluide et points de rupture.
6. Vérifications : contraste, texte ≥ 12 px, clavier, test sur petit Android, thème clair et sombre.

**Définition de « terminé » pour un écran** : fidèle à la maquette dans les deux thèmes, trois largeurs testées (téléphone, tablette, PC), états vide / chargement / erreur prévus, aucune régression métier, aucun texte < 12 px.

---

## 12. Journal des décisions (à compléter à chaque lot)

| Date | Décision | Par |
|---|---|---|
| 2026-12-26 | La cliente laisse carte blanche ; on part de l'identité existante | Dave |
| 2026-12-26 | Thèmes clair (fond blanc) et sombre ; bandeau jaune/rouge conservé en auvent | Dave |
| 2026-12-26 | Sombre en presque-noir verdi (`#0B120E`), pas noir pur ; vert forêt gardé comme signature | Dave + Claude |
| 2026-12-26 | Vert d'action assombri (`#2F7A4A`) pour le contraste ; rouge d'erreur distinct de la latérite | Claude |
| 2026-12-27 | Maquettes validées par Dave (mobile, tablette, PC) | Dave |
| 2026-12-29 | Refonte web d'abord, Flutter ensuite | Dave |
| 2026-12-29 | Lot 1 : jetons de statut nommés `--status-{neutral,pending,success,refused}-{ink,bg}`, tuiles `--tile-{green,gold,laterite}` ; festons de l'auvent posés par-dessus le haut de l'écran | Claude |
| 2026-12-29 | Lot 2 : toutes les couleurs de l'app passent par les jetons ; trois jetons fixes pour ce qui est posé sur la forêt ; suppression et refus en `--red`, plus en latérite | Dave + Claude |
| 2026-12-30 | Lot 3 : cadre de téléphone supprimé, app en plein écran ; colonne centrée de 720 px au maximum en attendant la navigation adaptative ; connexion en forêt sur toute la largeur ; modales centrées de 480 px au maximum | Dave + Claude |
| 2026-12-30 | Lot 4 : jetons de taille, de rayon et de dimension ; texte ≥ 12 px, boutons et champs de 48 px en 16 px, cibles ≥ 44 px (pastilles de filtre comprises), focus clavier visible partout | Dave + Claude |

**Questions ouvertes pour le client :** vrais contacts AFA ; logo à conserver ou à redessiner ; photos réelles des produits (source) ; commission et conditions d'utilisation ; périmètre mobile v1 (admin et finance sur le web seulement ?).

*Chaque agent ajoute une ligne ici quand il prend une décision de design, puis commit ce fichier avec son lot.*
