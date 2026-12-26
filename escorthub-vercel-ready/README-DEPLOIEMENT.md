# EscortHub — paquet de redéploiement Vercel

## Structure attendue

Le dossier racine contient `package.json`, `index.html`, `src/`, `api/`, `public/` et `vercel.json`.
Ne configure pas de sous-dossier comme Root Directory : utilise la racine du dépôt qui contient directement ces fichiers.

## Réglages Vercel

- Framework Preset : Vite
- Root Directory : `./` (racine du dépôt)
- Install Command : `npm ci`
- Build Command : `npm run build`
- Output Directory : `dist`

Les fonctions serveur sont dans `api/` et seront publiées sous `/api/...`.

## Variables d'environnement Vercel

À ajouter dans Project Settings → Environment Variables, pour Production (et Preview si nécessaire) :

- `VITE_SUPABASE_URL` : URL du projet Supabase
- `VITE_SUPABASE_ANON_KEY` : clé publishable/anon Supabase
- `SUPABASE_URL` : même URL Supabase
- `SUPABASE_SECRET_KEY` : clé secrète/service-role Supabase (serveur uniquement)

Ne jamais mettre la clé secrète dans une variable `VITE_*`, dans le code frontend, ni dans GitHub.
Après ajout/modification des variables, relancer un déploiement.

## Contrôle après déploiement

1. Ouvrir le domaine racine et vérifier que l'accueil s'affiche.
2. Ouvrir `/api/products` : une réponse JSON est attendue (éventuellement une erreur de schéma Supabase si la base n'est pas encore initialisée, mais pas une page HTML 404).
3. Vérifier la connexion et les fonctions d'administration après configuration Supabase.

Ce paquet conserve le code applicatif du ZIP source et corrige la configuration serveur Supabase pour les fonctions Vercel. Il ne modifie pas le schéma ni les données Supabase.
