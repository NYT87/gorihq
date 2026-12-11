// Pure rendering helpers for the public site. No filesystem access here, so tests can call them directly.
import { icon } from '@nyt87/icons';

export const REPO = 'https://github.com/NYT87/gori';
// Documentation lives with the code it describes: the core repository builds its own documentation site.
export const DOCS = 'https://nyt87.github.io/gori/';
export const SITE_URL = 'https://nyt87.github.io/gorihq/';
export const CONTACT = 'nyt87@proton.me';
export const COMPANY_URL = 'https://nyt87.github.io';

export const escapeHtml = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

// Icons come from the shared @nyt87/icons set (class ds-icon, stroke attributes included).
const ICON = {
  check: icon('check'),
  later: icon('clock'),
  copy: icon('copy'),
  arrow: icon('arrow-right'),
  plus: icon('plus'),
};
// The theme toggle carries both icons; client.js only shows the one for the current theme.
const THEME_ICONS = `${icon('sun').replace('<svg ', '<svg data-theme-icon="dark" ')}${icon('moon').replace('<svg ', '<svg data-theme-icon="light" hidden ')}`;
export { ICON };

const li = (key, text, kind = 'check') =>
  `<li${kind === 'later' ? ' class="later"' : ''}>${ICON[kind]}<span data-i18n="${key}">${text}</span></li>`;

/** The three plan cards, shared by the homepage and the pricing page. */
export function pricingCards(root) {
  return `<div class="plans">
  <article class="plan featured ds-card" aria-labelledby="plan-self">
    <div class="plan-top"><h3 id="plan-self" data-i18n="plan.self.t">Self-hosted</h3><span class="ds-badge ds-badge--ok"><span class="ds-badge__dot"></span><span data-i18n="st.ok">Available</span></span></div>
    <div class="price"><strong data-i18n="plan.self.price">Free</strong><span>Apache-2.0</span></div>
    <p data-i18n="plan.self.d">Everything in the repository, on your Cloudflare account or Docker host.</p>
    <ul>
      ${li('plan.self.f1', 'All tools and providers')}
      ${li('plan.self.f2', 'Docker or Cloudflare Workers')}
      ${li('plan.self.f3', 'No usage limits set by Gori')}
      ${li('plan.self.f4', 'No Gori account required')}
      ${li('plan.self.f5', 'Community support on GitHub')}
    </ul>
    <a class="ds-btn ds-btn--primary ds-btn--lg" href="${root}index.html#deploy" data-i18n="cta.selfhost">Self-host Gori</a>
  </article>
  <article class="plan ds-card" aria-labelledby="plan-cloud">
    <div class="plan-top"><h3 id="plan-cloud">Gori Cloud</h3><span class="ds-badge"><span class="ds-badge__dot"></span><span data-i18n="st.soon">Coming soon</span></span></div>
    <div class="price"><strong data-i18n="plan.cloud.price">TBA</strong><span data-i18n="plan.cloud.unit">pricing not set</span></div>
    <p data-i18n="plan.cloud.d">The same core, hosted and operated for you. Built from the open-source code.</p>
    <ul>
      ${li('plan.cloud.f1', 'Managed hosting and upgrades', 'later')}
      ${li('plan.cloud.f2', 'Dashboard in English and Korean', 'later')}
      ${li('plan.cloud.f3', 'Usage reporting and quotas', 'later')}
    </ul>
    <div class="notify">
      <p data-i18n="plan.cloud.notify">Email us to hear when Cloud opens.</p>
      <div class="notify-row">
        <a class="ds-btn ds-btn--ghost ds-btn--lg" href="mailto:${CONTACT}?subject=Gori%20Cloud%20waitlist" data-i18n="plan.cloud.email">Email us</a>
      </div>
    </div>
  </article>
  <article class="plan ds-card" aria-labelledby="plan-support">
    <div class="plan-top"><h3 id="plan-support" data-i18n="plan.sup.t">Support</h3></div>
    <div class="price"><strong data-i18n="plan.sup.price">Custom</strong><span data-i18n="plan.sup.unit">for teams</span></div>
    <p data-i18n="plan.sup.d">Help running Gori in production, or a connector your business depends on.</p>
    <ul>
      ${li('plan.sup.f1', 'Deployment and upgrade help')}
      ${li('plan.sup.f2', 'Custom Korean-service connectors')}
      ${li('plan.sup.f3', 'Support in English or Korean')}
    </ul>
    <a class="ds-btn ds-btn--secondary ds-btn--lg" href="mailto:${CONTACT}?subject=Gori%20support" data-i18n="plan.sup.email">Email us</a>
  </article>
</div>`;
}

// Integrations come from the released @gorihq/integrations package, so these lists are the real catalog.
// The design system has no brand marks and each provider's logo has its own usage rules: one generic icon each.
const INTEGRATION_ICON = {
  kakao_search: 'map-pin',
  dart: 'file-text',
  gmail: 'mail',
  youtube: 'play',
  instagram: 'layout-dashboard',
  kakao: 'send',
  naver: 'user',
  datagokr: 'database',
  nts: 'shield-check',
  law: 'book-open',
  ecos: 'activity',
  kis: 'layers',
  google_calendar: 'clock',
  google_drive: 'cloud',
  naverworks: 'inbox',
  cafe24: 'globe',
  solapi: 'phone',
  popbill: 'list',
};
// Integrations the site does not list. krx: its data licence forbids commercial use, so it is left out until that is decided.
const UNLISTED = new Set(['krx']);
export const listed = (integrations) =>
  integrations.filter((i) => !UNLISTED.has(i.id));
const integrationIcon = (id) =>
  `<span class="integration-icon" aria-hidden="true">${icon(INTEGRATION_ICON[id] ?? 'plug')}</span>`;
// The package carries its text in both languages; site.css shows the one that matches <html lang>.
const both = ({ en, ko }) =>
  `<span class="en-only">${escapeHtml(en)}</span><span class="ko-only" lang="ko">${escapeHtml(ko)}</span>`;
const firstSentence = (text) => text.split(/(?<=\.)\s/)[0];
const CONNECT = {
  oauth: { en: 'OAuth connection', ko: 'OAuth 연결' },
  own_key_only: { en: 'Your own API key', ko: '직접 발급한 API 키' },
  platform_key: { en: 'API key', ko: 'API 키' },
  keyless: { en: 'No key needed', ko: '키 불필요' },
};
const ACCESS = {
  read: { en: 'Read', ko: '읽기' },
  write: { en: 'Write', ko: '쓰기' },
};
const toolCount = (n) => both({ en: `${n} tools`, ko: `도구 ${n}개` });

/** Homepage: one row per integration, linking to its section on the integrations page. */
export function integrationList(integrations, root) {
  const rows = integrations.map(
    (
      i,
    ) => `<li><a class="integration-row ds-card" href="${root}integrations.html#${i.id}">
    ${integrationIcon(i.id)}
    <span class="integration-text"><strong>${both(i.name)}</strong><span>${both({ en: firstSentence(i.description.en), ko: firstSentence(i.description.ko) })}</span></span>
    <span class="integration-count">${toolCount(i.tools.length)}</span>
  </a></li>`,
  );
  return `<ul class="integration-list">\n${rows.join('\n')}\n</ul>`;
}

/** Integrations page: every integration with every tool (and trigger) it ships. */
export function integrationSections(integrations) {
  const row = (id, text, badge) =>
    `<li class="tool-row"><code>${escapeHtml(id)}</code><span>${both(text)}</span>${badge}</li>`;
  return integrations
    .map((i) => {
      const tools = i.tools.map((t) =>
        row(
          t.id,
          { en: t.summary, ko: t.description },
          `<span class="ds-badge${t.access === 'write' ? ' ds-badge--accent' : ''}"><span class="ds-badge__dot"></span>${both(ACCESS[t.access] ?? ACCESS.read)}</span>`,
        ),
      );
      const triggers = (i.triggers ?? []).map((t) =>
        row(
          t.id,
          {
            en: 'Trigger: sends each new item to your webhook.',
            ko: '트리거: 새 항목을 웹훅으로 보냅니다.',
          },
          `<span class="ds-badge"><span class="ds-badge__dot"></span>${both({ en: 'Trigger', ko: '트리거' })}</span>`,
        ),
      );
      return `<section id="${i.id}" class="integration" aria-labelledby="int-${i.id}">
  <div class="ds-container">
    <div class="integration-head">
      ${integrationIcon(i.id)}
      <div class="head">
        <h2 class="ds-section__title" id="int-${i.id}">${both(i.name)}</h2>
        <p class="lede">${both(i.description)}</p>
        <p class="integration-meta"><span class="ds-badge"><span class="ds-badge__dot"></span>${both(CONNECT[i.kind] ?? CONNECT.platform_key)}</span><span>${toolCount(i.tools.length)}</span></p>
      </div>
    </div>
    <ul class="tool-list">
${[...tools, ...triggers].join('\n')}
    </ul>
  </div>
</section>`;
    })
    .join('\n\n');
}

// Links that leave the site (the documentation) are absolute; the rest are relative to the site root.
const to = (root, href) => (href.startsWith('https:') ? href : root + href);

function footer(root) {
  const link = (href, key, label) =>
    `<a class="ds-footer__link" href="${to(root, href)}" data-i18n="${key}">${label}</a>`;
  const legal = [
    ['privacy.html', 'nav.privacy', 'Privacy'],
    ['terms.html', 'nav.terms', 'Terms'],
    ['refunds.html', 'nav.refunds', 'Refunds'],
    ['cloud-privacy.html', 'nav.cloudPrivacy', 'Cloud privacy'],
  ];
  const credit = `<p class="ds-footer__credit">© 2026 Gori from <a class="ds-footer__link ds-footer__link--inline" href="${COMPANY_URL}">nyt87</a></p>`;
  const mark = `<span class="ds-brand__mark" aria-hidden="true"><img src="${root}assets/favicon.svg" alt="" width="28" height="28"></span>`;
  const col = (id, key, title, links) =>
    `<nav class="ds-footer__col" aria-labelledby="footer-${id}"><h2 class="ds-footer__heading" id="footer-${id}" data-i18n="${key}">${title}</h2><ul>${links.map((l) => `<li>${link(...l)}</li>`).join('')}</ul></nav>`;
  return `<footer class="ds-footer">
  <div class="ds-container">
    <div class="ds-footer__top">
      <div class="ds-footer__brand"><a class="ds-brand" href="${root}index.html">${mark}<span class="ds-brand__name">Gori <span class="ko" lang="ko">고리</span></span></a></div>
      <div class="ds-footer__links">
        ${col('product', 'footer.product', 'Product', [
          ['agents.html', 'nav.agents', 'Agents'],
          ['integrations.html', 'nav.integrations', 'Integrations'],
          ['index.html#how', 'nav.how', 'How it works'],
          ['pricing.html', 'nav.pricing', 'Pricing'],
          [DOCS, 'nav.docs', 'Documentation'],
        ])}
        ${col('legal', 'footer.legal', 'Legal', legal)}
      </div>
    </div>
    <div class="ds-footer__bottom">${credit}</div>
  </div>
</footer>`;
}

/** Full HTML document around a page body. `root` is the relative path back to the site root ('' or '../'). */
export function layout({ title, description, root, page, body, path }) {
  const nav =
    [
      ['agents.html', 'nav.agents', 'Agents', 'agents'],
      ['integrations.html', 'nav.integrations', 'Integrations', 'integrations'],
      ['index.html#how', 'nav.how', 'How it works', null],
      ['pricing.html', 'nav.pricing', 'Pricing', 'pricing'],
      [DOCS, 'nav.docs', 'Documentation', null],
    ]
      .map(
        ([href, key, label, id]) =>
          `<a class="ds-header__link" href="${to(root, href)}" data-i18n="${key}"${page === id ? ' aria-current="page"' : ''}>${label}</a>`,
      )
      .join('') + `<a class="ds-header__link" href="${REPO}">GitHub</a>`;
  const fullTitle =
    page === 'home'
      ? 'Gori — Korean services, connected to your agents'
      : `${title} · Gori`;
  return `<!doctype html>
<html lang="en" data-accent="gori">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${escapeHtml(fullTitle)}</title>
<meta name="description" content="${escapeHtml(description)}">
<link rel="canonical" href="${SITE_URL}${path}">
<meta property="og:type" content="website">
<meta property="og:title" content="${escapeHtml(fullTitle)}">
<meta property="og:description" content="${escapeHtml(description)}">
<meta property="og:url" content="${SITE_URL}${path}">
<meta property="og:image" content="${SITE_URL}assets/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Gori 고리 — Korean services, connected to your agents.">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${root}assets/favicon.svg" type="image/svg+xml">
<script>try{var t=localStorage.getItem('gori-theme'),d=document.documentElement;if(t)d.dataset.theme=t;else if(!matchMedia('(prefers-color-scheme: light)').matches&&!matchMedia('(prefers-color-scheme: dark)').matches)d.dataset.theme='dark';var l=localStorage.getItem('gori-lang');if(l==='ko')document.documentElement.lang='ko'}catch(e){}</script>
<link rel="stylesheet" href="${root}assets/fonts.css">
<link rel="stylesheet" href="${root}assets/tokens.css">
<link rel="stylesheet" href="${root}assets/ds.css">
<link rel="stylesheet" href="${root}assets/gori-theme.css">
<link rel="stylesheet" href="${root}assets/site.css">
</head>
<body class="page-${page}">
<a class="ds-skip" href="#main" data-i18n="skip">Skip to content</a>
<header class="ds-header ds-header--sticky">
  <div class="ds-container ds-header__bar">
    <a class="ds-brand" href="${root}index.html" aria-label="Gori home"><span class="ds-brand__name">Gori <span class="ko" lang="ko">고리</span></span></a>
    <nav class="ds-header__nav" aria-label="Primary">${nav}</nav>
    <div class="ds-header__actions">
      <div class="ds-seg ds-seg--sm lang" role="radiogroup" aria-label="Language">
        <label class="ds-seg__item"><input type="radio" name="lang" value="en" data-lang="en" checked><span>EN</span></label>
        <label class="ds-seg__item"><input type="radio" name="lang" value="ko" data-lang="ko"><span lang="ko">한국어</span></label>
      </div>
      <button class="ds-btn ds-btn--ghost ds-btn--icon-only ds-btn--md" type="button" id="theme-toggle" aria-label="Switch theme">${THEME_ICONS}</button>
      <button class="ds-header__menu" type="button" aria-expanded="false" aria-controls="nav-panel" aria-label="Open navigation menu" data-label-open="Open navigation menu" data-label-close="Close navigation menu"><span class="ds-header__burger" aria-hidden="true"></span></button>
    </div>
  </div>
  <nav id="nav-panel" class="ds-header__panel" aria-label="Primary (menu)" hidden><div class="ds-container">${nav}</div></nav>
</header>
<main id="main">
${body}
</main>
${footer(root)}
<div class="ds-sr-only" id="announce" role="status" aria-live="polite"></div>
<script type="module" src="${root}assets/menu.js"></script>
<script src="${root}assets/client.js" defer></script>
</body>
</html>
`;
}
