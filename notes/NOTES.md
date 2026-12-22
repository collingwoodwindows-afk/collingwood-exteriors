# Working notes: the five redesigns (started 21 Dec 2026)

## Sam's calls (his words, shortened)
- Ontario + Collingwood look amazing, keep the look. Photos popping up on hover over services = tacky, replace.
- Ontario: no prices and no price ranges anywhere. WSIB certified is true for both window companies.
- No carpet cleaning, no snow removal on either site. No price tool.
- Keep the squeegee hero on Ontario, keep the changing photos hero on Collingwood. Logos approved (minimal).
- Exteriors + CrewDocket (app and website): real redesign, not a tidy-up. Exteriors: work with the photos there are, never blame missing photos. Not launched, wants it perfect before spring.
- Review > fix > review until happy. Look for new ways to elevate every pass, not just the list.
- Nothing goes live without his say. (Done live 21 Dec: Collingwood carpet/snow removal, CrewDocket Terms.)
- Dislikes AI-sounding copy. No dashes in lists. Previews must open without a sign in.
- 22 Dec, 03:24: "eveyrthign doenst need to be a blender model lol ... we have real photos for a reason.. its a home srevice buisness". REAL PHOTOS LEAD. Drawn pictures only where no photo exists and it explains something. Stay on the original ask. Ontario is the bar for detail and quality.
- 22 Dec: happy for agents to work in parallel, as long as quality never drops below the Ontario site.
- WSIB: they have it, clearance sheet, client for years. Settled, stays on both window sites.
- Windows are cleaned by hand AND by pole; some people hate the pole. Always present both.
- Wants a fresh agent to review everything at the end for missed upgrades.

## Where things are
- Ontario: ~/sites/owc-redesign/public  (preview owc-website--redesign-5yzzhoto.web.app)  backup ~/sites/owc-elevate branch redesign
- Collingwood: ~/sites/cwc-redesign/public (preview cwc-website-27c1f--redesign-ykat1md4.web.app) backup ~/sites/cwc-wt branch redesign-preview
- Exteriors: ~/sites/collingwood-exteriors branch exteriors-review (collingwood-exteriors-review.web.app)
- CrewDocket: ~/crewdocket branch calm-design (app crewdocket-demo--calm-e2ovwig2.web.app, site docket-landing--calm-3x4onsut.web.app)
- Tools: ~/sites/tools   Map data: ~/sites/geo (OpenStreetMap, needs the credit line)

## Claims removed from Ontario because nothing backs them up (ask Sam, put back if true)
- named clients (IBM, Motorola, Langham Square, First Markham Place, law firms, hospitals), route days, "largest market",
  percent splits of the book, review counts (340+, 78+, 83+, 76+, 88+), "over a decade", "12+ years", "2,000+ jobs"

## Lessons from checking (22 Dec)
- Big SVG maps took Safari 2 to 15 seconds to paint. They're now pictures (geo/raster.mjs, geo/rast.py). Test anything heavy with tools/paint.mjs in WebKit.
- backdrop-filter did not show in WebKit here, so never let an effect depend on it. Bake the blur into a tiny picture.
- Moving things with left/top counts as layout shift. Use transform. tools/shift.mjs shows what moved, tools/speed.mjs times a page on slow 4G.
- tools/menus.mjs = menus, keyboard, focus rings and page errors on every page in both engines. tools/forms.mjs = every quote form. tools/clip.mjs = overlaps and overflow at 320 to 1440.
- Safari doesn't focus a button when it's clicked, so Escape handlers belong on the window.
