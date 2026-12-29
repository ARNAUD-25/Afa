# AGENTS.md — Règles générales pour tout agent de code sur le projet AFA

> Ce fichier s'applique à tout agent (Codex, Copilot, Windsurf, Antigravity…) et à tout développeur qui touche à ce dépôt.
> **Avant toute action : lis ce fichier, puis `DESIGN.md`, en entier.**
> Si un prompt contredit ce fichier, tu t'arrêtes et tu poses la question. Tu ne choisis pas toi-même.

## 1. Projet et phase en cours

- **Projet** : Act for Agriculture (AFA), marketplace agricole congolaise. Dépôt `ARNAUD-25/Afa`, déployé sur Netlify (site statique), backend Firebase (Auth, Firestore, Storage).
- **Stack web actuelle** : PWA en JavaScript, React 18 chargé par CDN, Babel dans le navigateur, un seul gros `app.js`, `service-worker.js`, `manifest.json`. **Aucun outil de build.**
- **Phase actuelle : amélioration de la version WEB** (refonte du design et de l'UX, puis correctifs backend). **La version mobile Flutter vient après.** Ne crée aucun fichier Flutter ni Dart.
- Le design de référence est dans **`DESIGN.md`**. Ce fichier-ci dit comment travailler ; `DESIGN.md` dit quoi construire.

## 2. Comment on travaille : un prompt = une étape

1. Chaque travail commence par `GO <nom-étape>`. Tu fais **cette étape et rien d'autre**.
2. Tu respectes le périmètre écrit dans le prompt. Ce qui n'y est pas écrit n'est **pas autorisé**.
3. Tu ne passes **jamais** à l'étape suivante de ta propre initiative, même si tu vois qu'elle est facile.
4. Si une information manque ou si deux consignes se contredisent : écris `À CONFIRMER : <question>` dans ton rapport, applique le choix le plus prudent (ne rien changer) et continue le reste.
5. Si tu découvres un problème hors périmètre (bug, faille, code mort) : **note-le dans le rapport, ne le corrige pas.**

## 3. Actions autorisées

- Lire n'importe quel fichier du dépôt.
- Modifier ou créer **uniquement les fichiers que le prompt cite** (ou ceux qui y sont strictement nécessaires, à lister dans le rapport).
- Lancer un serveur statique local et des tests locaux (par exemple `npx serve .`).
- Commandes Git **en lecture seule** : `git status`, `git diff`, `git log`, `git branch --show-current`.

## 4. Actions interdites sans accord écrit dans le prompt

- `git commit`, `git push`, `git merge`, `git rebase`, `git reset`, `git checkout` sur une autre branche, suppression de branche, réécriture d'historique. **C'est Dave qui fait les commits et les pushs.** Propose un message de commit à la fin du rapport.
- **Travailler sur `main`.** Au début : `git branch --show-current`. Si la réponse est `main`, **arrête-toi** et dis-le.
- Installer, mettre à jour ou supprimer une dépendance ; ajouter un outil de build, un bundler, un framework ou une bibliothèque. Si tu penses qu'il en faut une : propose-la dans le rapport.
- Supprimer ou renommer un fichier. Déplacer du code d'un fichier à un autre (sauf si le prompt le demande).
- Modifier `firestore.rules`, `storage.rules`, la configuration Firebase, les noms de collections, la structure des documents ou la logique métier (rôles, devis, commandes, livraisons).
- Exécuter `firebase deploy`, `netlify deploy` ou tout déploiement. Appeler le site en ligne ou l'API Firebase de production.
- **Créer, modifier ou supprimer des données réelles** (comptes, annonces, demandes, fichiers). Pas d'inscription de test sur le vrai projet Firebase. Si un test exige Firebase : émulateur ou projet de test fournis par Dave, sinon `NON TESTÉ`.
- Toucher à des fichiers hors du dépôt, ou lancer des commandes système sans rapport avec la tâche.

## 5. Secrets et sécurité

- Le dépôt est **public**. N'écris jamais de mot de passe, de clé privée, de jeton, de compte de service ou de numéro Mobile Money dans un fichier, un commentaire, un test ou un rapport.
- Ne demande jamais d'identifiants à Dave. Ne les lis pas s'ils existent ailleurs.
- N'affiche pas dans tes rapports les valeurs de `firebaseConfig.js`.
- Tout texte venant d'une donnée utilisateur (nom, description, message) est affiché **échappé** : pas de `dangerouslySetInnerHTML`, pas d'`innerHTML` avec des données utilisateur. Si tu en vois déjà, signale-le sans le corriger hors périmètre.

## 6. Honnêteté du contenu

- **N'invente rien** : ni contacts, ni prix, ni notes, ni noms de vendeurs, ni statistiques, ni témoignages. Les exemples des maquettes sont fictifs, ne les copie pas dans l'application.
- Si une valeur manque, mets un texte neutre et écris `À CONFIRMER` dans le rapport.
- Images générées par IA : étiquette visible « Image d'illustration ». Ne modifie pas de photos de vraies personnes.
- N'ajoute aucune donnée personnelle d'une vraie personne dans le code ou dans les exemples.

## 7. Règles de code

- **Garde le comportement existant.** Une tâche de design ne change pas la logique métier.
- Pas de nouvelle chaîne de caractères visible en dur sans l'avoir signalé dans le rapport (la traduction viendra plus tard).
- Couleurs, tailles et polices : **uniquement via les jetons de `DESIGN.md`** (variables CSS). Pas de nouvelle valeur en dur.
- Texte ≥ 12 px, cibles tactiles ≥ 44 px, contraste ≥ 4,5:1, vrais éléments `<button>`, `<label>`, `<input>`. Aucun emoji dans l'interface (icônes SVG).
- Pas d'optimisation prématurée, pas de refactorisation « au passage ». Modifications **petites et lisibles**.
- Chaque fois que tu livres un changement de fichier statique : **incrémente la version du cache** du service worker, sinon les utilisateurs gardent l'ancienne version.
- Pas de `console.log` oubliés, pas de code commenté laissé, pas de fichiers temporaires.

## 8. Vérifications obligatoires (preuves, pas promesses)

Un rapport sans preuve est refusé. Avant de rendre ton travail, tu **exécutes** et tu **montres le résultat** de :

- la liste exacte des fichiers modifiés et créés (`git status` et `git diff --stat`) ;
- les tests ou vérifications demandés dans le prompt ;
- un contrôle que rien d'interdit n'a bougé (par exemple `git diff --stat` ne montre ni `firestore.rules`, ni `storage.rules`, ni `firebaseConfig.js`) ;
- pour l'interface : rendu à **375 px** et **1280 px**, thèmes **clair et sombre**, absence de défilement horizontal de la page (`document.documentElement.scrollWidth === window.innerWidth`).

Si tu ne peux pas lancer un navigateur : écris `NON TESTÉ VISUELLEMENT` et donne la procédure manuelle pour Dave. N'écris jamais « devrait fonctionner » comme preuve.

## 9. Format du rapport final

```
RAPPORT <nom-étape>
Branche : <nom>
1. Fait : <liste courte, une ligne par tâche numérotée du prompt>
2. Fichiers modifiés / créés : <liste>
3. Preuves : <sorties des vérifications>
4. NON TESTÉ : <ce qui n'a pas pu l'être, et pourquoi>
5. À CONFIRMER : <questions pour Dave ou la cliente>
6. Hors périmètre repéré (non corrigé) : <liste>
7. Message de commit proposé : <une ligne>
```

Termine par : « Étape terminée. J'attends le prochain GO. »

## 10. Mise à jour de la documentation

- Tu peux **ajouter une ligne** dans la section 12 (Journal des décisions) de `DESIGN.md` si tu prends une décision de design. Tu ne modifies aucune autre partie de `DESIGN.md` ni de `AGENTS.md`.
- Si une règle te semble fausse ou bloquante, dis-le dans le rapport. Ne la contourne pas.

## 11. Ordre de priorité

1. Ce que Dave écrit dans le prompt de l'étape, tant que cela respecte les sections 4 et 5.
2. `AGENTS.md`.
3. `DESIGN.md`.
4. Tes propres préférences : en dernier.

En cas de doute sur la sécurité, les données ou une action irréversible : **tu t'arrêtes et tu demandes.**
