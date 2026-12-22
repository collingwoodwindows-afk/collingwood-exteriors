# Ontario Window Cleaning: design and craft review

**How far this got.** Stopped early to save usage. Seen with my own eyes: the home page top to bottom at 1440 and 390 in Chrome, most of it again in Safari's engine, and all 51 original photos as thumbnails. Read in the source but not looked at on screen: town pages, guides, 404, form states. Not checked at all: 768, 1024, 1920, hover, focus, error and sent states, page transitions. Findings that come from source only say so. All 18 town openings at 1440 are already captured in one sheet nobody has looked at yet: `/tmp/r-owc-design/t1440.jpg`.

**Don't lose:** the single diagonal pull as the one idea, the real maps, and the plain way it talks.

## The three that would lift it most

**1. The hero says "Clear glass" over a photo you can't see through.** Home, 390 and 1440, both engines. The wipe happens underneath a dark veil (`.hero::after`), so soapy and clean end up nearly the same murk. On desktop the veil is 95% black at the left and still 20% at the brightest edge. On the phone it never drops below 50%, and the picture is 554 px tall stretched to 760, so a 3x phone shows about 284 pixels of photo across the whole screen. It reads as camouflage. No window frame, no window.
The original already solves this. `hero.jpg` is a portrait: dark wood ceiling, bright window across the middle, dark wood wall below. The build crops the natural dark away, then paints fake dark back on.
Phone: crop the original to y .10 to .88 at full width. That is 390 x 540 on screen and close to pixel perfect at 3x. The bright window lands at about 160 to 390 px, the logo sits on the ceiling, the headline sits on the wall under the glass. Only a fade to the page colour over the last 110 px. No other veil.
Desktop at 1440: solid page colour at the left, photo in a box from x 560 to the right edge, 640 tall, with a fade over its left 320 px and the top 120 px only. Move the form off the glass into a full width bar underneath, the way the town pages already do it (`.bar`). Keep the wipe exactly as is. It will finally have a payoff.
[weak] High confidence. A landscape reshoot of the same view at full phone resolution is the real cure, because 1148 px is all there is.

**2. The same buildings stand in for different towns.** Town pages, from source plus the photo thumbnails. `j26`, `j27` and `j28` are one building, and it is the photo for Vaughan, North York and Oro-Medonte. `j14` and `j15` are one house, used for Barrie and Oakville. `j32` and `j33` look like one house (Mississauga, Newmarket), and so do `j42` and `j43` (Burlington, Bracebridge). Muskoka, a page about lake glass, gets a living room that looks at a field. Anyone who opens two towns sees it, and it undoes the work the maps do.
Do this: stop using whole house photos as town portraits unless the job was in that town. Match the picture to what that town's own paragraph is about: glass with a reflection for the lake towns, a hand on a pane for the old sash towns, the gutter for the leafy ones. Caption it with what it shows ("Outside glass, done by hand"). Ask Sam which town each job was in, and where it's true, say so.
[broken] High confidence on the first two sets, medium on the others.

**3. Everything is one black, top to bottom.** Home, both widths. The page is #0B0D12 from first pixel to last with the same gap between every section. The last 2,400 px at 1440 (How it goes, Good questions, quote, footer) hold no picture at all. A company that sells daylight never shows any.
Do this: let two stretches go light. Gutter slider plus Recent jobs, then How it goes plus Good questions. Ground #F3F6FB, headings #0B0D12, body #465164, hairlines rgba(11,13,18,.12). Keep hero, services, by hand or pole, map and quote dark. Cut each change on the blade's slant (section top `clip-path: polygon(0 6vw, 100% 0, 100% 100%, 0 100%)`, pulled up 6vw), so the page looks wiped from dark to clear. His daytime photos will sit far better on it.
[upgrade] Medium high. He likes the dark look, so show it on the home page first.

## Photos

**4. The first real photo has laundry in it.** Home services, 1440. The living room shot has folded towels, clothes on the rug and a messy sofa in its bottom fifth. The same photo is second in Recent jobs, and by source it is also Muskoka's photo and the hard water guide's.
Do this: crop to the glass. Use `owc-2025-22.webp` (it has more pixels than `j22.jpg`) at x 0, y .09, w .71, h .66. That keeps all six panes, the field and the stair rail and loses the floor. Use it once on the site.
[weak] High.

**5. Recent jobs opens on its weakest picture.** Home, both widths. First up is the side wall of a red house with an air conditioner, a lens flare and shimmer in the siding.
Do this: lead with `j14` (modern house, blue sky, yellow flowers), then a close glass shot, then `gutter-1`, `j26`, a tool on glass, `j13`, `j28`, `j34`. Drop `j43`, `j22`, `j35`, `j06`, `j30` and `j41`. Eight good ones beat twelve.
[weak] High.

**6. The best glass photos are in the folder and not on the site.** Unused in `src/originals`: `squeegee-1.jpg` (the only real picture of a hand working a pane), `owc-2025-01` (birches reflected in a clean window on a white wall), `owc-2025-03` (evening reflection, with the screens out and leaning on the wall), `owc-2025-19` (front door glass with the person who cleaned it reflected in it).
Do this: `squeegee-1` beside the By hand copy, `owc-2025-01` second in Recent jobs and beside Good questions, `owc-2025-03` with the line about screens, tracks and sills.
[upgrade] Medium high. I judged these from thumbnails, so open them full size first.

**7. On the phone you can't tell Recent jobs is a strip.** Home, 390. The first photo is 530 px wide on a 390 screen, so you see part of one picture and nothing after it. The arrows are hidden at this width.
Do this: start with a portrait. `j14` at 380 tall is about 214 wide, so the next photo shows beside it. Cap any landscape at 300 px wide on phones with `object-fit: cover`.
[broken] High.

**8. The photos say nothing.** Home, Recent jobs. Twelve pictures under "These are all ours" with no word on what was done.
Do this: one line under each, 15 px, in the secondary colour. What the job was, and the town only where Sam confirms it. "Inside and outside, tall glass by pole."
[upgrade] High on the idea. The words need Sam.

## Layout and type

**9. The headline breaks into three lines.** Home, 390 and 1440, both engines. It's built as two lines, white then blue, but "Across Ontario." doesn't fit, so "Across" hangs alone and the two halves stop matching.
Do this: phone size 13.4vw (about 52 px at 390), which puts it on two lines and gives back roughly 80 px of the first screen. Desktop 8vw while the form sits beside it, or the full 138 px maximum once the form moves out (item 1).
[broken] High.

**10. "By hand or by / pole. Your call."** Home, both widths, both engines. The line break splits "by pole", which is the whole point of the heading.
Do this: "By hand or by pole." on line one, "Your call." on line two. It fits at both sizes. Turn balancing off for this one heading.
[broken] High.

**11. Wiping the window makes it darker.** Home, by hand demo, both widths. The soap is pale grey blue and the clean glass is navy and brown. At 1440 the left pane clears to a flat, slightly banded sky and a slice of roof, because one building is spread across both panes and the frame hides its middle.
Do this: swap the `pane` photo for the hero's bright trees, which hold up in either half. Grade at 1.0, not .86. In `view()` in `site.js`, drop the dark overlay to nothing at the top and .25 at the bottom, where the labels sit. The mineral spots on the tap water side will show up better too.
[weak] High.

**12. Seven headings in a row at the same size.** Home, 1440. Every section opens with a 66 px, extra bold, left aligned line ending in a full stop. Nothing is loud because everything is.
Do this: pick one big moment. "From Lake Ontario to Huntsville." at about 120 px, running out over the map. Bring "How it goes." and "Good questions." down to 40 px. Leave the rest.
[weak] High.

**13. The right hand column never starts in the same place.** Home, 1440. Measured from the left: questions 644, by hand copy 750, services photo 835, quote card 840, How it goes 841, gutter copy 853, hero form 930. You feel it as looseness without knowing why.
Do this: one line at x 853. Set `.svcs`, `.head`, `.ba-wrap` and `.quote-in` to `1.4fr 1fr` with a 64 px gap. Let by hand and by pole keep the centre line, since the panes do.
[weak] High.

**14. Closed services look switched off.** Home, both widths. Four 48 px extra bold headings in grey, right under a 66 px section heading. They compete with it and look disabled at once.
Do this: closed at 30 px, weight 700, #BCC5D3. Open at 48 px white. The size change becomes the open state.
[weak] Medium high.

**15. The Toronto end of the map is tangled.** Home. At 390 "Richmond Hill" runs straight into the Ajax / Whitby dot, and "Ajax / Whitby" floats above it as if it belonged to the highway. "Lake Simcoe" runs over its own shoreline at both widths.
Do this: put the Ajax / Whitby label below its dot, in the empty lake. Set "Lake Simcoe" on two lines, centred in the water.
[broken] High at 390, medium at 1440.

**16. Two ways to ask, stacked.** Home, 390. The first screen has Free quote, Call, Text us and the top of a five field form. By source, scrolling up also brings in a bottom bar with a second Free quote while the first is still in the header.
Do this: on phones, hide the header button whenever the bottom bar is showing.
[weak] Medium. The bar is from source.

## Town pages and guides

**17. The booking chart says "here" and is the same everywhere.** Town pages, from source. "The best months for each job here" sits over one chart shared by 15 towns and a second shared by the 3 Muskoka ones. Hamilton and Barrie are identical, on pages that promise local knowledge.
Do this: drive the bars from each town's average last and first frost (Environment Canada publishes them), so Huntsville visibly starts later than Hamilton. Mark both dates on the axis. Until that's done, take out the word "here".
[broken] High.

**18. Eighteen towns, one running order.** Town pages, from source. The words are local but every page is the same sections in the same order under the same headings: map, promises, story and photo, services, neighbourhoods, booking, questions, quote. The home page's best pieces (water demo, squeegee, gutter slider) appear on none of them.
Do this: three kinds of town. Lake towns put the tap water and our water panes straight after the map. Old glass towns (Newmarket, Aurora, Markham, Richmond Hill, Hamilton) lead with by hand and a close sash photo. Leaf and new build towns lead with the gutter slider or the after a build work. Same parts, different first act.
[upgrade] High.

**19. Seven guides without one picture inside.** Guides, from source. The builder only knows headings, text, lists, notes and tables. The hard water guide never shows a hard water stain.
Do this: put the spray demo in the hard water guide, the gutter slider in both gutter guides, and the half washed deck (`owc-2025-16`) in the power washing one, each full column width after the second heading. They're already built.
[upgrade] High.

**20. There is no privacy page.** Whole site. The brief I was given lists one, but the public folder has none and the footer links to none. The forms take a name, phone and home address.
Do this: one plain page, linked at 14.5 px beside the copyright line and under each form's button.
[broken] High.

## What the best studios would add

**21. The half cleaned pane.** One photo Sam can take in ten minutes: a hazy window, tape down the middle, clean one side, pull the tape, shoot straight on. It proves the job in one look and nobody can fake it. Use it as the share image, beside "48-hour guarantee", and as a window version of the gutter slider.
[upgrade] High. Needs a photo.

**22. Show who turns up.** None of the 51 photos shows a face. For someone letting a crew into the house, that's the first question. One picture of the crew at the van in work shirts, shot at eye level in open shade, placed in How it goes at the "We come and do it" step, about 520 px wide.
[upgrade] High. Needs a photo.

**23. Turn How it goes into things you actually get.** Home, both widths. Four dots on a line is the most familiar pattern on the page. The site already promises a confirmation the evening before, so show it as a real size text message under step three: "Hi, it's Ontario Window Cleaning. We'll be at your place tomorrow between 9 and 10. Text back if anything's changed." Do the same for the promise row: a small, sharp scan of the real insurance certificate with the policy number covered, instead of a sentence about it.
[upgrade] Medium high. Use the wording he really sends.

**24. Let the page know what month it is.** Home, gutter section. On 22 December it says "October is the month to book." The site already works out the date for the town charts. December to March: "Frozen gutters are best left alone. The next good time is April, once the ice is out." April and May: "Spring clears what came down over winter." June to August: "Book in September for an October date." September to November: keep today's line.
[upgrade] High.

**25. Use his own squeegee.** Home, by hand demo. The water drops look real, but the tool is a glossy blue pill with a gradient, and it's the one thing on the page that looks like clip art. Photograph his from straight above on a plain sheet, cut it out, and draw that image where `tool()` draws shapes now, with the same shadow.
[upgrade] High. Needs a photo.
