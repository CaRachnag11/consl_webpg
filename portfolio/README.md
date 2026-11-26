# CA firm landing page

A single page site for a practising Chartered Accountant, built with Vite and React.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run lint
npm run build
```

## Customise

| What | Where |
| --- | --- |
| Firm name, CA name, phone, email, address, hours | `src/lib/content.js` → `firm` |
| Hero headline, services, steps, FAQ, testimonials, stats | `src/lib/content.js` |
| Accent colour and all design tokens | `src/styles/tokens.css` (`--accent`) |
| Section order | `src/pages/Home.jsx` |
| Page title, description and social tags | `index.html` and `meta` in `content.js` |
| Favicon and social image | `public/favicon.svg`, `public/og-image.svg` |

Values wrapped in `{{ }}` are facts only the firm can supply (years, client counts, testimonials, ICAI membership and FRN numbers). Replace them before publishing.

## Contact form

Copy `.env.example` to `.env` and set `VITE_FORM_ENDPOINT` to an https form service (Formspree, Getform, your own API). Without it, the form opens the visitor's email app addressed to `firm.email`.

## Routes

`/` home · `/privacy` · `/terms` · `/health` returns `{"status":"ok"}` · anything else shows the 404 page.

When deploying, configure the host to serve `index.html` for unknown paths (SPA fallback) so these routes work on refresh.
