# V2 implementation progress

## Completed

- Reviewed V1 source, its landscape PDF and actual browser views at 1920×1080 and 1440×900. V1 used repetitive centered columns and small data labels with excessive unused space.
- Verified the presentation `origin` is `Briffon/demoPresentation`; inspected the latest available scheduling source (`585fae2`). Re-read the résumé and research dossier. The scheduling source repository was not modified.
- Ran an isolated local browser-only copy with fictional seed data and captured current manager, employee, coverage, ranking, preview, editor, unavailability, time-off and mobile screens at device scale factor 2. The public demo may be older than these source captures.
- Rebuilt the website as 23 slides plus a reference appendix, with a new layout system, chapter navigation, overview, contextual research drawer, screenshot gallery and zoom, coverage simulation, ecosystem exploration, Teams concept, cost model, compensation model, standalone project estimates and 90-day roadmap. Print retains selected values and references.
- First and second browser review passes generated website screenshots at 1920×1080, 1440×900, 1366×768, 768×1024 and 390×844. Corrected short-viewport clipping, tablet gallery overflow and a non-linear growth chart axis. The contact sheet is in `output/v2/contact-1920.jpg` (local output, ignored by Git).
- Confirmed default 35-hour scenario: $1,130/week, $58,760 annualized, $14,690 gross over 13 weeks and $1,950 incremental wages. Default illustrative 3-year costs are $34,560 vendor versus $22,200 custom; not equivalent products. `npm run build` and the Playwright tests cover keyboard/fullscreen navigation, gallery, simulations, financial changes and viewport fit.

## Remaining external decisions

- Confirm current vendor pricing, feature entitlements, integrations, clinic census, clinical coverage and approved policies. Motivity AI pricing remains pending. Third-party SEO scores are supplied point-in-time values, not independently verified current results or Google metrics.
- Confirm official degree wording and employment dates before broad publication. Production readiness, privacy review and any clinical use are separate decisions.
- The prior push attempt failed because GitHub credentials were not available in this environment. Authenticate Git for github.com and run `git push -u origin main`, then configure repository Pages to use GitHub Actions and inspect the deployment.
## December 14 revision

- Updated the career timeline to the dates Britton provided: DigitalByte and DOAS through 2022, followed by freelance web development through 2023. This corrects earlier résumé-derived dates.
- Replaced the cover mark with the hummingbird image supplied by Britton. Removed the requested six repetitive slides; pay and role proposals now follow the operational roadmap.
- Clarified the Motivity comparison: the vendor currently publishes $24 per learner per month for Practice Management, whereas the previous presentation described the public price as unavailable. The clinic’s actual subscription and any AI fee still need confirmation. ABA Schedules and When I Work examples show the headcount, rates and differences in scope.
- The Teams bot and system connections are proposed concepts; no vendor integration or employee data is implied to exist. The SEO percentages remain supplied third-party, point-in-time audit scores, not Google rankings.

## Latest revision

- Changed the roadmap to 60 calendar days, approximately 129 hours at 15 hours per week, subject to the actual schedule. Removed the A/B/C slide and the 90-day compensation calculator.
- Clarified that the $6,000 build plus $450/month is an illustrative standalone estimate for Britton to develop his existing scheduler, not an outside developer quote; employer-paid work is not separately billed absent an agreement.
## Latest presentation edit

- Removed the custom scheduler price from the vendor pricing slide and removed the custom-cost comparison slide.
- Kept only the four-phase 60-day timeline, without the illustrative hours figure.
- Replaced pay rates and project pricing on the roles slide with possible positions and selected work alongside the RBT role.
## Rosewill experience update

- Added Britton's user-provided Rosewill IT Director responsibilities, including website redesign, Microsoft Teams setup, grant and loan applications, fundraising and meeting coordination. No employment dates or funding results were inferred.
- Updated the four-page printable packet to add this experience and removed numbered source markers from the work-experience section while retaining the references page.
