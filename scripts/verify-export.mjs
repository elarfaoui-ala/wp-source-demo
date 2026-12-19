/**
 * Vérifie l'intégrité de export.xml après génération.
 *
 * Responsabilité : garantir que la "source" fournie au Projet 1 est exploitable.
 * Un export cassé silencieusement est la pire erreur possible dans une migration :
 * le script avalant le WXR produirait un site incomplet sans le dire.
 */

import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { XMLParser } from 'fast-xml-parser';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const asArray = (value) => (value === undefined ? [] : Array.isArray(value) ? value : [value]);
const text = (value) => (typeof value === 'object' && value !== null ? String(value['#text'] ?? '') : String(value ?? ''));

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
  parseTagValue: false,
  trimValues: false,
});

const xml = await readFile(path.join(ROOT, 'export.xml'), 'utf8');
const channel = parser.parse(xml).rss?.channel;
assert.ok(channel, 'Le fichier doit contenir un canal RSS.');

const items = asArray(channel.item);
const posts = items.filter((item) => item['wp:post_type'] === 'post');
const pages = items.filter((item) => item['wp:post_type'] === 'page');
const attachments = items.filter((item) => item['wp:post_type'] === 'attachment');
const categories = asArray(channel['wp:category']);
const tags = asArray(channel['wp:tag']);

assert.equal(posts.length, 15, 'Le nombre d’articles doit être 15.');
assert.equal(pages.length, 6, 'Le nombre de pages doit être 6.');
assert.equal(attachments.length, 25, 'Le nombre d’images doit être 25.');
assert.equal(categories.length, 3, 'Le nombre de catégories doit être 3.');

const slugs = [...posts, ...pages].map((item) => text(item['wp:post_name']));
assert.equal(new Set(slugs).size, slugs.length, 'Les slugs doivent être uniques.');

const knownCategories = new Set(categories.map((category) => text(category['wp:category_nicename'])));
for (const post of posts) {
  const assigned = asArray(post.category).find((entry) => entry?.['@_domain'] === 'category');
  assert.ok(assigned, 'Chaque article doit avoir une catégorie.');
  assert.ok(knownCategories.has(assigned['@_nicename']), 'La catégorie doit exister dans le channel.');
  assert.match(text(post.link), new RegExp(`/${assigned['@_nicename']}/`), 'Le permalien doit contenir la catégorie.');
  assert.ok(text(post['content:encoded']).includes('<h2>'), 'Le contenu doit être du HTML.');
}

const uploads = new Set(await readdir(path.join(ROOT, 'uploads')));
for (const attachment of attachments) {
  const url = text(attachment['wp:attachment_url']);
  assert.ok(uploads.has(path.basename(new URL(url).pathname)), `Image absente de uploads/ : ${url}`);
}

console.log(`export.xml valide : ${posts.length} articles, ${pages.length} pages, ${tags.length} tags, ${attachments.length} images.`);
