# Collingwood Exteriors

The authoritative repository is [collingwood-exteriors](https://github.com/collingwoodwindows-afk/collingwood-exteriors). Develop on its default branch, **exteriors-review**. The original **main** holds the historical portable prototype.

The **approved-v0-baseline** tag identifies the exact source and assets collected directly from the running v0 Collingwood project. Its commit is c65dbdba28ca7b8209aa360ac0593c9f41fda469 and the archive SHA-256 is a583d88d31d2b4656a67296a7cdb8ac0e3f02c74e32836ac73e032d5eaf5c359. Keep the tag fixed.

## Review and production

Use [cullencontracting.ca/demo](https://cullencontracting.ca/demo) as the single review entry point. Its target is the dedicated Firebase Hosting site [collingwood-exteriors-review.web.app](https://collingwood-exteriors-review.web.app), whose live channel has no preview expiry. The /demo redirect is the only review setting on the existing Cullen Contracting production site.

The [release manifest](https://collingwood-exteriors-review.web.app/release.json) identifies the deployed Git commit. The temporary Firebase channels v0-reference and exteriors-demo are historical. The former is a static packaging of the approved baseline. The last exteriors-demo build corresponds to 1673844 after the review cache fix. The first portable prototype remains at 149c73e in Git. The prior one-hour review cache could serve a previously cached build. Review pages now require revalidation.

## Publish a review

The **Deploy review site** GitHub Action runs these steps automatically whenever **exteriors-review** changes, and can be run by hand from the repository's Actions tab. It needs the repository secret **FIREBASE_SERVICE_ACCOUNT**: the JSON key of a service account in the cullen-contracting Firebase project with the Firebase Hosting Admin role. It deploys only the dedicated review site and confirms the published **/release.json** matches the commit.

To publish by hand instead, on a clean committed checkout:

1. Fetch tags with **git fetch origin --tags**.
2. Install with **pnpm install --frozen-lockfile**.
3. Build with **pnpm exec next build --webpack**. Stamp the result with **node scripts/stamp-review.mjs**, which also copies the route prefetch files to the names the Next.js router requests (see scripts/flatten-prefetch.mjs).
4. Run **firebase deploy --only hosting --project cullen-contracting**. The checked-in configuration selects the dedicated review site.
5. Compare the deployed **/release.json** with **git rev-parse HEAD**. Verify the Firebase hosting target and URLs, then capture actual desktop and mobile screenshots at 1440×1000 and 390×844. Compare them with the approved baseline at the same sizes. Check navigation, journal chapters, finished photographs and the inquiry flow. Confirm the production homepage continues to serve its prior content.

## Photography and inquiries

Project journals use web renditions of selected originals with smaller sizes for responsive delivery. Opening a journal image loads its full published rendition. Confirm photos against the project and construction stage before publishing. Preserve the approved dusk hero and homepage composition.

The consultation form prepares an email draft addressed to the verified Cullen Contracting inbox. Visitors review and send the draft from their email app.
