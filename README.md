# gorihq

The public website for Gori and Gori Cloud: homepage, agents page, integrations, pricing, and the legal pages (website privacy, terms of
service, refund policy, Gori Cloud privacy policy). Static HTML, published at https://nyt87.github.io/gorihq/.

There is no documentation here. It lives with the code it describes, in NYT87/gori, which publishes it at https://nyt87.github.io/gori/,
and this site links to it.

## Development

Node.js 24 or later.

```sh
npm ci
npm test
npm run lint
npm run format:check
npm run build
python3 -m http.server 8080 --directory _site
```

Open http://localhost:8080. The generated site is in `_site/`, which is not committed.

## Deployment

A push to `main` builds, tests and deploys through GitHub Actions (`.github/workflows/pages.yml`). Repository Settings → Pages →
Source must be **GitHub Actions**. When the hosting address changes, update `SITE_URL` in `src/render.js` and the absolute
`/gorihq/` links of the 404 page in `src/build.js`.

## Content

- `src/pages/`: one HTML body per page. English is in the HTML.
- `src/client.js`: the Korean strings, keyed by `data-i18n`, and the language and theme controls. English and Korean change
  together; on the legal pages a test checks that every string has a Korean one with the same links and numbers.
- `src/render.js`: the shared layout, header, footer and the plan cards.
- Integrations (the homepage list and `integrations.html`) are generated from the `@gorihq/integrations` package pinned in
  `package.json`: names, descriptions and tools, in both languages. To show a new release's integrations, bump that version.
- `src/site.css`: layout and the parts that are Gori's own. Everything else comes from `@nyt87/tokens` and `@nyt87/ui`.

Rules the tests enforce:

- **No third-party requests.** Fonts, styles and scripts are served from this site, as the privacy page promises.
- **No invented details.** No prices, and no seller details, until they exist.
- **The legal pages say what the service does.** The Gori Cloud privacy policy names every Google permission the service can
  ask for and what is stored. When the service changes what it collects, keeps or asks for, change that page in the same step.
