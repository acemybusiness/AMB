# Ace My Business Marketplace

Public preview with an interactive Pick A Square demo. The watermarked demo saves practice boards in the current browser. Standard is $9.99 monthly or $67 prepaid yearly. Personalized includes a name and two colors for $19 monthly or $99 prepaid yearly. Annual automatic renewal is optional. There is no checkout, payment processing, account system or online board sharing here.

## Preview and publish

Serve the public directory over HTTP. For example, run `python3 -m http.server 8000 --directory public` and open http://localhost:8000/.

Connect a static host to the main branch and publish only `public/`. Netlify reads the included configuration. Keep the domain on the current host until the preview has been reviewed.

## Updating listings

Review the changes to `public/catalog.json` before merging. Use only public descriptions, features and artwork. The build runs `node check.mjs` and rejects invalid records and missing artwork. Only Pick A Square has a demo. Setting its demo_enabled field to false removes the demo links. To take the demo itself offline, remove its files from hosting as well.

Do not include secrets, internal controls, customer information, real game records or paid builds in this repository.
