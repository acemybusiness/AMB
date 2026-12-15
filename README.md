# Ace My Business Marketplace

Public preview with an interactive Pick A Square demo. The watermarked demo saves practice boards in the current browser. Standard is $9.99 monthly or $67 prepaid yearly. Personalized includes a name and two colors for $19 monthly or $99 prepaid yearly. Annual automatic renewal is optional. There is no checkout, payment processing, account system or online board sharing here.

## Preview and publish

Serve the public directory over HTTP. For example, run `python3 -m http.server 8000 --directory public` and open http://localhost:8000/.

Connect a static host to the main branch and publish only `public/`. Netlify reads the included configuration. Keep the domain on the current host until the preview has been reviewed.

## Updating listings

Review the changes to `public/catalog.json` before merging. Use only public descriptions, features and artwork. The build runs `node check.mjs` and rejects invalid records and missing artwork. Pick A Square has a demo. Mind Your Picks Football v4.8.3 and Basketball v1.4.3 have authorized full browser previews at `public/football/` and `public/basketball/`. These have no shared account or billing; each visitor keeps their own browser records. Setting its demo_enabled field to false removes the demo links. To take the demo itself offline, remove its files from hosting as well.

Do not include secrets, internal controls, customer information or personal picks in this repository. MYP public sports snapshots are included; private device picks are not. Personal backups belong outside this repository.

GitHub Pages currently publishes the repository root, so the marketplace is `/AMB/public/` and app links are relative. Netlify publishing `public/` also works. This update does not alter DNS or the local D2 owner control center. Export backups from the old app and restore them after moving to this hosted address.

The hosted MYP files reproduce the approved standalone builds with a relative AMB return link. Keep the source app storage namespaces and forecast logic intact on updates. ESPN score/injury/roster feeds, Open-Meteo weather and Google Fonts are allowlisted in Netlify headers. Feed availability still depends on provider access.

Football’s large season snapshot is loaded by ordered local `season-data-*.js` chunks before the unchanged calculation scripts. The assembled JSON is verified by the build check. Embedded historical personal pick defaults are cleared for the shared edition; private backup restore remains available.

Sharing: football and basketball use dedicated local PNG/SVG icons and 1200×630 PNG Open Graph images. Portrait marketplace covers keep all title text inside the image. Regenerate artwork with `node tools/myp-brand.cjs` (Playwright and Chromium required only for regeneration). Social apps may cache older previews; resending with `?share=2` requests a fresh URL preview. Update canonical/Open Graph origins if the public hosting domain changes.
