import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import nunjucks from 'nunjucks';
import { parseDocument } from 'htmlparser2';
import { findAll, textContent, getOuterHTML } from 'domutils';

const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = file => fs.readFileSync(path.join(site, file), 'utf8');
const siteData = JSON.parse(read('src/_data/site.json'));
const proof = JSON.parse(read('src/_data/proof.json'));
const env = new nunjucks.Environment(new nunjucks.FileSystemLoader(path.join(site, 'src/_includes')), { autoescape: true });
const nodes = html => findAll(n => !!n.name, parseDocument(html).children);
const graph = html => JSON.parse(textContent(nodes(html).find(n => n.name === 'script' && n.attribs.type === 'application/ld+json')))['@graph'];
const normalize = html => html.replace(/\s+/g, ' ').replace(/> </g, '><').trim();
const base = { site: siteData, proof, env: {}, buildDate: { iso: '2026-11-19', year: 2026 }, page: { url: '/services/fixture/' }, serviceName: 'Fixture service', serviceSlug: 'fixture', title: 'Fixture', description: 'Fixture description', lead: 'Fixture lead', content: '', steps: [], faqs: [] };

test('all eight existing service bodies render exactly as before optional blocks', () => {
  const original = read('scripts/fixtures/service-before-elevate.njk');
  let count = 0;
  for (const dir of fs.readdirSync(path.join(site, 'src/services'))) {
    const file = `src/services/${dir}/index.njk`;
    if (!fs.existsSync(path.join(site, file))) continue;
    const { front, body } = JSON.parse(read('scripts/fixtures/service-inputs-before-elevate.json'))[dir];
    const data = { ...base, ...front, content: body };
    const current = env.render('layouts/service.njk', data), before = env.renderString(original, data);
    const main = html => normalize(getOuterHTML(nodes(html).find(n => n.name === 'main')));
    assert.equal(main(current), main(before), dir); count++;
  }
  assert.equal(count, 8);
});

test('service blocks follow the contract, preserve FAQ parity, and keep CTA destination', () => {
  const data = { ...base, included: [{ title: 'Include title', text: 'Include text' }], fit: { for: ['Fit yes'], notFor: ['Fit no'] }, start: 'Start text', access: ['Access item'], measure: 'Measure text', sample: { title: 'Sample title', text: 'Sample text' }, reviewIds: ['google-sasha-gooray'], relatedPosts: [{ url: '/blog/email-marketing-small-business/', title: 'Guide title' }], faqs: [{ q: 'Question <one>?', a: 'Answer & detail.' }], contextualCta: 'Your contextual next step.', closingHeading: 'Your <next> step & plan.', serviceType: 'Fixture type' };
  const html = env.render('layouts/service.njk', data), all = nodes(html);
  const headings = all.filter(n => n.name === 'h2').map(textContent);
  assert.deepEqual(headings.slice(0, 11), ['What is included', 'Who it is for', 'How we start', 'What access we need', 'How we measure', 'Sample title', 'Related guides', 'Questions before we start', 'Selected Google reviews', data.closingHeading, 'Start']);
  for (const text of ['Fixture lead', 'Include title', 'Include text', 'Fit yes', 'Fit no', 'Start text', 'Access item', 'Measure text', 'Sample text', 'Guide title', data.contextualCta]) assert.ok(textContent(parseDocument(html)).includes(text), text);
  const faq = graph(html).find(n => n['@type'] === 'FAQPage');
  const visibleQuestions = all.filter(n => n.name === 'summary').map(textContent);
  const visibleAnswers = all.filter(n => n.name === 'details').map(n => textContent(n.children.find(c => c.name === 'p')));
  assert.deepEqual(faq.mainEntity.map(n => n.name), visibleQuestions);
  assert.deepEqual(faq.mainEntity.map(n => n.acceptedAnswer.text), visibleAnswers);
  const service = graph(html).find(n => n['@type'] === 'Service');
  assert.equal(service.serviceType, 'Fixture type'); assert.deepEqual(service.areaServed, siteData.areaServed);
  assert.deepEqual(service.audience, { '@type': 'BusinessAudience', name: 'Founder-led DTC brands' });
  assert.ok(all.some(n => n.attribs['data-cta'] === 'service_fixture_roadmap' && n.attribs.href === '/growth-roadmap/'));
});

test('each optional service block works independently and missing FAQs emit no FAQPage', () => {
  for (const [key, value, expected] of [
    ['included', [{ title: 'One', text: 'Two' }], 'What is included'],
    ['fit', { for: ['Yes'], notFor: [] }, 'A good fit'],
    ['start', 'Start alone', 'Start alone'], ['access', ['Access alone'], 'Access alone'],
    ['measure', 'Measure alone', 'Measure alone'], ['sample', { title: 'Sample alone', text: 'Text' }, 'Sample alone'],
    ['reviewIds', ['google-sasha-gooray'], 'Selected Google reviews'],
    ['relatedPosts', [{ url: '/blog/', title: 'Guide' }], 'Related guides'],
    ['contextualCta', 'CTA alone', 'CTA alone'],
    ['closingHeading', 'Closing alone', 'Closing alone']
  ]) {
    const html = env.render('layouts/service.njk', { ...base, [key]: value });
    assert.ok(html.includes(expected), key); assert.ok(!graph(html).some(n => n['@type'] === 'FAQPage'), key);
  }
});

test('SEO intake redirects to its dedicated noindex confirmation with email and no acquisition button', () => {
  const intake = nodes(read('_site/seo-intake/index.html'));
  assert.equal(intake.find(n => n.name === 'input' && n.attribs.name === 'redirect').attribs.value, 'https://freelandme.com/seo-intake/confirmation/');
  const html = read('_site/seo-intake/confirmation/index.html'), all = nodes(html);
  const main = all.find(n => n.name === 'main');
  assert.match(textContent(main).replace(/\s+/g, ' '), /Your SEO intake was submitted\. Kevin will review the information\. Email him if you need to add anything\./);
  assert.ok(all.some(n => n.name === 'meta' && n.attribs.name === 'robots' && n.attribs.content === 'noindex, nofollow'));
  assert.ok(findAll(n => n.name === 'a' && n.attribs.href === 'mailto:kevin@freelandme.com', main.children).length);
  assert.equal(findAll(n => n.name === 'a' && n.attribs.href === '/growth-roadmap/', main.children).length, 0);
  assert.equal(all.filter(n => n.attribs.class?.split(' ').includes('button-primary')).length, 0);
  assert.doesNotMatch(read('_site/sitemap.xml'), /<loc>https:\/\/freelandme.com\/seo-intake\/confirmation\/<\/loc>/);
});

// Claude 11/19: the booking action leads on /book/ (the page's own audience has already applied); the not-applied route is a link directly under it, never a second primary button.
test('service closingHeading escapes copy and defaults unchanged', () => {
  for (const closingHeading of [undefined, '', null]) {
    const all = nodes(env.render('layouts/service.njk', { ...base, closingHeading }));
    const band = all.find(n => n.attribs.class?.includes('cta-band'));
    assert.equal(textContent(findAll(n => n.name === 'h2', band.children)[0]), 'Start with the work your numbers need.');
  }
  const all = nodes(env.render('layouts/service.njk', { ...base, closingHeading: 'Your <em>next</em> step & plan.' }));
  const band = all.find(n => n.attribs.class?.includes('cta-band'));
  const heading = findAll(n => n.name === 'h2', band.children)[0];
  assert.equal(textContent(heading), 'Your <em>next</em> step & plan.');
  assert.equal(findAll(n => n.name === 'em', heading.children).length, 0);
});

