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

## Watermarked MYP demos
The public football/basketball routes are now practice demos with visible DEMO branding. Export/restore are disabled in the demo UI; demo personal/cache storage is isolated from full-edition records. Existing full-edition records are not deleted. The demo watermark is a client presentation restriction, not secure paid-access enforcement; source remains public in repository history. Clean customer ZIPs are kept outside the public repo and verified as standalone apps. No checkout, entitlement server or automatic purchase delivery is configured. Future fulfillment must verify payment server-side and return protected customer downloads, not a public query flag.

Full splash display: all marketplace artwork uses its full native aspect ratio without cropping. Phone cards are full width. Preview/Try demo badges sit in the information section below the image, never over the artwork. The five approved burgundy/gold MYP images are used unchanged. Hockey/MLS soccer/baseball remain coming-soon previews with no invented demo links.

Marketplace phone cards now use two columns while preserving complete native artwork. Working demos have only the actual demo link, with no duplicate status badge. Listings without a working demo say Coming soon below the artwork.

WebOver and League Manager artwork was recreated with the built-in image-generation tool from the previous artwork, preserving brand/style and centered titles. Prompt set: tall 725:1536 standalone splash composition, WebOver Analyze/Rebuild/Create digital-device swirl; League Manager metallic crown/trophy/calendar/team shields and © SRL. Final marketplace images are normalized without cropping to 725×1536, matching the football poster. Original artwork remains available in source history.

WebOver final artwork includes © SRL centered in the lower safe margin, added with the built-in image tool.

Football demo v4.8.4 uses Stadium Luxe presentation (black/turf/leather/gold) via local stadium-lux.css; watermark, demo restrictions, isolated storage and the unchanged forecasting engine remain. The full owner build and customer download inline the same CSS.

Basketball v1.4.4 uses Courtside Luxe orange/copper and black presentation via local orange-black-lux.css. NBA projections, player rankings, tracking and data are unchanged; demo watermark/restrictions and isolated storage remain. Clean customer download updated separately.

## Hockey Ice Luxe 1.2.0

`public/hockey/` is the watermarked NHL demo, with separate `myp:demo:nhl:` personal keys and `myp-nhl-demo-data` database. Clean full-edition HTML/source and customer download archives are stored privately in the owner Library/Drive. Results poll each minute while visible; injury and roster failures do not block results. Seed: 535 finals through December 14, 2026, 535 boxes and 530 verified final-three-minute reports. Goalies and skaters have separate scales; goalie scenarios are unconfirmed. No checkout/entitlement backend is connected. Run `node check.mjs`, `node test-hockey-demo.cjs` and `node test-purchase-downloads.cjs` for release checks.

## Pick A Square v1.12.2 demo update

The AMB Pick A Square demo now includes 5 SQ near Board Size, selectable quarter/halftime-final/complete-score-change rules, three-column winner history, names-only photo reuse, and multi-game creation by sport/date with All Games and keep/generate-number choices. It retains the `amb-pas-demo` practice storage namespace and existing plans. ESPN is the sole external schedule/score feed allowed by its page policy. Automatic remote text OCR stays disabled in this demo; team names can be entered manually. The demo remains watermarked, with PNG/share delivery redirected to plan information, no board-server access, no install worker and no purchase fulfillment.

`tests/pas-demo-release.cjs` validates demo restrictions, practice save/5 SQ and winner displays using the existing Pick A Square DOM harness supplied through `PAS_DOM_HARNESS`. The marketplace check also verifies the authorized ESPN URL and all existing listings. The football version expectation now matches the already-published 4.8.16 catalog/file; no MYP app files are changed by this release.
