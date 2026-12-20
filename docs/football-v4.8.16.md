# MYP Football 4.8.16 — prior-game score compensation

Enabled at Sam's request on December 20, 2026. Parent build: 4.8.15, repository commit 9d6896d33132998a0d8847f9304e98d8008c74d5.

For each team, error is the unadjusted predicted score minus its actual final score. Sum prior errors, divide by (games + 8), round to the nearest whole point, reverse the sign, and cap to -3 through +3 points. This preserves the existing proposed-correction rule; no weights were fitted to this week's results. High forecasts lower future scores; low forecasts raise them. Small samples shrink toward zero.

Use only validated completed games from earlier weeks and before the current time. For Week 16, Week 15 finals contribute after Refresh Data loads validated box scores. Live games and same-week results do not train the correction for that week's matchups. Prefer saved pregame baselines; where missing, retain the existing pinned chronological historical estimates. Historical estimates are not forward accuracy evidence. Preserve the raw pre-compensation baseline in v3 records to avoid feeding the correction into its own next calculation.

For unstarted future games, update scores, margin, confidence category and winner probability. The existing blended probability receives the change in the model's normal-CDF probability caused by the correction, clamped to 0.1–99.9%. The base team model, injury weights, historical backtest, and separate bye study are preserved. Quarter totals reflect the adjusted scores. Saved started-game forecasts are never replaced by compensated forecasts. Existing v1/v2 personal backups remain importable; v3 backup fields preserve raw and adjusted scores together.

The score-error review displays the team correction. Accuracy tracking captures version 4.8.16 for new pregame forecasts. Personal picks, reasons, locks and existing history retain their storage keys.

## Verification

Run `node tests/football-compensation.cjs` for direction, cap, sample shrinkage, chronology, future exclusion, baseline feedback prevention and legacy validation.

For full app interaction and backup/restore: install jsdom in a test environment, then run `node tests/football-compensation-dom.cjs`. The harness uses the complete shipped HTML and all ten season-data scripts in an offline DOM, without modifying shipped code. It checks corrected scores/margin, all five tabs, repeat calculation, locked-forecast preservation and full backup restore. A same-games chronological retrospective score-error comparison is printed; it does not establish future improvement. All inline executable scripts also receive a JavaScript syntax check.

A visual Chromium check could not run: the environment has no working Chromium binary and the browser download endpoint rejected access. No layout/style changes were made.

## Use and backup

Open the hosted Football app on the same browser/device as existing picks. Use Refresh Data, then Run projections. The app can refresh while open; this is not a new background service. Live data requires Internet access and an available provider.

The source archive includes the Football directory, shared demo resources, tests, this method document, a previous-version index for rollback, and file checksums. Extract before opening or host the public directory through HTTPS. Source backups do not contain personal picks saved only on a phone. Export full backup inside the app to preserve those personal records.

Projections are estimates; enabling compensation is not a guarantee of better accuracy.
