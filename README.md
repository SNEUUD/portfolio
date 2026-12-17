# Portfolio — Christopher Crépin

Portfolio de développeur full-stack : présentation, projets (dont Staylow, le projet principal), compétences, parcours et formulaire de contact.

En ligne : <https://portfolio.development.staylow.fr>

## Stack

- [Next.js](https://nextjs.org) 16 (App Router), React 19, TypeScript
- Tailwind CSS 4 et composants [shadcn/ui](https://ui.shadcn.com) (Radix UI)
- Thème sombre par défaut et thème clair avec `next-themes`
- Polices Fraunces (titres), Manrope (texte) et Space Mono (libellés), chargées avec `next/font`

Le site n'a pas de base de données : tout le contenu est statique, dans des fichiers TypeScript.

## Démarrer en local

Node.js 20.9 ou plus récent est nécessaire.

```bash
npm install
npm run dev
```

Le site est alors sur <http://localhost:3000>.

| Commande        | Rôle                                   |
| --------------- | -------------------------------------- |
| `npm run dev`   | Serveur de développement               |
| `npm run build` | Build de production                    |
| `npm run start` | Sert le build de production            |
| `npm run lint`  | Vérifie le code avec ESLint            |

## Modifier le contenu

Presque tout se change dans **`lib/content.ts`** :

- `profile` : nom, titre, phrase d'accroche dorée (`tagline`), bio, localisation, liens (GitHub, LinkedIn, Forgejo)
- `featuredProject` : la carte de Staylow (description, fonctionnalités, stack, capture)
- `projects` : les autres projets, affichés en cartes à côté de Staylow (avec une vignette de terminal)
- `skillsByCategory` : les compétences, par catégorie
- `timeline` : le parcours ; le champ `work` ajoute le poste occupé pendant une alternance
- `interests` : la section « Hors écran » et ses photos

L'adresse du site est dans **`lib/site.ts`**. Elle sert à l'URL canonique, au `sitemap.xml`, au `robots.txt`, aux balises de partage et aux données structurées.

Les mentions légales sont dans `components/site-footer.tsx`. Les titres des sections sont dans `app/page.tsx`.

### Mise en page et effets

- **Navigation** (`components/site-rail.tsx`) : barre fixe à gauche sur ordinateur, en bas sur mobile. Le bouton de la section visible s'allume pendant le défilement.
- **Transition « iris »** (`components/iris-link.tsx`) : un clic dans la barre ou sur un bouton de l'accueil couvre l'écran d'un cercle doré, saute à la section puis se referme. La page reste entièrement scrollable.
- **Écran de chargement** (`components/preloader.tsx`) et **curseur** (`components/custom-cursor.tsx`) : purement décoratifs. Ils sont désactivés quand le visiteur a demandé à réduire les animations, et le curseur n'apparaît qu'avec une souris.
- Les couleurs (laiton, émeraude, fonds) sont des variables CSS dans `app/globals.css`, pour le thème clair et le thème sombre.

### Images

- Photos : `public/photos/` (photo de profil et galerie « Hors écran »).
- Capture de Staylow : `public/projects/staylow.jpg` (1600 px de large). Elle est importée dans `lib/content.ts`, donc son URL change avec son contenu : il suffit de remplacer le fichier.

### Référencement et partage

Ces éléments sont générés au build à partir de `lib/content.ts` et `lib/site.ts` :

- **Image de partage** (`app/opengraph-image.tsx`) : l'aperçu affiché quand le lien est partagé (LinkedIn, Discord, X…). Elle utilise la police Geist de `assets/fonts/`, distribuée sous licence OFL (`assets/fonts/OFL-Geist.txt`).
- **Données structurées** (`lib/structured-data.ts`) : un JSON-LD schema.org de type `ProfilePage` qui décrit la page aux moteurs de recherche. À vérifier avec le [test des résultats enrichis de Google](https://search.google.com/test/rich-results).
- `app/sitemap.ts` et `app/robots.ts`.

## Formulaire de contact

Les messages envoyés depuis le bouton « Me contacter » sont transmis à un webhook Discord (`app/api/contact/route.ts`). Les envois sont limités à 5 par adresse IP toutes les 10 minutes.

## Variables d'environnement

| Variable                | Obligatoire | Rôle                                                              |
| ----------------------- | ----------- | ----------------------------------------------------------------- |
| `DISCORD_WEBHOOK_URL`   | Oui         | Webhook Discord qui reçoit les messages du formulaire de contact. |
| `NEXT_PUBLIC_BASE_PATH` | Non         | Préfixe d'URL si le site est servi dans un sous-dossier.          |

En local, mettez-les dans un fichier `.env.local` (ignoré par Git).
