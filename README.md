# Collingwood Exteriors

The website, as plain files. No framework. One Python script writes every page into `public/`.

The idea: the page is a laid stone walk. Every block is a stone cut to meet the ones beside it, and every gap shows the real stone chip from under the granite walk.

## Change something
- Words and facts: `src/content.py`. Facts come from `notes/EXT-FACTS.md`. If it isn't in there, check with Mike before it goes on the site. No client names, no street addresses, no prices.
- Mike's table story: `src/harvest.html`, in his words. Don't edit the wording.
- Look: `src/site.css`. Moving parts: `src/site.js`. Stone shapes: `src/stones.py`.
- Photos: put the raw file through `src/prep/prep.py`, then `ONLY=name node src/photos.mjs`.

## Build
    python3 src/build.py          # review copy, hidden from Google
    python3 src/build.py --live   # for launch: set URL at the top of build.py to the real domain first
    node src/share.mjs            # link preview pictures and icons (needs the site running on port 5191)

## Where it is
- Review link: https://collingwood-exteriors-review.web.app
- The site before this one (Next.js) is on the `exteriors-review` branch.
