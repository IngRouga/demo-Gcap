# GCAP — Prototype interactif (démonstration)

Plateforme communautaire privée des participants **GCAP11** : prototype **100 % front-end** destiné à faire explorer
le futur produit au promoteur du projet.

> **MODE DÉMONSTRATION** — aucune authentification réelle, aucun paiement, aucun backend, aucune API externe.
> Toutes les données (membres, entreprises, e-mails, réservations, abonnements) sont **fictives** et simulées.

**Stack :** React 19 · TypeScript · Vite · Tailwind CSS 4 · Lucide icons

## Déploiement (site statique)

Le site déjà construit est versionné dans **`dist/`** : il suffit de publier ce dossier tel quel (aucune étape de build côté hébergeur).

- **Publier le dossier `dist/`** (répertoire de publication = `dist`, pas de commande de build), ou
- laisser l'hébergeur construire : commande `npm install && npm run build`, répertoire de publication `dist`.

⚠️ Ne publiez pas la racine du dépôt : son `index.html` est le fichier source (il charge `/src/main.tsx`) et la page resterait blanche.
Ouvrir `dist/index.html` directement dans le navigateur (`file://`) ne fonctionne pas non plus : il faut un serveur HTTP (`npm run preview`).
Après chaque modification : `npm run build` puis commit du dossier `dist/`.

## Identité visuelle

Palette et typographies reprises de www.gcap11.com : violet nuit (`#12042a` → `#3a0f8f`), or (`#f3c143`, dégradé de boutons),
crème (`#fbf3e1`) et rouge (`#e0242b`) ; polices **Anton** (titres), **Manrope** (texte) et **Cormorant Garamond** italique (accroches),
auto-hébergées via `@fontsource` (aucun appel externe). Les tokens sont centralisés dans `src/index.css` (`@theme`).

## Installation

```bash
cd gcap
npm install
npm run dev        # http://localhost:5173
```

```bash
npm run build      # type-check + build statique dans dist/
npm run preview    # prévisualiser le build
```

Le build (`dist/`) est un site statique (`base: './'`, routage par hash `#/…`) : il se déploie tel quel sur
n'importe quel hébergement statique (Netlify, Vercel, GitHub Pages, S3, simple dossier…) sans configuration de redirection.

## Accès de démonstration

| Espace | E-mail | Mot de passe |
|---|---|---|
| Membre | `rougatech@gmail.com` (ou `demo@gcap11.com`) | `GCAP2026` |
| Administrateur | `admin@gcap11.com` | `ADMIN2026` |

Ces identifiants sont affichés sur l'écran de connexion (boutons « Entrer » / « Pré-remplir »). La connexion est simulée.

## Parcours de démonstration conseillé

1. **Connexion membre** → Dashboard (profil, indicateurs, annonces, ressources récentes).
2. **Formations** : filtrer Gratuit / Premium / VIP → ouvrir une formation Premium → « S'inscrire » : modale *accès requis*.
3. **Paramètres → Simulateur de formule** (ou **Abonnements**) : passer en Premium/VIP et constater le déblocage des contenus.
4. **Ressources**, **Annuaire** (recherche + filtres pays/secteur + fiche + contact), **Communauté** (publier, liker, commenter, signaler),
   **Consultations** (choisir un créneau → réservation simulée), **Mon Profil** (photo, champs, aperçu).
5. **Se déconnecter** → connexion **admin** : participants (ajout, import, code, approbation, suspension), codes d'activation,
   demandes d'accès, ressources (ajout / modification / niveau d'accès / publication), modération…
   Les actions admin se **répercutent côté membre** (ex. dépublier une ressource, supprimer un post signalé).

## Architecture

```
src/
├─ main.tsx · App.tsx          point d'entrée, garde d'accès (membre/admin) et aiguillage des pages
├─ router.tsx                  mini-routeur par hash
├─ store.tsx                   état global React (session, profil, formule, contenus, données admin)
│                              + persistance localStorage (session, profil, formule, inscriptions)
├─ ui.tsx                      design system : Button, Badge, Card, Modal, Toasts, confirmations, formulaires…
├─ types.ts
├─ data/mock.ts                toutes les données fictives
├─ components/
│  ├─ Shell.tsx                bannière démo, sidebar, tiroir mobile, barre supérieure, squelettes de chargement
│  └─ common.tsx               StatCard, panneau d'accès restreint, métadonnées de ressources
└─ pages/
   ├─ Login.tsx
   ├─ member/  Dashboard · Courses (+détail) · Resources (+détail) · Directory (+fiche) ·
   │           Community · Consultations · Subscriptions · Account (Profil + Paramètres)
   └─ admin/   Admin.tsx (Overview, Participants, Members, Codes, Requests, Resources, Formations,
               Abonnements, Consultants, Modération) · parts.tsx (tableaux, parcours d'inscription hybride, graphique)
```

## Ce qui est simulé / ce qui ne l'est pas

- **Simulé :** connexion, inscriptions aux formations, réservations, changement de formule, codes promo, envoi de messages,
  import de fichiers, génération de codes, approbations, suspensions. Chaque action indique clairement son caractère simulé.
- **Conservé dans le navigateur (localStorage) :** session de démo, profil édité, formule choisie, inscriptions.
  « Paramètres → Réinitialiser la démo » remet tout à zéro.
- **Non conservé :** publications, commentaires, réservations, modifications admin (retour à l'état initial au rechargement).
- Les prix sont des **placeholders** (« À définir » ; montants illustratifs).
- Les photos de membres sont des avatars générés (initiales), pas des photographies de personnes réelles.

## Pour passer en production

Backend et base de données (auth, rôles, liste officielle de participants, codes d'activation à usage unique, validation manuelle),
paiement, stockage des médias, lecteur vidéo/PDF protégé, e-mails transactionnels, RGPD/CGU. Le découpage par pages et
le store central ont été pensés pour être remplacés progressivement par de vrais appels API.
