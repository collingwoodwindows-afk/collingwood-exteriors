# Ontario Window Cleaning: technical review (local search, accessibility, speed, edge cases)

Stopped early to save usage. Read this part first.

**What this rests on.** I read all of the source, compared the new pages with the live site at ontariowindowcleaning.ca, and tested the live site's old addresses. Each finding says how it was proved:
- [live] checked against the live site or its DNS
- [measured] counted by a script on the built pages
- [code] read in the source. Not run in a browser.

**What was NOT done.** No browser was opened, so there are no pictures. Not tested: keyboard walk, contrast over photos, 200% zoom, 320 px, reduced motion, JavaScript off, slow 4G, missing photo or font, tall and short windows, back/forward after filling the form. No web searches were run, so nothing here says what the top results for "window cleaning Barrie" or "gutter cleaning Muskoka" do better. Those parts of the job are still open.

Not to lose: every live page address already has a matching new page, so the 27 URLs in the live sitemap need no redirects.

---

## The three that matter most

**1. Going live would still tell Google to stay away.** All pages. `build.py --live` removes the noindex tag from the HTML, but `firebase.json` also sends `X-Robots-Tag: noindex` on every address, and nothing removes that. (The preview being noindex is fine. The problem is that the launch switch only opens one of two locks.) Do: have `--live` also drop that header from `firebase.json`, or keep a separate launch config. After launch, `curl -sI https://ontariowindowcleaning.ca/ | grep -i robots` must print nothing. [broken] High confidence. [code]

**2. Launching drops at least 56 working redirects.** The live site forwards 56 old paths that I found. The new `firebase.json` has no redirects, so all of them become "Can't see that page". I found them by guessing likely addresses, so take the full list from the live project's own `firebase.json`. Map them like this, and test each with and without the last slash:
- `/window-cleaning-TOWN/` and `/TOWN-window-cleaning/` to `/TOWN/` for Barrie, Orillia, Innisfil, Oro-Medonte, Huntsville, Bracebridge, Muskoka, Newmarket, Aurora, Richmond Hill, Vaughan, Markham, North York, Mississauga, Oakville, Burlington, Hamilton. Ajax and Whitby each go to `/ajax-whitby/`
- `/contact` `/quote` `/book` `/free-quote` `/get-a-quote` `/pricing` to `/#quote`
- `/services` `/window-cleaning` `/gutter-cleaning` `/power-washing` `/pressure-washing` to `/#services`, or to the service pages in number 8
- `/locations` `/service-areas` to `/#coverage`, `/gallery` `/portfolio` to `/#work`, `/about` to `/#how`, `/reviews` `/testimonials` to `/`

The live redirects point at `#contact`, `#locations`, `#gallery`, `#pricing`, `#reviews` and `#why-us`, and none of those exist on the new home page. Add `contact`, `locations` and `gallery` as extra anchors on the matching sections so old links and any Google profile link still land right. Also forward `/owc-action-1.jpg` (the live share picture) to `/brand/share.jpg`, and `/sitemap-images.xml` to `/sitemap.xml`. [broken] High confidence. [live]

**3. Quotes from the home page and guides arrive with no town.** Home (both forms), the guides list and all seven guides, every width. The form asks for "Property address" and accepts anything four characters or longer. Town pages add the town behind the scenes; these nine pages send `city` empty. "12 Main St" goes through, and there are 18 towns it could be in. Browser autofill makes it likelier, because the field is marked `street-address`, which holds the street only. Do: label it "Address and town", placeholder "12 Main St, Barrie", and error "Add the town too, so we know where to look" when there's no comma or second word group after the street. Or add a short "Town" field with the 18 names as suggestions. [broken] High confidence. [code]

---

## Fix before launch

**4. Search Console access goes with the old home page.** The live home page carries a `google-site-verification` tag. The new build doesn't, and the domain's DNS has no Google record to fall back on. Google rechecks, so Sam could lose the tool he needs most in launch week. Do: copy the tag from the live home page into `head()` for `/`. Better, also add Google's DNS record so no redesign can break it. [broken] High confidence that the tag is missing. I can't see whether he has another verification method. [live]

**5. The second copy of every lead is gone.** The live forms send to Formspree and also save the lead to the `pendingLeads` collection in the site's Firebase project, marked `imported: false`. The new `site.js` only sends to Formspree. I found nothing in this workspace that reads Ontario's collection, so ask Sam: does any app of his pull leads from it? If yes, launching cuts that feed. If no, it's still worth keeping, because Formspree becomes the only place a lead exists. Do: after a good send, also post it to Firestore's REST address, without loading the two Firebase scripts. While there, add a line under the button saying what the details are used for, since there's no privacy note anywhere. [broken] Medium confidence, depends on his answer. [live] [code]

**6. "Free quote" does nothing on the page-not-found page.** 404, every width. The header button, the menu link and the phone bar all go to `#quote`, and on this page `id="quote"` is on the "Can't see that page" section itself. There's no form. It's the page people get from any redirect missed in number 2. Do: remove that id and point those links at `/#quote` on the 404. Add the 18 towns as plain links under the two buttons. [broken] High confidence. [code]

**7. "The certificate is in your inbox", but nobody asks for an email.** The promise strip and the "Are you insured?" answer say it on the home page and all 18 town pages. The forms take name, phone, address, service and notes. The live form had an email field. Do: change the line to "We send you the certificate before we're on your property", or add an optional field: "Email, if you'd like the quote and certificate there". [broken] High confidence. [code]

**8. Gutters, power washing, shops and after-build cleaning have no page of their own.** They're accordion rows on the home page, so there's nothing for Google to rank and nothing to link to for "gutter cleaning". Build four pages: `/gutter-cleaning/`, `/power-washing/`, `/commercial-window-cleaning/`, `/post-construction-window-cleaning/`. Most of the words exist already. The gutter page would be: the before and after slider at the top, what's included, a table of all 18 towns with the month to book and the local reason (from `cities.py`), the two gutter guides, then the form with Gutters already picked. Link them from the services list, the footer and each town page. The old redirects then have somewhere real to go. [upgrade] High confidence they're missing, medium on the size of the gain because I didn't check the search results. [code]

**9. The Barrie page answers the same question two ways.** `/barrie/`. The local section says waterfront homes are done "twice a season" and inland homes "once a season". The questions section says every three months on Kempenfelt Bay and twice a year for most homes. The second version is also in the data Google reads. Do: pick one (the every three months version matches Orillia, Innisfil and the lake towns) and correct `local` in `cities.py`. [broken] High confidence. [code]

**10. The phone box refuses real business numbers.** Every form. Anything that isn't exactly ten digits is rejected, so "705 555 0123 ext 22" fails with "Ten digits, with the area code". Clinics and offices have extensions, and some cottage owners have overseas numbers. Do: accept ten digits or more, and only tidy the format when it's exactly ten. Also make the number in the "Got it" message a link. Automatic phone links are switched off on this site, so right now it can't be tapped. [broken] High confidence. [code]

**11. Town titles lost the business name and never say "gutter cleaning".** All 18 town pages. Live: "Window Cleaning Barrie | Ontario Window Cleaning". New: "Window Cleaning Barrie, ON | Gutters & Power Washing". Do: "Window & Gutter Cleaning Barrie | Ontario Window Cleaning" (57 characters, 64 for the longest names). For Muskoka, Huntsville and Bracebridge, work "cottage" into the description. [weak] Medium confidence. [measured]

**12. The booking calendar says nothing to a screen reader, and could say more to everyone.** Town pages, "When to book". Each row is marked as a picture named only "Outside glass" or "Gutters", so the months, which are the whole point, are missing. Do: name them in full. Most towns: "Outside glass, April to November", "Gutters, April to May and October to November", "Power washing, May to September", "Inside glass, all year". Cottage towns: "Outside glass, May to October", "Gutters, May, then September to October", "Docks and decks, May to September". Then add one visible sentence above the chart that changes with the date, such as "Right now in Barrie: inside glass. Gutters are next, in April." The page already knows today's date and season. [broken] for the labels, [upgrade] for the sentence. High confidence. [code]

**13. The guides stopped linking to the towns.** Links to town pages inside the article text, live against new: gutters 9 to 0, spring checklist 18 to 0, soft washing 10 to 0, commercial 8 to 0, hard water 6 to 0, after a build 2 to 0, winter gutters 17 to 13. (Some live counts may include a list of towns at the end.) The new text still names the places. Do: link them where they're named. Gutter guide: Barrie, Orillia, Muskoka, Huntsville, Glen Abbey to Oakville, Lorne Park to Mississauga, Hills of St. Andrew to Aurora. Hard water guide: Orillia, Oakville, Burlington, Kempenfelt Bay to Barrie. Spring guide: every town in the "Book by" table. The guide text already supports links. [weak] High confidence. [measured]

**14. About half of each town page is the same as the others.** On average 54% of the words are that town's own. Weakest: Mississauga 48%, Burlington 49%, Ajax and Whitby, Hamilton and Markham 50%. Burlington and Mississauga share the most, 47% of their six-word runs. Five of the questions have the same or nearly the same answer on all 18. Do: on those five pages first, keep the cost question, cut the repeated ones that the promise strip already covers (insured, travel charge), and replace them with two that only fit that town. [weak] High confidence in the numbers, medium in the effect. [measured]

---

## Upgrades

**15. Show one real job on each town page.** Every town photo is described only as "A home we cleaned", and nothing says where it was or what was done. Vaughan's photo is called a "timber and black steel building" on the home page and a "home" here. Do: a caption in the crew's words, such as "Ardagh, October. Gutters and 24 windows, half a day." The place, month and count must come from Sam. Until he gives them, reuse the picture descriptions already written for the home page, which cover 11 of the 18. This is also the best cure for number 14. [upgrade] High confidence. [code]

**16. Put the right month in their calendar.** Town pages, under "When to book". Most visitors in July don't need gutters yet and won't remember in October. Add one link: "Remind me when it's time". It downloads a small calendar file with that town's date and the phone number: Huntsville gutters in September, a Muskoka spring opening in February, Barrie gutters on October 1. No sign up, no email list, made in the browser. [upgrade] High confidence. [code]

**17. "Text us a photo of the place", already started for them.** All "Text us" links open an empty message. On town pages, fill it in: "Hi, I'm in Barrie and I'd like a price for " and leave them to finish. Under the form add: "Easier to show us? Text a photo of the front and back." It suits how people hire this trade and gives Sam window counts without a visit. The failed-send message already fills in a text, so the method is proven here. [upgrade] High confidence. [code]

**18. A certificate button for property managers.** Shops section and the commercial guide. The guide tells managers to keep a certificate on file, then gives them no way to get one. Add "Need our insurance and WSIB certificate for your files? We'll send it today.", which opens a short form: company, email, building address. It's a small ask that starts a commercial account. Only say "today" if Sam agrees. [upgrade] High confidence. [code]

**19. The guides are the only pages with no photo in them.** The three pictures on each guide are small links to other guides. Real photos lead everywhere else. Do: put the packed and cleared gutter pair in both gutter guides, the half-washed deck in the soft washing guide, and ask Sam for one close photo of mineral spots before and after for the hard water guide. All eight guide pages also share one generic link preview, so make each its own from the same photo. [upgrade] High confidence. [measured] [code]

---

## Access and devices

**20. A phone turned sideways has no number to tap, and may sit under the notch.** 701 to 980 px wide, which includes 844x390 and small tablets. The header number is hidden below 981 px and the call bar only appears below 701 px. The menu has no Call or Text link at any size. Do: put "Call (647) 561-9500" and "Text us" at the top of the menu, and show the bar up to 980 px. The page also asks iPhones to draw to the screen edge (`viewport-fit=cover`) but only allows for it at the bottom of the call bar. Side margins are 32 px, less than the notch area on recent iPhones. Give `.wrap`, the strip and the menu a side margin of at least `env(safe-area-inset-left)` and `right`. [broken] High confidence on the number, medium on the notch, not seen on a device. [code]

**21. Three keyboard and screen reader traps.** (a) When the call bar slides away it's only moved off screen, so its three links still take focus where nobody can see them. This also hits a desktop at 200% zoom. Add `visibility:hidden` to `.mbar.hide`. (b) With the menu open, the page behind it can still be tabbed into. Set `main` and `footer` to `inert` while it's open. (c) Error messages are tied to their boxes all the time, even while hidden, so a screen reader can read "We'll need a name" before anyone has made a mistake. Only add `aria-describedby` when the box is wrong. [broken] Medium confidence, needs a keyboard run to confirm. [code]

**22. Windows high contrast mode and printing lose parts of the page.** Ticked services, the menu button's two lines, the plus signs and the calendar bars are drawn only with background colour, which high contrast mode replaces. Do: inside `@media (forced-colors:active)`, give ticked services a 3 px `Highlight` outline, and set `forced-color-adjust:none` on the lines, plus signs and bars. For print, the page turns white but paragraphs stay pale grey and "Across Ontario." stays transparent. Set all text to black. [broken] Medium confidence, not seen. [code]

---

## Search data, address and weight

**23. The data for Google describes 18 branches that don't exist.** Every town page declares its own business with map coordinates in the middle of town. There's one crew and no office in each. Do: keep one business on the home page and make each town page a `Service` with `areaServed` set to that town and `provider` set to the full business details. On guides, the publisher points to a record that isn't on that page, there's no image, and all seven claim April 23, 2026 without showing a date. Write the publisher out, add the photo, and show "Updated December 2026" on the page. The live guides did show a date. [weak] Medium confidence. [code]

**24. www.ontariowindowcleaning.ca doesn't work.** It has no DNS record, so anyone who types www gets an error. True today, not caused by the redesign. Do: add www at the domain's DNS and set it to forward to the main address in Firebase Hosting. Sam has to do this or approve it. [broken] High confidence. [live]

**25. Desktop loads all five service photos to show one.** Home, wide screens. When the services section gets close, all five are fetched. On a sharp (2x) screen that's about 886 KB by the sizes in `photos.json`, and the gutter photo alone is 409 KB. Job and service photos are also WebP only, while the hero and maps have the smaller AVIF. Do: re-save the gutter photo at 150 KB or less, make AVIF versions of the service and job photos, and load the other four when the pointer or focus reaches the list. [weak] Medium confidence, worked out from file sizes and not timed. [code]

---

## If someone picks this up
Scripts are in `/tmp/r-owc-tech/scripts`: `unique.py` (how much of each town page is its own) and `links_seo.py` (links inside the content, new against live). Saved live pages: `/tmp/r-owc-tech/live/pages`. Page by page comparison: `/tmp/r-owc-tech/compare.txt`. No playwright scripts were written.

Best next steps, cheapest first: `tools/menus.mjs` and `tools/clip.mjs` for numbers 20 to 22, `tools/speed.mjs` for number 25, then the five searches.
