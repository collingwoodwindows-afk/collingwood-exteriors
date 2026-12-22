# Ontario Window Cleaning, reviewed as the customer

**What this covers, and what it doesn't.** Stopped early to save usage.
- Looked at as pictures, phone only (390 px, webkit): home and Barrie.
- Read as words only: Muskoka, Vaughan, Newmarket, Bracebridge, Huntsville, Mississauga, Hamilton, Oakville and all seven guides.
- Quote form: worked out from `src/site.js` and `src/build.py`. I did not fill it in live.
- Not done: the laptop pass. Nothing below is a claim about 1440 px.
- There are no service pages in `public`, so I read the service panels on the home page instead (see 9).

"Ask Sam" means the words need his yes before they go up.

## The three that would lift it most

**1. Nobody is behind this site.** Home and Barrie, 390 px, and the words on every page I read. No name, no face, no home town. Eighteen towns from Hamilton to Huntsville, a 647 number and "Across Ontario" read like a call centre that sends whoever is free. That is the doubt that stops the homeowner with the no-show, the 74 year old and the stranger from Google.
The best photo for it was dropped in the redesign: `old/owc-action-1.jpg` (1440 x 1080, larger copy at `cwc-redesign/src/originals/action-1.jpg`). It shows one of the crew from behind, white T-shirt and cap, working a pole up a four storey brick building. It isn't among the pictures in `public/a`.
Do: a section right after the four promises called "Who's coming". That photo full width on the phone (4:3), then two or three plain sentences: "I'm Sam. I run the crew, and we're based in Barrie. When you call, you get one of us, and the person who quotes your place knows who's cleaning it." One line of the same on every town page and guide. Ask Sam: name, base town, who answers. A photo of him and the van would beat this one when he has it.
[upgrade] High.

**2. The site promises paper by email and never asks for an email.** All 19 pages with the promises band say "The certificate is in your inbox before we're on your property", and every form says "One price in writing". The form takes first name, phone, address and job. No email, and nothing says whether the price comes by text. The property manager notices first, then anyone careful.
Do: add "Email, if you'd like the quote and certificate there" (optional) under Phone in both forms. Put it in the message sent to the inbox. Change the band to "We send you the insurance certificate before we come."
[broken] High.

**3. "By hand or by pole. Your call." is taken back further down.** Home: "some people want a squeegee on every pane... We do both, so just tell us which you like." The FAQ, on 19 pages, says hand is for "anything we can safely reach" and the pole is "for the upper floors". Someone with two storeys who hates the pole can't tell if she gets a yes. Newmarket makes it worse: "Poles reach 40 feet, so most homes don't need a ladder and everything dries without streaks." The hero form never asks the question at all. Only the bottom form does, and only after Windows is ticked.
Do: one straight answer, used everywhere: "Want the upstairs done by hand too? Tell us. We'll do it from a ladder wherever there's safe footing, and if there's a window we can't reach that way we'll say so before you book." Ask Sam. Add the hand or pole choice to the hero form when Windows is picked.
[broken] High.

## The rest, best first

**4. The 48 hour guarantee runs out before a cottage owner sees the glass.** Muskoka, Bracebridge, Huntsville. Cleaned Tuesday, owner arrives Friday night, guarantee ended Thursday.
Do: on the three cottage pages change the fourth promise to "Not there when we clean? Your 48 hours start when you next arrive." Ask Sam.
[broken] High on the problem, his call on the fix.

**5. Muskoka gives two answers on when you're confirmed.** The band says "Confirmed the evening before". Three paragraphs later: "We confirm the morning of the job". For someone three hours away, or someone who has been stood up, that is the one thing to get right.
Do: evening before, everywhere.
[broken] High.

**6. The property manager has nowhere to go.** Home and Vaughan. "Shops, offices and condos" offers weekly, every two weeks or monthly, which is a storefront. Nothing on low-rise apartments, one contact, one invoice, access, notice to residents or a certificate made out to the owner. The form's choices are "Shop or office" or "High-rise". Vaughan mentions "the new towers around the Metropolitan Centre", and I found no line on any page I read saying rope work goes to partners.
Do: add "Apartment or condo building" to both forms, with a box for more than one address. Give buildings their own page at `/buildings/`, led by the photo from 1, which is exactly this job. Draft: "Low-rise buildings, done from the ground. Before the first visit we send the insurance certificate and WSIB clearance. You deal with one person for every building and get one invoice. Above 50 feet we bring in a rope crew, and we'll tell you who." Ask Sam on one contact, one invoice and naming the owner on the certificate.
[weak] High.

**7. In December the site tells people they're too late, then leaves them there.** Home and Barrie, 390 px, 22 December. The home gutter section says "October is the month to book". On Barrie the calendar line sits past the end of the Outside glass and Gutters bars, while the FAQ says "Usually within the week". The winter guide says frozen gutters can't be done safely. Someone wanting both before family visits can't tell what is possible.
Do: the page already knows the date. Add one line under the hero buttons and in the gutter section that changes by season. December to March: "Right now: inside glass any day, outside glass when it's above zero. Gutters start again in April, and we can hold you a date." Ask Sam for the four seasonal lines.
[upgrade] High.

**8. No way to say when you need it.** Both forms. "Before family comes" is the whole reason one of these people is here.
Do: optional field after the job: "Need it by a certain day?", plain text. Repeat it back in the thank you message.
[weak] High.

**9. There are no service pages.** `public` holds towns and guides only. A person who wants gutters gets a closed grey panel and three bullets. "Services" in the menu lands on the list with only Window cleaning open.
Do: start with `/gutters/` and `/buildings/`. Gutters gets the before and after slider, what's included, what happens to the mess, winter, and the form with Gutters already ticked.
[upgrade] High.

**10. Show the texts people will get.** New section on home, near "How it goes". The site says it confirms the night before. Nobody has seen it happen.
Do: three short messages set as plain text, in the words the crew really sends: the night before, on the way, and done. For example: "Hi Karen, we're at your place tomorrow between 9 and 10. Text back if the dog needs to be in." This answers the no-show, the dogs and the cottage in one go. Use real wording from Sam's phone with the name changed.
[upgrade] High.

**11. "Being late" and "dogs" are never answered.** The only mention of dogs is grey hint text inside the notes box. Nothing says what happens if the crew is late.
Do: two FAQ entries on home and towns. "What if you're running late?" "You'll hear from us before your hour starts." "I have a dog, or a locked gate." "Tell us when you book and we'll text before we open it." Ask Sam.
[weak] High.

**12. On a phone, the number is hard to find once you scroll.** Home and Barrie, 390 px. The top bar has Free quote and a menu. The menu has no phone number. The Call, Text, Free quote bar only appears when you scroll back up, and it says "Call" with no number. Going down either page I never saw it.
Do: a phone button in the top bar beside Free quote, the full number at the top of the menu, and the bottom bar always on after the hero, reading "Call (647) 561-9500".
[weak] High.

**13. The Barrie page opens with a street map.** 390 x 844. The map fills the top half, then three lines of headline and a paragraph about minerals. The Call button starts at about 808 px, so it's cut off at the bottom, and with Safari's bars showing it will be off screen.
Do: on phones cut the map to about 200 px, shorten the paragraph to two lines, and get Call and Text fully above 640 px.
[weak] High for Barrie. The other towns share the layout but I didn't look at them.

**14. The form accepts half an address and never asks the town.** From the code. Any four characters pass, so "12 M" goes through. On the home page nothing records the town, and phone autofill for this field fills the street only. "14 Maple Street" could be in any of 18 towns.
Do: label it "Street address and town", hint "14 Maple Street, Barrie", and if there's no town in it ask "Which town is that in?" without blocking. Change the error from "So we know where to look" to "We need the street and the town".
[broken] High.

**15. A work number with an extension is refused.** From the code. "905 555 1212 x204" counts as 13 digits and gets "Ten digits, with the area code".
Do: read the first ten digits and keep the rest as the extension.
[broken] High.

**16. It promises replies on Christmas morning.** From the code: Monday to Saturday, 7 to 6, no holidays. On Friday 25 December it will say "We're open now, until 6pm." At 5:55 pm it still says "today, usually within a few hours".
Do: a short list of holidays that shifts the message to the next working day, and after 4 pm say "this evening or first thing tomorrow".
[broken] High.

**17. "Free quote" jumps past the form in front of you.** Home, 390 px. The first form is right under the headline. The button in the bar goes to the other form at the bottom, about 10,000 px down, and anything typed in the first one doesn't carry over.
Do: if the first form is on screen, put the cursor in it. Copy what's typed from one form to the other.
[weak] High.

**18. Let people send a photo instead.** Home, towns, thank you message. The site says most jobs don't need a visit, so say how that works.
Do: beside the form, "Or text us a photo of the front and back". The link opens a message that already says "Hi, I'd like a price for" plus the town and job. The form's failure message already builds a text this way.
[upgrade] High.

**19. The photos don't say where or what.** Home and Barrie, 390 px. "No stock photos. These are all ours." sounds defensive, then gives no town and no job. The first one on a phone is red siding, an air conditioner and bare foundation. Town pages show one house with no caption, so people will assume it's in that town.
Do: a small caption on each: "Two storey, inside and out, Barrie". Towns have to come from Sam because the files carry no place or date. Until then, take the lone photo off any town page where he can't confirm it. Lead the strip with the tall living room windows.
[weak] High.

**20. Show a real hand with a real tool.** Home, by hand section. The soapy window is drawn, while `src/originals/squeegee-1.jpg` is a real close-up of a hand working a wet pane at ground level, and it isn't used.
Do: keep the demo. Put that photo under the "By hand" words, cropped to the lower two thirds, and the photo from 1 under "By pole".
[upgrade] Medium. The photo is honest, not beautiful.

**21. The guides have no author.** All seven, from the words. A stranger gets good advice from nobody, then three more guides, then a form.
Do: under the title, "Written by Sam, who runs the crew" and the month it was last checked. After the first section, one line: "In Barrie, Newmarket or Muskoka? We do this." with links. Move the form above the three other guides. Ask Sam.
[upgrade] High.

**22. Town pages follow one mould.** Vaughan "are four different jobs", Newmarket "all need something different", Mississauga "Each one needs something a little different", Hamilton "is four cities in one". Then "salt spray to match", "gutters to match", "dust to match". "Each of these is a bit different to look after" is on 15 pages. Read two towns and it feels generated.
Do: open each town with what we do there and how to book. Keep only neighbourhood lines that tell you something about the windows or gutters, and drop the rest.
[weak] High.

**23. The site disagrees with itself on facts.** (a) Home says soft wash for "stone", the washing guide says stone gets high pressure. (b) Barrie says "twice a season" and "once a season", its FAQ says every three months and twice a year. (c) The gutter guide says "we don't sell you the repair", the winter guide says small fixes "can usually be sorted while we're there". (d) Several pages say a full gutter becomes an ice dam, while the winter guide correctly says attic heat causes it and a full gutter makes it worse.
Do: pick one answer for each. Fixes are in the table.
[broken] High.

**24. The town form has no title.** Barrie, 390 px. Four empty boxes with no heading. Home has "Get your free quote" and "One price in writing, usually the same day."
Do: use the same two lines on town pages.
[weak] High.

**25. Small type where older eyes need it most.** From the stylesheet: form labels, errors and fine print are 14 px, promises are 15.5 px. Closed service names are grey and look switched off.
Do: labels and errors 16 px, promises 17 px, service names white.
[weak] Medium.

**Don't lose:** the four promises, the gutter before and after, treating hand and pole as a real choice, and the failed form that turns into a ready written text.

## The five people

**Barrie homeowner, two dogs, once stood up.** Wants to know: both jobs, by when, and will you show? The one-hour window is the best line on the page for this person. Stops at the map, the minerals paragraph, "October is the month to book" and no answer on late or dogs. Would send it if there were a "need it by" box and they could see the night-before text. (7, 8, 10, 11, 13)

**Muskoka cottage, weekends only.** "Work with your caretaker when you're not there", lockboxes and gate codes are what they came for, and they're there. Stops at evening or morning, and at a guarantee that ends before Friday. Also wonders if the water needs to be on. Would book after "we text you photos when it's done". (4, 5, 10)

**Vaughan property manager, three low-rises.** Looks for paperwork, one name and proof of a building like theirs. Finds a storefront schedule, no email box and "High-rise". Likely leaves for a company with a page for buildings. (1, 2, 6, 15)

**Newmarket, 74, would rather call.** The number is right there on the first screen, which is good, then disappears. Reads "By hand or by pole. Your call." and warms up, then meets "Poles reach 40 feet". Calls if told plainly the upstairs can be done by hand and who picks up. (1, 3, 12, 25)

**Stranger from a guide.** Trusts the advice, especially the vinegar steps and "stop, you're past what vinegar can do". Then asks who wrote it and whether they come to my town. The page doesn't say until the end. (1, 21)

## Better sentences

| Page | Now | Why | Better |
|---|---|---|---|
| Home | Windows, gutters and exterior surfaces for homes and businesses across the GTA, York Region, Halton, Simcoe County and Muskoka. | "Exterior surfaces" is vague, five regions is a list | Windows, gutters and power washing, from Hamilton up to Huntsville. One price in writing, and a one-hour arrival window confirmed the night before. |
| Home, towns | The quote is the invoice | Sounds like the quote is a bill | The price we quote is the price you pay |
| Home | The pressure suits the surface, so stone gets one thing and cedar gets another. | Says nothing | High pressure for concrete and interlocking. A gentle soft wash for cedar, siding and stucco. |
| Home | Soft wash for siding, composite and stone | Clashes with the guide | Soft wash for siding, stucco, cedar and stone veneer |
| Home | Every downspout flushed, not just the troughs | "This, not that" is a tell | Every downspout flushed until it runs |
| Home | Damage pointed out, not ignored | Same | We tell you about anything loose or rotting |
| Home | ...come off every pane, without a scratch on the glass. | A promise nobody can make | ...come off with tools that are safe on new glass. |
| Home | October is the month to book. Clear it before the first hard frost and winter has nothing to freeze. | Stale ten months a year, and showy | The best time is October, once most of the leaves are down and before it freezes. |
| Home | No stock photos. These are all ours. | Defensive | Some of the places we've cleaned. |
| Home | Pick your town for what the weather there does to glass and gutters, when to book, and a quick quote. | Hard to read aloud | Pick your town to see when to book and get a price. |
| Home, towns | Good questions. | Pats itself on the back | What people ask us |
| Home, towns | You'll usually hear back within a few hours. We answer Monday to Saturday, 7am to 6pm. Send it now and you'll hear from us this morning. | Two promises in three sentences | Send it now and you'll hear from us this morning. We answer Monday to Saturday, 7am to 6pm. |
| Home | Every quote is based on the actual job: how many panes, how many storeys... | Said again in the FAQ | Cut it here |
| Barrie | Lake minerals off Kempenfelt Bay, a hard freeze-thaw and a long salt season. Barrie is tougher on glass and gutters than most of Southern Ontario, and we come equipped for it. | Weather report, then a boast | Windows and gutters in one visit, anywhere in Barrie. One price in writing, and a one-hour arrival window confirmed the night before. |
| Barrie | What Barrie does to a house | Odd and a bit grim | Near the bay, and away from it |
| Barrie | Barrie gets a mix that most of Southern Ontario doesn't: spray off Kempenfelt Bay, temperatures that can swing 30 degrees in two days, and months of road salt off Highway 400. | Overbuilt | Two things dirty the glass here: road salt all winter, and spray if you're close to the bay. |
| Barrie | Glass hazes over within weeks of a tap-water clean, and gutters go into winter carrying more than they should. | Can't be backed, and vague | Tap water dries with white spots. We filter ours, so it doesn't. |
| Barrie | ...we plan those homes twice a season. Inland, in Holly or Sunnidale, once a season usually does it. | "Season" is unclear and the FAQ disagrees | On the water, every three months. Everywhere else, spring and fall. (Ask Sam) |
| Barrie | ...so the inside glass up there needs the right setup. | Vague | If you have a tall window over the stairs, tell us and we'll bring the ladder for it. (Ask Sam) |
| Barrie | Spray and humidity off Kempenfelt Bay carry minerals | Humidity doesn't carry minerals | Spray off Kempenfelt Bay has minerals in it |
| Barrie | A gutter that's packed in November is an ice dam in January and a wet ceiling in March. | Overclaims, and it's on several pages | A gutter that's full in November holds ice all winter, and that makes leaks more likely. |
| Barrie | Family homes off Bayfield Street, close to the north-end plazas. | Nothing about windows | Cut it, or add something true about the glass |
| 15 towns | Interior and exterior window cleaning, gutters and power washing, for homes, shops and buildings. | Written for Google | Cut |
| 15 towns | Each of these is a bit different to look after. If you don't see your street, ask. | Filler | We go to all of these. Not on the list? Ask. |
| Muskoka | We confirm the morning of the job and send you a note when it's done, because you might be three hours away. | Clashes with "evening before" | We confirm the night before and text you photos when it's done, since you might be three hours away. (Ask Sam on photos) |
| Muskoka | ...a clean in July makes a difference you'll notice at breakfast. | Cute | Right on the water, add one in July. |
| Muskoka | The west shore of Lake Rosseau, with big docks and bigger windows. | Brochure | The west shore of Lake Rosseau, mostly large waterfront cottages. |
| Newmarket | Stonehaven two-storeys, Glenway bungalows and the old houses off Main Street all need something different. We do the windows, gutters and outside surfaces on all of them. | The mould, plus "outside surfaces" | Windows, gutters and power washing anywhere in Newmarket. The old glass off Main Street is always done by hand. |
| Newmarket | Poles reach 40 feet, so most homes don't need a ladder and everything dries without streaks. | Wrong thing to say to someone who dislikes poles | By hand or by pole, you choose. The pole reaches 40 feet, so upstairs can be done without a ladder if you'd rather. |
| Newmarket | Newmarket's clay soil stains interlocking faster than most places | Can't be backed | Clay gets tracked onto interlocking and stains it |
| Newmarket | In a bad week in fall, those gutters can fill in days. | Muddled | One windy week in October can fill those gutters. |
| Newmarket | Done properly it looks the way it did when it went in. | Overpromise | The dirt comes off and the sand stays where it is. |
| Newmarket | ...with salt spray to match. | A phrase used on three towns | ...and they get a lot of salt off Yonge. |
| Vaughan | Thornhill, Woodbridge, Maple and Kleinburg are four different jobs... We're set up for each. | The mould | Windows and gutters for houses, shops and low-rise buildings across Vaughan. One price in writing before anything is booked. |
| Vaughan | Vaughan never stops building. | Slogan | There's a lot of new building in Vaughan. |
| Gutter guide | ...turns into an ice dam in January and a stain on the ceiling in March. | The winter guide says otherwise | ...holds ice all winter, and that's when water starts getting in. |
| Gutter guide | ...before the first big thunderstorm finds it. | Flourish | ...before the first big thunderstorm. |
| Gutter guide | If they fall, it can land on you. | Reads as if they fall on you | If someone gets hurt and they aren't covered, the claim can come to you. |
| Gutter guide | A wet ladder and a heavy bucket is how people get hurt. | Grammar | A wet ladder and a heavy bucket are how people get hurt. |
| Gutter guide | Glen Abbey, Lorne Park and Hills of St. Andrew all fill early. | A stranger doesn't know the towns | Glen Abbey in Oakville, Lorne Park in Mississauga and Hills of St. Andrew in Aurora all fill early. |
| Gutter guide | We tell you what's there, we don't sell you the repair | Clashes with the winter guide | We tell you what we find. Small things we can often fix while we're there. (Ask Sam) |
| Hard water guide | This is the step that usually gets skipped. | A dig nobody can back | Skip this and the spots come back. |
| Hard water guide | Water with nothing in it dries with nothing left behind, so the glass can air dry and come up clear. | Says it twice | So the glass can dry on its own and stay clear. |
