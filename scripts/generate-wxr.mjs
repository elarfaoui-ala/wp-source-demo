/**
 * Génère un export WordPress (WXR 2.0) fictif, déterministe et reproductible.
 *
 * Responsabilité : fournir une "source" crédible au Projet 1 (migration Astro).
 * Choix de conception :
 *  - aucune dépendance réseau ni horodatage courant -> mêmes octets à chaque run ;
 *  - données explicites en tableaux -> la structure du site est lisible dans le code ;
 *  - CDATA sécurisé -> un contenu contenant "]]>" ne casse pas le XML.
 */

import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE_URL = 'https://atelier-demo.example';
const AUTHOR = { id: 1, login: 'redacteur', name: 'Rédaction Atelier Démo', email: 'redaction@atelier-demo.example' };

const CATEGORIES = [
  { id: 1, slug: 'conseils', name: 'Conseils', description: 'Méthodes et bonnes pratiques du web.' },
  { id: 2, slug: 'technique', name: 'Technique', description: 'Notes d’implémentation et performance.' },
  { id: 3, slug: 'agence', name: 'Agence', description: 'Vie du studio et coulisses des projets.' },
];

const TAGS = [
  { id: 11, slug: 'performance', name: 'performance' },
  { id: 12, slug: 'seo', name: 'seo' },
  { id: 13, slug: 'accessibilite', name: 'accessibilité' },
  { id: 14, slug: 'astro', name: 'astro' },
  { id: 15, slug: 'wordpress', name: 'wordpress' },
  { id: 16, slug: 'design', name: 'design' },
  { id: 17, slug: 'securite', name: 'sécurité' },
  { id: 18, slug: 'contenu', name: 'contenu' },
  { id: 19, slug: 'analytics', name: 'analytics' },
  { id: 20, slug: 'automatisation', name: 'automatisation' },
];

const POSTS = [
  { id: 101, title: 'Pourquoi migrer un site WordPress vers Astro', slug: 'pourquoi-migrer-wordpress-vers-astro', category: 'conseils', tags: ['wordpress', 'astro', 'performance'], date: '2024-09-04 09:30:00', excerpt: 'Un site vitrine ne mérite pas toujours un CMS complet. Retour sur les critères qui justifient une migration.', points: ['Le coût réel d’un CMS pour un site peu mis à jour', 'Ce que change un builds statique en performance', 'Les critères qui font rester sous WordPress'] },
  { id: 102, title: 'Audit technique : les 12 points à vérifier avant de migrer', slug: 'audit-technique-avant-migration', category: 'conseils', tags: ['seo', 'performance'], date: '2024-09-18 10:00:00', excerpt: 'Redirections, images, scripts tiers : la checklist que nous appliquons avant toute refonte.', points: ['Cartographier les URL indexées', 'Mesurer le poids réel des scripts tiers', 'Repérer les contenus orphelins'] },
  { id: 103, title: 'Structurer ses permaliens pour éviter les 404', slug: 'structurer-ses-permaliens', category: 'technique', tags: ['seo', 'wordpress'], date: '2024-10-02 14:15:00', excerpt: 'Une arborescence d’URL stable simplifie la migration et protège le référencement.', points: ['Choisir une structure lisible dès le départ', 'Documenter chaque changement d’URL', 'Tester les 301 en production'] },
  { id: 104, title: 'Images WebP et AVIF : le guide pratique', slug: 'images-webp-et-avif', category: 'technique', tags: ['performance', 'design'], date: '2024-10-16 11:45:00', excerpt: 'Conversion, qualité perceptuelle et stratégie de fallback sans casser le rendu.', points: ['Convertir depuis les originaux, jamais depuis une miniature', 'Choisir une qualité par type de visuel', 'Mesurer le gain avant de généraliser'] },
  { id: 105, title: 'Content Collections et typage : le réflexe à prendre', slug: 'content-collections-et-typage', category: 'technique', tags: ['astro', 'automatisation'], date: '2024-10-30 09:00:00', excerpt: 'Typer son contenu permet de détecter les erreurs avant la mise en ligne.', points: ['Définir un schéma par type de contenu', 'Valider les champs obligatoires à la compilation', 'Éviter les erreurs silencieuses en production'] },
  { id: 106, title: 'L’accessibilité n’est pas une option de fin de projet', slug: 'accessibilite-des-le-depart', category: 'conseils', tags: ['accessibilite', 'design'], date: '2024-11-13 16:20:00', excerpt: 'Contrastes, navigation clavier, alternatives textuelles : trois réflexes dès la maquette.', points: ['Valider les contrastes en amont', 'Tester le parcours au clavier seul', 'Écrire des textes alternatifs utiles'] },
  { id: 107, title: 'Données structurées : ce que Google lit vraiment', slug: 'donnees-structurees-json-ld', category: 'technique', tags: ['seo', 'astro'], date: '2024-11-27 10:30:00', excerpt: 'Article, Organization, BreadcrumbList : trois schémas qui couvrent l’essentiel d’un site vitrine.', points: ['Rester aligné avec le contenu visible', 'Éviter le balisage dupliqué', 'Vérifier le rendu avec un validateur'] },
  { id: 108, title: 'Automatiser la veille de ses concurrents', slug: 'automatiser-la-veille', category: 'conseils', tags: ['automatisation', 'analytics'], date: '2024-12-11 08:45:00', excerpt: 'Un script simple et un cron suffisent pour suivre les évolutions du marché.', points: ['Définir une liste de sources réduite', 'Stocker les résultats au format JSON', 'Relire les signaux avant d’agir'] },
  { id: 109, title: 'Mesurer la performance sans se tromper de métrique', slug: 'mesurer-la-performance', category: 'conseils', tags: ['performance', 'analytics'], date: '2025-01-08 13:00:00', excerpt: 'LCP, INP, CLS : comprendre ce que racontent vraiment les chiffres.', points: ['Tester sur mobile avant tout', 'Comparer dans les mêmes conditions', 'Se méfier de la moyenne des labos'] },
  { id: 110, title: 'Sécurité d’un site statique : ce qui change', slug: 'securite-dun-site-statique', category: 'technique', tags: ['securite', 'astro'], date: '2025-01-22 15:10:00', excerpt: 'Moins de surface d’attaque ne veut pas dire zéro vigilance.', points: ['Supprimer les secrets du build', 'Contrôler les dépendances', 'Surveiller les en-têtes HTTP'] },
  { id: 111, title: 'Cinq ans d’une petite agence, en trois leçons', slug: 'cinq-ans-dune-petite-agence', category: 'agence', tags: ['contenu', 'design'], date: '2025-02-05 11:20:00', excerpt: 'Ce que nous avons appris en accompagnant des structures locales.', points: ['Écouter avant de proposer', 'Livrer moins mais mieux', 'Documenter chaque décision'] },
  { id: 112, title: 'Dans les coulisses d’une refonte', slug: 'dans-les-coulisses-dune-refonte', category: 'agence', tags: ['contenu', 'wordpress'], date: '2025-02-19 17:05:00', excerpt: 'De la réunion de cadrage à la mise en ligne : le déroulé réel d’un projet.', points: ['Cadrer le périmètre en une page', 'Valider les contenus avant l’intégration', 'Prévoir une phase de recette'] },
  { id: 113, title: 'Écrire pour le web : la structure avant la forme', slug: 'ecrire-pour-le-web', category: 'conseils', tags: ['contenu', 'seo'], date: '2025-03-05 09:50:00', excerpt: 'Titres clairs, paragraphes courts, informations utiles : la recette stable.', points: ['Répondre à la question dès la première phrase', 'Découper en sections repérables', 'Relire à voix haute'] },
  { id: 114, title: 'CI légère pour un site vitrine', slug: 'ci-legere-pour-un-site-vitrine', category: 'technique', tags: ['automatisation', 'securite'], date: '2025-03-19 12:35:00', excerpt: 'Trois vérifications automatiques qui évitent 80 % des incidents banaux.', points: ['Compiler à chaque pull request', 'Valider les liens internes', 'Contrôler la forme des métadonnées'] },
  { id: 115, title: 'Ce que nous changeons dans nos projets en 2025', slug: 'ce-que-nous-changeons-en-2025', category: 'agence', tags: ['astro', 'performance'], date: '2025-04-02 10:10:00', excerpt: 'Moins de plugins, plus de scripts ciblés et une attention nouvelle au JSON-LD.', points: ['Réduire les dépendances par défaut', 'Mesurer le JavaScript livré', 'Industrialiser les contrôles SEO'] },
];

const PAGES = [
  { id: 201, title: 'Accueil', slug: 'accueil', excerpt: 'Atelier Démo, studio web indépendant pour les structures locales.', points: ['Sites vitrines et e-commerce', 'Refonte et migration', 'Accompagnement SEO technique'] },
  { id: 202, title: 'À propos', slug: 'a-propos', excerpt: 'Une équipe réduite, des projets suivis de bout en bout.', points: ['Une approche directe', 'Des délais tenables', 'Des livrables documentés'] },
  { id: 203, title: 'Services', slug: 'services', excerpt: 'De la stratégie à la mise en ligne, avec des prestations clairement cadrées.', points: ['Conception et intégration', 'Migration WordPress', 'Audit et suivi SEO'] },
  { id: 204, title: 'Réalisations', slug: 'realisations', excerpt: 'Quelques projets fictifs présentant notre manière de travailler.', points: ['Refonte d’un site associatif', 'Migration d’un catalogue produit', 'Refonte d’un site de formation'] },
  { id: 205, title: 'Contact', slug: 'contact', excerpt: 'Parlons de votre projet, sans engagement.', points: ['Un premier échange de 30 minutes', 'Une réponse sous 48 heures', 'Un devis écrit et daté'] },
  { id: 206, title: 'Mentions légales', slug: 'mentions-legales', excerpt: 'Informations légales du site de démonstration.', points: ['Éditeur fictif', 'Hébergement fictif', 'Contenu de démonstration'] },
];

/** Échappe les caractères sensibles d'un texte ou d'un attribut XML. */
function escapeXml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

/** Enveloppe une valeur dans un CDATA en neutralisant toute séquence "]]>". */
function cdata(value) {
  return `<![CDATA[${String(value).replaceAll(']]>', ']]]]><![CDATA[>')}]]>`;
}

function formatWpDate(date) {
  return date.replace(' ', 'T') + '+00:00';
}

function buildContent({ title, excerpt, points, imageUrl }) {
  return [
    `<p>${excerpt}</p>`,
    `<h2>Le contexte</h2>`,
    `<p>Le projet « ${title} » illustre une situation courante : des contenus utiles, mais une architecture qui ne suit plus les usages. Nous commençons toujours par un inventaire précis avant de toucher au code.</p>`,
    `<figure><img src="${imageUrl}" alt="Illustration de l’article ${escapeXml(title)}" /><figcaption>Visuel de démonstration.</figcaption></figure>`,
    `<h2>Ce que nous retenons</h2>`,
    `<ul>${points.map((point) => `<li>${point}</li>`).join('')}</ul>`,
    `<h2>La suite</h2>`,
    `<p>Une migration réussie se juge sur trois points : des URL stables, des temps de chargement mesurés et un contenu que l’équipe peut toujours faire évoluer.</p>`,
  ].join('\n');
}

function item({ id, title, slug, type, date, excerpt, content, link, imageId, parentId = 0 }) {
  const category = type === 'post'
    ? `<category domain="category" nicename="${escapeXml(slug.category)}"><![CDATA[${slug.categoryName}]]></category>\n    ${slug.tags.map((tag) => `<category domain="tag" nicename="${escapeXml(tag)}"><![CDATA[${tag}]]></category>`).join('\n    ')}`
    : '';

  return `  <item>
    <title>${cdata(title)}</title>
    <link>${escapeXml(link)}</link>
    <pubDate>${new Date(formatWpDate(date)).toUTCString()}</pubDate>
    <dc:creator><![CDATA[Auteur fictif]]></dc:creator>
    <guid isPermaLink="false">${escapeXml(SITE_URL)}/?post_type=${type}&p=${id}</guid>
    <description>${cdata(excerpt)}</description>
    <content:encoded>${cdata(content)}</content:encoded>
    <excerpt:encoded>${cdata(excerpt)}</excerpt:encoded>
    <wp:post_id>${id}</wp:post_id>
    <wp:post_date>${date}</wp:post_date>
    <wp:post_date_gmt>${date}</wp:post_date_gmt>
    <wp:comment_status>closed</wp:comment_status>
    <wp:ping_status>closed</wp:ping_status>
    <wp:post_name>${escapeXml(slug.postName)}</wp:post_name>
    <wp:status>publish</wp:status>
    <wp:post_parent>${parentId}</wp:post_parent>
    <wp:menu_order>0</wp:menu_order>
    <wp:post_type>${type}</wp:post_type>
    <wp:post_password></wp:post_password>
    <wp:is_sticky>0</wp:is_sticky>
    ${category}
    ${imageId ? `<wp:postmeta><wp:meta_key>_thumbnail_id</wp:meta_key><wp:meta_value><![CDATA[${imageId}]]></wp:meta_value></wp:postmeta>` : ''}
  </item>`;
}

function makeSvg(index, label) {
  const hue = (index * 37) % 360;
  const hue2 = (hue + 48) % 360;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800" role="img" aria-label="Illustration ${escapeXml(label)}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="hsl(${hue} 55% 62%)"/>
      <stop offset="100%" stop-color="hsl(${hue2} 60% 34%)"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="800" fill="url(#g)"/>
  <circle cx="930" cy="190" r="150" fill="rgba(255,255,255,0.16)"/>
  <rect x="100" y="520" width="1000" height="120" rx="24" fill="rgba(0,0,0,0.22)"/>
  <text x="140" y="600" font-family="sans-serif" font-size="58" fill="#ffffff">${escapeXml(label)}</text>
  <text x="100" y="740" font-family="sans-serif" font-size="28" fill="rgba(255,255,255,0.8)">Visuel fictif — démonstration</text>
</svg>
`;
}

async function main() {
  const uploadsDir = path.join(ROOT, 'uploads');
  await mkdir(uploadsDir, { recursive: true });

  const imageNames = Array.from({ length: 25 }, (_, index) => `image-${String(index + 1).padStart(2, '0')}.svg`);
  for (const [index, name] of imageNames.entries()) {
    await writeFile(path.join(uploadsDir, name), makeSvg(index + 1, `Visuel ${index + 1}`), 'utf8');
  }

  const postItems = POSTS.map((post, index) => {
    const category = CATEGORIES.find((entry) => entry.slug === post.category);
    const imageId = 301 + index;
    const link = `${SITE_URL}/${post.category}/${post.slug}/`;
    return {
      link,
      xml: item({
        id: post.id,
        title: post.title,
        slug: { postName: post.slug, category: post.category, categoryName: category.name, tags: post.tags },
        type: 'post',
        date: post.date,
        excerpt: post.excerpt,
        content: buildContent({ title: post.title, excerpt: post.excerpt, points: post.points, imageUrl: `${SITE_URL}/wp-content/uploads/${imageNames[index]}` }),
        link,
        imageId,
      }),
    };
  });

  const pageItems = PAGES.map((page, index) => {
    const link = `${SITE_URL}/${page.slug}/`;
    return {
      link,
      xml: item({
        id: page.id,
        title: page.title,
        slug: { postName: page.slug, tags: [] },
        type: 'page',
        date: '2024-08-20 09:00:00',
        excerpt: page.excerpt,
        content: buildContent({ title: page.title, excerpt: page.excerpt, points: page.points, imageUrl: `${SITE_URL}/wp-content/uploads/${imageNames[15 + index]}` }),
        link,
        imageId: 301 + 15 + index,
      }),
    };
  });

  const attachmentItems = imageNames.map((name, index) => {
    const url = `${SITE_URL}/wp-content/uploads/${name}`;
    return `  <item>
    <title>${cdata(`Visuel ${index + 1}`)}</title>
    <link>${escapeXml(url)}</link>
    <pubDate>${new Date('2024-08-20T09:00:00+00:00').toUTCString()}</pubDate>
    <guid isPermaLink="false">${escapeXml(url)}</guid>
    <description><![CDATA[]]></description>
    <content:encoded><![CDATA[]]></content:encoded>
    <excerpt:encoded><![CDATA[]]></excerpt:encoded>
    <wp:post_id>${301 + index}</wp:post_id>
    <wp:post_date>2024-08-20 09:00:00</wp:post_date>
    <wp:post_date_gmt>2024-08-20 09:00:00</wp:post_date_gmt>
    <wp:post_name>visuel-${index + 1}</wp:post_name>
    <wp:status>inherit</wp:status>
    <wp:post_parent>${POSTS[index % POSTS.length].id}</wp:post_parent>
    <wp:post_type>attachment</wp:post_type>
    <wp:attachment_url>${escapeXml(url)}</wp:attachment_url>
  </item>`;
  });

  const categoriesXml = CATEGORIES.map((category) => `  <wp:category>
    <wp:term_id>${category.id}</wp:term_id>
    <wp:category_nicename>${escapeXml(category.slug)}</wp:category_nicename>
    <wp:category_parent></wp:category_parent>
    <wp:cat_name><![CDATA[${category.name}]]></wp:cat_name>
    <wp:category_description><![CDATA[${category.description}]]></wp:category_description>
  </wp:category>`).join('\n');

  const tagsXml = TAGS.map((tag) => `  <wp:tag>
    <wp:term_id>${tag.id}</wp:term_id>
    <wp:tag_slug>${escapeXml(tag.slug)}</wp:tag_slug>
    <wp:tag_name><![CDATA[${tag.name}]]></wp:tag_name>
  </wp:tag>`).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0"
  xmlns:excerpt="http://wordpress.org/export/1.2/excerpt/"
  xmlns:content="http://purl.org/rss/1.0/modules/content/"
  xmlns:wfw="http://wellformedweb.org/CommentAPI/"
  xmlns:dc="http://purl.org/dc/elements/1.1/"
  xmlns:wp="http://wordpress.org/export/1.2/">
<channel>
  <title>Atelier Démo (site fictif)</title>
  <link>${escapeXml(SITE_URL)}</link>
  <description>Export de démonstration pour une migration WordPress vers Astro.</description>
  <pubDate>Thu, 20 Jun 2024 09:00:00 +0000</pubDate>
  <language>fr-FR</language>
  <wp:wxr_version>1.2</wp:wxr_version>
  <wp:base_site_url>${escapeXml(SITE_URL)}</wp:base_site_url>
  <wp:base_blog_url>${escapeXml(SITE_URL)}</wp:base_blog_url>
  <wp:author>
    <wp:author_id>${AUTHOR.id}</wp:author_id>
    <wp:author_login>${escapeXml(AUTHOR.login)}</wp:author_login>
    <wp:author_name>${cdata(AUTHOR.name)}</wp:author_name>
    <wp:author_email>${escapeXml(AUTHOR.email)}</wp:author_email>
  </wp:author>
  <wp:generator>wordpress</wp:generator>
${categoriesXml}
${tagsXml}
${[...postItems, ...pageItems, ...attachmentItems].map((entry) => (typeof entry === 'string' ? entry : entry.xml)).join('\n')}
</channel>
</rss>
`;

  await writeFile(path.join(ROOT, 'export.xml'), xml, 'utf8');
  console.log(`Généré : export.xml (${POSTS.length} articles, ${PAGES.length} pages, ${imageNames.length} images)`);
}

main().catch((error) => {
  console.error('Échec de la génération WXR :', error);
  process.exitCode = 1;
});
