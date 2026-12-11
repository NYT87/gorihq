import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineTheme } from '@nyt87/tokens/theme';
import { gori } from '@nyt87/tokens/themes';
import all from '@gorihq/integrations';
import {
  DOCS,
  REPO,
  integrationList,
  integrationSections,
  listed,
  layout,
  pricingCards,
} from '../src/render.js';
import { build } from '../src/build.js';

test('pricing never shows an invented price for Cloud', () => {
  const html = pricingCards('');
  assert.match(html, />Free</);
  assert.match(html, />TBA</);
  assert.doesNotMatch(html, /[$₩€]\s?\d/);
});

test('layout escapes metadata and points og:image at the published banner', () => {
  const html = layout({
    title: 'A <b>',
    description: 'x "y"',
    root: '',
    page: 'pricing',
    body: '',
    path: 'pricing.html',
  });
  assert.match(html, /<title>A &lt;b&gt; · Gori<\/title>/);
  assert.match(html, /content="x &quot;y&quot;"/);
  assert.match(
    html,
    /og:image" content="https:\/\/nyt87\.github\.io\/gorihq\/assets\/og-image\.png"/,
  );
  assert.match(html, /aria-current="page">Pricing</);
});

test('build writes the public pages, no documentation, and no stale licence or private-preview text', async () => {
  const out = await mkdtemp(join(tmpdir(), 'gorihq-'));
  try {
    const { pages } = await build(out);
    assert.deepEqual([...pages].sort(), [
      '404.html',
      'agents.html',
      'cloud-privacy.html',
      'index.html',
      'integrations.html',
      'pricing.html',
      'privacy.html',
      'refunds.html',
      'terms.html',
    ]);
    assert.equal(
      existsSync(join(out, 'docs')),
      false,
      'documentation is served from the core repository',
    );
    for (const asset of [
      'site.css',
      'client.js',
      'og-image.png',
      'favicon.svg',
      'tokens.css',
      'ds.css',
      'menu.js',
      'gori-theme.css',
    ])
      await stat(join(out, 'assets', asset));
    await stat(join(out, '.nojekyll'));
    for (const page of pages) {
      const html = await readFile(join(out, page), 'utf8');
      assert.doesNotMatch(
        html,
        /\{\{[^}]+\}\}/,
        `${page}: unreplaced template placeholder`,
      );
      assert.doesNotMatch(
        html,
        /AGPL|private development|gori-site/,
        `${page}: text from before the split`,
      );
      assert.doesNotMatch(
        html,
        /href="[^"]*docs\/[^"]*\.html/,
        `${page}: links a documentation page this site no longer has`,
      );
      assert.ok(
        html.includes(`href="${DOCS}"`),
        `${page}: no link to the documentation`,
      );
    }
    const home = await readFile(join(out, 'index.html'), 'utf8');
    assert.match(home, /class="plans"/);
    assert.match(home, /class="brand-banner"/);
    assert.match(
      home,
      /id="agents"/,
      'homepage has the Built for agents section',
    );
    assert.match(home, /id="deploy"/);
    assert.match(home, /Open source · Apache-2\.0/);
    assert.ok(
      home.includes(`href="${DOCS}deployment.html"`),
      'the deploy guide is the core one',
    );
    assert.ok(home.includes(`git clone ${REPO}.git`));
    const agents = await readFile(join(out, 'agents.html'), 'utf8');
    assert.match(agents, /claude-opus-5-5/);
    assert.ok(
      agents.includes(`href="${DOCS}agents.html#tool-calling-over-http"`),
    );
    assert.match(
      await readFile(join(out, 'pricing.html'), 'utf8'),
      /Apache-2\.0/,
    );
    const theme = await readFile(join(out, 'assets/gori-theme.css'), 'utf8');
    assert.equal(
      theme,
      await readFile(
        fileURLToPath(import.meta.resolve('@nyt87/tokens/themes/gori.css')),
        'utf8',
      ),
      'the site ships the shared Gori theme file as is',
    );
    assert.match(theme, /:root\[data-accent='gori'\]/);
    assert.match(theme, /--bg: #020617/);
    assert.doesNotMatch(
      theme,
      /--accent:|--on-accent:|--link:/,
      'the accent family comes from the design system',
    );
  } finally {
    await rm(out, { recursive: true, force: true });
  }
});

test('the Gori theme meets WCAG contrast in light and dark', () => {
  assert.deepEqual(defineTheme(gori).failures, []);
});

test('the theme has one source: the site keeps no copy of its values', () => {
  assert.equal(existsSync(new URL('../src/theme.js', import.meta.url)), false);
});

test('layout uses the shared header and footer with a working menu and no leftover custom nav', () => {
  const html = layout({
    title: 'T',
    description: 'd',
    root: '',
    page: 'home',
    body: '',
    path: '',
  });
  assert.match(html, /<html lang="en" data-accent="gori">/);
  assert.match(html, /<header class="ds-header ds-header--sticky">/);
  assert.match(html, /<footer class="ds-footer">/);
  assert.match(html, /<script type="module" src="assets\/menu\.js">/);
  // The menu button points at a panel that exists, and the panel repeats the links.
  assert.match(html, /aria-controls="nav-panel"/);
  assert.match(
    html,
    /<nav id="nav-panel" class="ds-header__panel"[^>]*hidden>/,
  );
  assert.equal(
    (html.match(/class="ds-header__link"/g) ?? []).length,
    12,
    'six links in the bar and six in the menu panel',
  );
  assert.doesNotMatch(
    html,
    /class="nav"|class="nav-mobile"|class="wordmark"|class="btn /,
  );
  // Language and theme controls keep the ids and attributes client.js relies on.
  assert.match(html, /id="theme-toggle"/);
  assert.match(html, /data-lang="ko"/);
});

test('buttons on every page use the shared classes', async () => {
  const out = await mkdtemp(join(tmpdir(), 'gori-site-'));
  try {
    await build(out);
    for (const f of ['index.html', 'pricing.html', 'agents.html', '404.html']) {
      const html = await readFile(join(out, f), 'utf8');
      assert.doesNotMatch(
        html,
        /class="btn[ "]/,
        `${f} still has a custom .btn`,
      );
      assert.match(html, /class="ds-btn ds-btn--/, `${f} has no shared button`);
    }
  } finally {
    await rm(out, { recursive: true, force: true });
  }
});

test('links are not underlined anywhere in the stylesheet', async () => {
  const css = await readFile(
    new URL('../src/site.css', import.meta.url),
    'utf8',
  );
  assert.match(css, /\ba \{ color: inherit; text-decoration: none; \}/);
  assert.doesNotMatch(css, /text-decoration:\s*underline/);
  // The header marks the current page with a background, not an underline.
  assert.match(
    css,
    /\.ds-header__link\[aria-current='page'\] \{[^}]*background: var\(--bg-sunken\); text-decoration: none;/,
  );
});

test('pages get the footer with link columns, the documentation link leaves the site, and there is no email link', () => {
  const cut = (html) =>
    html.slice(html.indexOf('<footer'), html.indexOf('</footer>'));
  const site = cut(
    layout({
      title: 'T',
      description: 'd',
      root: '',
      page: 'home',
      body: '',
      path: '',
    }),
  );
  assert.match(site, /class="ds-footer__links"/);
  assert.match(
    site,
    /<h2 class="ds-footer__heading" id="footer-legal" data-i18n="footer.legal">Legal<\/h2>/,
  );
  for (const f of ['privacy', 'terms', 'refunds', 'cloud-privacy'])
    assert.match(site, new RegExp(`href="${f}\\.html"`));
  assert.match(
    site,
    /<p class="ds-footer__credit">© 2026 Gori from <a [^>]*href="https:\/\/nyt87\.github\.io"[^>]*>nyt87<\/a><\/p>/,
  );
  assert.ok(site.includes(`href="${DOCS}"`));
  assert.doesNotMatch(site, /mailto:|Coming soon/);
});

test('the support plan offers an Email us button instead of showing the address', () => {
  const html = pricingCards('');
  const support = html.slice(html.indexOf('id="plan-support"'));
  assert.match(
    support,
    /<a class="ds-btn ds-btn--secondary ds-btn--lg" href="mailto:[^"]+\?subject=Gori%20support"[^>]*>Email us<\/a>/,
  );
  assert.doesNotMatch(
    support,
    />nyt87@proton\.me</,
    'the address is not displayed',
  );
  assert.doesNotMatch(
    html,
    /contact-addr|Copy email address/,
    'no copy-the-address control',
  );
});

// Icons come from @nyt87/icons: no hand-written paths in the site's own code.
import { icon } from '@nyt87/icons';
import { ICON } from '../src/render.js';

test('the site icons are the shared @nyt87/icons ones', () => {
  assert.equal(ICON.check, icon('check'));
  assert.equal(ICON.later, icon('clock'));
  assert.equal(ICON.copy, icon('copy'));
  assert.equal(ICON.arrow, icon('arrow-right'));
  assert.equal(ICON.plus, icon('plus'));
  assert.match(ICON.check, /class="ds-icon"/);
});

test('the theme toggle ships both icons from the package and the script only toggles them', async () => {
  const html = layout({
    title: 'T',
    description: 'd',
    root: '',
    page: 'home',
    body: '',
    path: '',
  });
  const button = html.match(
    /<button[^>]*id="theme-toggle"[\s\S]*?<\/button>/,
  )[0];
  assert.ok(
    button.includes('data-theme-icon="dark"') &&
      button.includes('data-theme-icon="light"'),
    'each icon says which theme shows it',
  );
  assert.equal((button.match(/<svg/g) ?? []).length, 2);
  assert.ok(
    button.includes(icon('sun').match(/<path[^>]*>|<circle[^>]*>/)[0]),
    'the sun artwork is the package one',
  );
  assert.ok(
    button.includes(icon('moon').match(/<path[^>]*>/)[0]),
    'the moon artwork is the package one',
  );
  const client = await readFile(
    new URL('../src/client.js', import.meta.url),
    'utf8',
  );
  assert.doesNotMatch(
    client,
    /M12 2v2M12 20v2|M12 3a6 6 0 0 0 9 9/,
    'client.js carries no icon artwork',
  );
  // SVG elements have no `hidden` property (only HTML elements do), so assigning it silently does nothing.
  assert.match(client, /svg\.toggleAttribute\(\s*'hidden'/);
  assert.doesNotMatch(client, /svg\.hidden\s*=/);
});

test('pages make no third-party requests, and the self-hosted fonts ship with their licences', async () => {
  const out = await mkdtemp(join(tmpdir(), 'gori-site-'));
  try {
    const { pages } = await build(out);
    assert.ok(pages.includes('privacy.html'));
    for (const page of pages) {
      const html = await readFile(join(out, page), 'utf8');
      // Only links (<a href>) may leave the site; nothing the browser loads on its own.
      const loads = [
        ...html.matchAll(
          /<(?:link|script|img)\b[^>]*(?:href|src)="(https?:\/\/[^"]+)"[^>]*>/g,
        ),
      ]
        .filter((m) => !m[0].includes('rel="canonical"'))
        .map((m) => m[1]);
      assert.deepEqual(loads, [], `${page} loads ${loads.join(', ')}`);
      assert.match(
        html,
        /href="[^"]*privacy\.html"/,
        `${page} has no privacy link`,
      );
      assert.match(
        html,
        /href="[^"]*terms\.html"/,
        `${page} has no terms link`,
      );
      assert.match(
        html,
        /href="[^"]*refunds\.html"/,
        `${page} has no refunds link`,
      );
      assert.match(
        html,
        /href="[^"]*cloud-privacy\.html"/,
        `${page} has no cloud privacy link`,
      );
    }
    const css = await readFile(join(out, 'assets/fonts.css'), 'utf8');
    const files = [...css.matchAll(/url\(fonts\/([^)]+)\)/g)].map((m) => m[1]);
    assert.ok(files.length > 0);
    for (const file of files) await stat(join(out, 'assets/fonts', file));
    assert.doesNotMatch(css, /\.woff\)/);
    for (const licence of [
      'ibm-plex-sans.txt',
      'ibm-plex-sans-kr.txt',
      'jetbrains-mono.txt',
      'icons-third-party.md',
      'nyt87-design-system.txt',
    ])
      await stat(join(out, 'assets/licenses', licence));
  } finally {
    await rm(out, { recursive: true, force: true });
  }
});

// Legal pages: every English string has a Korean one that keeps its links and numbers.
// The regexes below assume no nested same-name element inside a data-i18n element and no duplicate KO keys.
const LEGAL_PAGES = ['privacy', 'terms', 'refunds', 'cloud-privacy'];
const pageStrings = async (page) => {
  const html = await readFile(
    new URL(`../src/pages/${page}.html`, import.meta.url),
    'utf8',
  );
  return [
    ...html.matchAll(/<(\w+)[^>]*data-i18n="([^"]+)"[^>]*>([\s\S]*?)<\/\1>/g),
  ].map(([, , key, en]) => ({ key, en }));
};
const koString = (client, key) =>
  client.match(
    new RegExp(`'${key.replace(/\./g, '\\.')}':\\s*'((?:[^'\\\\]|\\\\.)*)'`),
  )?.[1];
const clientText = () =>
  readFile(new URL('../src/client.js', import.meta.url), 'utf8');

test('every data-i18n key on the legal pages has a Korean string', async () => {
  const client = await clientText();
  for (const page of LEGAL_PAGES) {
    for (const { key } of await pageStrings(page))
      assert.ok(
        koString(client, key) !== undefined,
        `${page}: ${key} has no Korean string`,
      );
  }
});

test('the Korean legal strings keep every link of the English', async () => {
  const client = await clientText();
  const hrefs = (text) =>
    [...text.matchAll(/href="([^"]*)"/g)].map((m) => m[1]);
  for (const page of LEGAL_PAGES) {
    for (const { key, en } of await pageStrings(page)) {
      const ko = koString(client, key);
      if (ko !== undefined)
        assert.deepEqual(hrefs(ko), hrefs(en), `${page}: ${key}`);
    }
  }
});

test('the terms say what applies during the preview and invent no seller details', async () => {
  const out = await mkdtemp(join(tmpdir(), 'gori-site-'));
  try {
    await build(out);
    const html = await readFile(join(out, 'terms.html'), 'utf8');
    for (const text of [
      'These terms apply to preview use now',
      'take effect when paid plans open',
      'nothing is sold',
      'To be published before Gori Cloud opens',
      'nyt87@proton.me',
      'href="refunds.html"',
      'href="https://www.apache.org/licenses/LICENSE-2.0"',
    ])
      assert.ok(html.includes(text), text);
    assert.doesNotMatch(
      html,
      /\d{3}-\d{2}-\d{5}/,
      'no registration-number shape',
    );
    assert.doesNotMatch(html, /₩|\$\d|KRW/, 'no price');
  } finally {
    await rm(out, { recursive: true, force: true });
  }
});

test('privacy and pricing point at the terms instead of promising them', async () => {
  const privacy = await readFile(
    new URL('../src/pages/privacy.html', import.meta.url),
    'utf8',
  );
  const pricing = await readFile(
    new URL('../src/pages/pricing.html', import.meta.url),
    'utf8',
  );
  assert.ok(privacy.includes('href="terms.html"'));
  assert.ok(!privacy.includes('will publish its own privacy policy and terms'));
  assert.ok(pricing.includes('href="terms.html"'));
  assert.ok(!pricing.includes('Service terms TBA'));
});

test('the refund policy states the statutory numbers and links to the terms', async () => {
  const out = await mkdtemp(join(tmpdir(), 'gori-site-'));
  try {
    await build(out);
    const html = await readFile(join(out, 'refunds.html'), 'utf8');
    for (const text of [
      'take effect when Gori Cloud opens',
      '7 days',
      '10%',
      '3 business days',
      'href="terms.html"',
    ])
      assert.ok(html.includes(text), text);
    assert.doesNotMatch(html, /₩|\$\d|KRW/, 'no price');
  } finally {
    await rm(out, { recursive: true, force: true });
  }
});

test('the Korean legal strings carry exactly the numbers of the English', async () => {
  const client = await clientText();
  // 제3자 ("third party") is a legal term, not a number.
  const numbers = (text) =>
    (
      text
        .replace(/<[^>]*>/g, '')
        .replaceAll('제3자', '')
        .match(/\d+%?/g) ?? []
    ).sort();
  for (const page of LEGAL_PAGES) {
    for (const { key, en } of await pageStrings(page)) {
      if (key.endsWith('.updated')) continue; // dates are written differently in each language
      assert.deepEqual(
        numbers(koString(client, key) ?? ''),
        numbers(en),
        `${page}: ${key}`,
      );
    }
  }
});

test('the 7-day right survives use, the refund clock runs from receipt, and asking has no conditions', async () => {
  const html = await readFile(
    new URL('../src/pages/refunds.html', import.meta.url),
    'utf8',
  );
  const client = await clientText();
  assert.ok(html.includes('refund the unused part of the plan with no fee'));
  assert.ok(
    html.includes('of receiving your cancellation') &&
      !html.includes('accepting your cancellation'),
  );
  assert.ok(
    html.includes('the days left in the year') &&
      !html.includes('full months left'),
  );
  assert.ok(!html.includes('from the address on your account'));
  assert.ok(koString(client, 'refunds.week.t').includes('청약철회'));
});

test('the gross-negligence carve-out covers every exclusion, and a worse change refunds in full', async () => {
  const html = await readFile(
    new URL('../src/pages/terms.html', import.meta.url),
    'utf8',
  );
  const liability = html.match(/data-i18n="terms\.liability\.d">([^<]*)</)[1];
  assert.ok(
    liability.indexOf('Neither the limit nor these exclusions apply') >
      liability.indexOf('We are not liable'),
  );
  assert.ok(html.includes('get a full refund of the unused part of your plan'));
});

test('the cloud privacy policy applies to the preview, states Limited Use and the Google permissions, and invents nothing', async () => {
  const out = await mkdtemp(join(tmpdir(), 'gori-site-'));
  try {
    await build(out);
    const html = await readFile(join(out, 'cloud-privacy.html'), 'utf8');
    for (const text of [
      'This policy applies now to everyone who uses the preview',
      'We use Gmail, YouTube, Google Calendar and Google Drive data only to run the Gmail, YouTube, Google Calendar and Google Drive tools you call',
      // Every Google permission core can ask for (core packages/integrations/src/google.js) is named.
      ...[
        'openid',
        'email',
        'gmail.readonly',
        'gmail.send',
        'gmail.compose',
        'gmail.modify',
        'gmail.labels',
        'youtube.readonly',
        'youtube.force-ssl',
        'calendar.readonly',
        'calendar.events',
        'drive.readonly',
        'drive.file',
      ].map((scope) => `<code>${scope}</code>`),
      'a write that waits for approval keeps its arguments, encrypted',
      'one cookie that scripts cannot read',
      'adheres to the <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>, including the Limited Use requirements',
      'To be published before Gori Cloud opens',
      'nyt87@proton.me',
      'Cloudflare, Inc.',
      'https://www.cloudflare.com/privacypolicy/',
      'never stored',
      '1833-6972',
    ])
      assert.ok(html.includes(text), text);
    assert.doesNotMatch(
      html,
      /stored in Korea|kept in Korea|email content is stored/i,
    );
  } finally {
    await rm(out, { recursive: true, force: true });
  }
});

test('terms and website privacy point at the cloud privacy policy', async () => {
  for (const page of ['terms', 'privacy']) {
    const html = await readFile(
      new URL(`../src/pages/${page}.html`, import.meta.url),
      'utf8',
    );
    assert.ok(html.includes('href="cloud-privacy.html"'), page);
  }
});

test('the cloud privacy policy names refresh tokens, a legal basis, the transfer contact and where tool data goes', async () => {
  const html = await readFile(
    new URL('../src/pages/cloud-privacy.html', import.meta.url),
    'utf8',
  );
  const client = await clientText();
  for (const text of [
    'access and refresh tokens',
    'Support emails and complaint records',
    'needed to provide the service you signed up for',
    'privacyquestions@cloudflare.com',
    '101 Townsend St',
    'sends your arguments to that provider',
    'Clearing it signs you out',
    'legal representative',
    'When a retention period ends',
  ])
    assert.ok(html.includes(text), text);
  for (const label of [
    'Privacy officer',
    'Payment processing',
    'Email delivery',
  ]) {
    assert.match(
      html,
      new RegExp(
        `${label}</dt><dd[^>]*>To be published before Gori Cloud opens</dd>`,
      ),
      label,
    );
  }
  for (const [key, text] of [
    ['cprivacy.collect.4', '갱신 토큰'],
    ['cprivacy.collect.8', '문의 이메일'],
    ['cprivacy.keep.r2.a', '계정 이메일 주소'],
    ['cprivacy.collect.basis', '계약 이행'],
    ['cprivacy.rights.d', '대리인'],
  ])
    assert.ok((koString(client, key) ?? '').includes(text), key);
});

test('the Cloud plan asks for an email and has no Watch on GitHub button', () => {
  const html = pricingCards('');
  const cloud = html.slice(
    html.indexOf('id="plan-cloud"'),
    html.indexOf('id="plan-support"'),
  );
  assert.doesNotMatch(cloud, /Watch|github\.com/);
  assert.match(cloud, /mailto:[^"]+\?subject=Gori%20Cloud%20waitlist/);
});

test('an unlisted integration is on no page', async () => {
  assert.deepEqual(
    listed([{ id: 'krx' }, { id: 'dart' }]).map((i) => i.id),
    ['dart'],
  );
  const out = await mkdtemp(join(tmpdir(), 'gori-site-'));
  try {
    await build(out);
    for (const page of ['index.html', 'integrations.html'])
      // Its section, its link and its tool ids; another integration may still name the exchange in a description.
      assert.doesNotMatch(
        await readFile(join(out, page), 'utf8'),
        /id="krx"|#krx"|<code>krx\./,
      );
  } finally {
    await rm(out, { recursive: true, force: true });
  }
});

test('the homepage lists each integration once, and the integrations page lists every tool it ships', () => {
  const integrations = listed(all);
  const list = integrationList(integrations, '');
  const page = integrationSections(integrations);
  assert.ok(integrations.length > 0);
  for (const i of integrations) {
    assert.equal(
      list.split(`href="integrations.html#${i.id}"`).length,
      2,
      `${i.id} is on the homepage once`,
    );
    assert.ok(page.includes(`<section id="${i.id}"`), `${i.id} has a section`);
    assert.ok(
      list.includes(i.name.ko) && page.includes(i.name.ko),
      `${i.id} has its Korean name`,
    );
    for (const t of [...i.tools, ...(i.triggers ?? [])])
      assert.ok(page.includes(`<code>${t.id}</code>`), `${t.id} is listed`);
  }
  assert.doesNotMatch(list, /<code>/, 'the homepage shows no tool ids');
  assert.doesNotMatch(
    page,
    /<span class="(?:en|ko)-only"[^>]*><\/span>/,
    'no empty text',
  );
});
