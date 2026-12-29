// The 12/29/2026 look: every page is wired to real places, real data and real quotes.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseDocument } from 'htmlparser2';
import { findAll, textContent } from 'domutils';

import { checkProof } from './proof-checks.mjs';
const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = file => fs.readFileSync(path.join(site, file), 'utf8');
const nodes = html => findAll(n => !!n.name, parseDocument(html).children);
const data = JSON.parse(read('src/_data/site.json'));
const booking = JSON.parse(read('src/_data/funnel.json')).bookingUrl;
const pages = JSON.parse(read('_site/build-pages.json')).map(p => ({ url: p.url, html: fs.readFileSync(path.resolve(site, p.outputPath), 'utf8') }))
  .filter(p => p.html.includes('/space/core.css')).map(p => ({ ...p, all: nodes(p.html) }));
const graph = p => JSON.parse(textContent(p.all.find(n => n.name === 'script' && n.attribs.type === 'application/ld+json')))['@graph'];
const page = url => pages.find(p => p.url === url);

test('all forty-six pages use the new look and no button leads nowhere', () => {
  assert.equal(pages.length, 46);
  for (const p of pages) {
    const links = p.all.filter(n => n.name === 'a');
    assert.ok(!links.some(n => !n.attribs.href || n.attribs.href === '#' || /\.html(?:#|$)/.test(n.attribs.href)), p.url);
    for (const n of links) {
      const label = textContent(n).trim();
      if (/^Get the free guide/.test(label)) assert.equal(n.attribs.href, '/guide/', p.url);
      if (label === 'See if we’re a fit') assert.equal(n.attribs.href, '/fit/', p.url);
    }
    assert.doesNotMatch(p.html, /Growth Roadmap|30-minute call|href="\/growth-roadmap/, p.url);
  }
});
test('only the booking page opens the calendar', () => {
  for (const p of pages) {
    const open = p.all.filter(n => n.attribs.href === booking);
    assert.equal(open.length, p.url === '/book/' ? 1 : 0, p.url);
  }
  assert.ok(page('/book/').html.includes('data-booking-source="book_page"'));
});
test('analytics: the address cleaner loads before the Google loader on every page', () => {
  for (const p of pages) {
    const src = p.all.filter(n => n.name === 'script' && n.attribs.src).map(n => n.attribs.src.split('?')[0]);
    assert.ok(src.indexOf('/js/events.js') !== -1 && src.indexOf('/js/events.js') < src.indexOf('/js/ga.js'), p.url);
    assert.ok(p.html.includes(`ga: "${data.ga4}"`) || p.html.includes('env: "preview"'), p.url);
  }
});
test('search data: identity, breadcrumbs, canonical and article credits', () => {
  for (const p of pages) {
    const g = graph(p), webpage = g.find(n => n['@id'] === data.url + p.url + '#webpage'), crumbs = g.find(n => n['@type'] === 'BreadcrumbList');
    assert.deepEqual(g.find(n => n['@id'] === data.url + '/#org').sameAs, data.orgSameAs);
    assert.deepEqual(webpage.breadcrumb, crumbs ? { '@id': crumbs['@id'] } : undefined, p.url);
    const canonical = p.all.filter(n => n.name === 'link' && n.attribs.rel === 'canonical');
    assert.deepEqual(canonical.map(n => n.attribs.href), p.url === '/404.html' ? [] : [data.url + p.url]);
    assert.ok(!g.some(n => ['Review', 'AggregateRating'].includes(n['@type'])));
  }
  const articles = pages.filter(p => /^\/blog\/./.test(p.url));
  assert.equal(articles.length, 21);
  for (const p of articles) {
    const a = graph(p).find(n => n['@type'] === 'Article');
    assert.deepEqual([a.author, a.publisher], [{ '@id': data.url + '/#kevin' }, { '@id': data.url + '/#org' }], p.url);
    assert.ok(a.datePublished && a.headline && a.image, p.url);
  }
});
test('questions shown on service pages are the questions given to search engines', () => {
  const services = pages.filter(p => /^\/services\/./.test(p.url));
  assert.equal(services.length, 7);
  for (const p of services) {
    const shown = p.all.filter(n => n.name === 'summary').map(n => textContent(n).trim());
    for (const q of graph(p).find(n => n['@type'] === 'FAQPage').mainEntity) assert.ok(shown.includes(q.name), p.url + ' ' + q.name);
    assert.equal(graph(p).filter(n => n['@type'] === 'Service').length, 1);
  }
});
test('every social profile is one click from every page', () => {
  for (const p of pages) assert.ok(p.all.some(n => n.name === 'a' && n.attribs.href === '/links/'), p.url);
  for (const s of data.social) assert.ok(page('/links/').all.some(n => n.attribs.href === s.url), s.label);
});
test('private pages stay out of search and the sitemap', () => {
  const map = read('_site/sitemap.xml');
  for (const url of ['/book/', '/links/', '/thank-you.html']) {
    assert.ok(page(url).all.some(n => n.attribs.name === 'robots' && /noindex/.test(n.attribs.content)), url);
    assert.ok(!map.includes(`<loc>${data.url}${url}</loc>`), url);
  }
  for (const url of ['/guide/', '/fit/', '/', '/results/']) assert.ok(map.includes(`<loc>${data.url}${url}</loc>`), url);
});
test('old addresses forward to the guide', () => {
  const toml = read('netlify.toml');
  for (const from of ['/growth-roadmap/', '/growth-roadmap', '/free-audit/', '/seo-audit/'])
    assert.match(toml, new RegExp(`from = "${from}"\\s+to = "/guide/"`));
  for (const from of ['/free-business-audit/', '/google-ads-checklist/', '/meta-ads-playbook/', '/lead-follow-up/', '/downloads/meta-ads-playbook.pdf', '/downloads/google-ads-starter-checklist.pdf', '/downloads/lead-follow-up-sequence.pdf'])
    assert.match(toml, new RegExp(`from = "${from}"\\s+to = "/guide/"`));
  assert.match(toml, /from = "\/services\/email-marketing-automation\/"\s+to = "\/services\/"/);
  for (const p of JSON.parse(read('_site/build-pages.json'))) assert.doesNotMatch(fs.readFileSync(path.resolve(site, p.outputPath), 'utf8'), /(?:free-business-audit|google-ads-checklist|meta-ads-playbook|email-marketing-automation|"\/lead-follow-up|\/downloads\/)/, p.url);
});
test('the quote check refuses altered words, cut words and changed names', () => {
  const proof = JSON.parse(read('src/_data/proof.json'));
  const quote = (text, credit = 'Joshua ArcherGoogle review') => checkProof(`<figure><blockquote data-quote-of="google-joshua-archer">${text}</blockquote><figcaption>${credit}</figcaption></figure>`, proof);
  assert.deepEqual(quote('Kevin is a master at marketing!'), []);
  for (const bad of ['vin is a master at marketing!', 'master at marketing!', 'Kevin is the master at marketing!', 'Kevin is a mast', 'Kevin is a master']) assert.notDeepEqual(quote(bad), [], bad);
  assert.notDeepEqual(quote('Kevin is a master at marketing!', 'Joshua Archer, CEO of NikeGoogle review'), []);
  assert.notDeepEqual(quote('Kevin is a master at marketing!', 'Joshua Archer'), []);
});
