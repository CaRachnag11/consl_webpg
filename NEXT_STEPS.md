# Next steps

## Verification gate

- [x] `npm install` in `portfolio/`
- [x] `npm run lint` (oxlint): 0 warnings, 0 errors
- [x] `npm run build`: passes
- [x] `/health` renders `{"status":"ok"}`
- [x] `/privacy`, `/terms` and the 404 page render
- [x] Contact form shows inline errors for missing name, email and service, and focuses the first invalid field
- [x] No horizontal overflow at 390px; mobile menu opens and closes (Escape also closes it)
- [x] `.env.example` matches the keys read in `src/lib/env.js` (`VITE_FORM_ENDPOINT`, `VITE_SITE_URL`)
- [ ] No automated test runner is set up yet

## For you to fill in

- Every `{{ }}` placeholder in `src/lib/content.js`: stats, testimonials, fees, phone, email, address, ICAI membership no. and FRN
- The sample firm and CA name (`Mehra & Associates`, `CA Rohan Mehra`) and city, in `content.js` and `index.html`
- Optional `VITE_FORM_ENDPOINT` in `.env` for the contact form
- Check the content against ICAI rules on advertising and websites for members, especially testimonials, client counts and the free consultation offer
- Have the privacy policy and terms reviewed
- Export `public/og-image.svg` to PNG for social platforms that do not accept SVG

## Run locally

```bash
cd portfolio
npm install
npm run dev
```
