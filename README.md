# Ace My Business Marketplace

Public preview with an interactive Pick A Square demo. The watermarked demo saves practice boards in the current browser. The full Pick A Square plan is $19.99 USD for one year with a choice of manual or automatic renewal. There is no checkout, payment processing, account system or online board sharing here.

## Preview and publish

Serve the public directory over HTTP. For example, run `python3 -m http.server 8000 --directory public` and open http://localhost:8000/.

Connect a static host to the main branch and publish only `public/`. Netlify reads the included configuration. Keep the domain on the current host until the preview has been reviewed.

## Updating listings

Review the changes to `public/catalog.json` before merging. Use only public descriptions, features and artwork. The build runs `node check.mjs` and rejects invalid records and missing artwork. Only Pick A Square has a demo. Setting its demo_enabled field to false removes the demo links. To take the demo itself offline, remove its files from hosting as well.

Do not include secrets, internal controls, customer information, real game records or paid builds in this repository.
