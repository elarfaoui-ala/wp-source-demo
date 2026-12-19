# Site WordPress source (démo)

> **Important :** ce dépôt est une **démonstration d'apprentissage**. L'agence « Atelier Démo », ses articles, ses pages et ses images sont **entièrement fictifs**. Il ne s'agit pas d'un site réel et aucune donnée professionnelle confidentielle n'est incluse.

## Rôle dans le portfolio

Ce dépôt joue le rôle de **source** pour l'étude de cas « Migration WordPress → Astro ». Il fournit un export WXR réaliste (articles, pages, catégories, tags, pièces jointes) que le projet de migration consume réellement — rien n'est écrit à la main des deux côtés.

## Contenu généré

| Élément | Quantité |
|---|---|
| Articles | 15 |
| Pages | 6 |
| Catégories | 3 |
| Tags | 10 |
| Images SVG de démonstration | 25 |

Les permaliens des articles suivent la structure `/%category%/%postname%/`, ce qui justifie les redirections 301 du projet de migration.

## Démarrer depuis zéro

```bash
npm install
npm test          # régénère export.xml puis vérifie son intégrité
```

Le générateur `scripts/generate-wxr.mjs` est **déterministe** : sans horodatage courant ni aléa, deux exécutions produisent le même fichier. C'est une condition nécessaire pour que les tests de migration soient reproductibles.

## Lancer WordPress en local (optionnel)

Le `docker-compose.yml` est fourni et documenté, mais le site n'est **pas démarré** dans le cadre de ce portfolio : l'étude de cas se concentre sur la migration, pas sur l'administration WordPress.

```bash
cp .env.example .env
docker compose up -d
docker compose exec wordpress wp core install \
  --url=http://localhost:8080 \
  --title="Atelier Démo" \
  --admin_user=admin \
  --admin_password=admin_demo \
  --admin_email=admin@atelier-demo.example
docker compose exec wordpress wp option update permalink_structure '/%category%/%postname%/'
docker compose exec wordpress wp plugin install wordpress-importer --activate
docker compose exec wordpress wp import export.xml --authors=create
```

Le montage `./uploads` dans `/var/www/html/wp-content/uploads` rend les visuels disponibles immédiatement après l'import.

## Vérifications

`npm run verify` contrôle :

- les quantités attendues (15 / 6 / 25 / 3) ;
- l'unicité des slugs ;
- la présence d'une catégorie valide et d'un permalien cohérent pour chaque article ;
- la correspondance entre les URL de pièces jointes et les fichiers réellement présents dans `uploads/`.

## Licence

Code disponible à titre de démonstration. Voir le dépôt de migration pour la licence MIT des outils réutilisables.
