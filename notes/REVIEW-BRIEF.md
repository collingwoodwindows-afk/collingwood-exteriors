# Brief for anyone reviewing one of Sam's sites

Sam Cullen, 29, runs home service businesses around Barrie and Collingwood, Ontario: Collingwood Window Cleaning, Ontario Window Cleaning, Collingwood Exteriors (stone, decks, railings) and CrewDocket (software for crews like his). Everything here is a PREVIEW. Nothing goes live until he says so.

## What he wants (his words, tidied)
- Best in class at every turn. A "500 million dollar company" feel, but it's a home service business: clear, warm, quick to use.
- Real photos lead. No renders or AI pictures, except where no photo can exist and the drawing explains something.
- Nothing generic or AI looking. No template cards, no all-caps labels over headings, no 01/02/03, no arrows on links, no fade-up on everything.
- Copy sounds like a person who does this work. No dashes used as punctuation, no hype, no claims nobody can back.
- Don't only follow a list. Keep finding new ways to raise the level. No pigeonholing.
- He loved the Ontario site's level of detail. That's the bar.

## Settled. Don't raise these
- No prices anywhere on the window sites. No price calculator.
- Windows are cleaned by hand AND by pole. Always both.
- $2M insured, WSIB: true, stays.
- Phone (647) 561-9500 on both window sites. Same crew behind both.
- No carpet cleaning, no snow removal.
- Ontario's hero is a squeegee wipe over a soapy window. Collingwood's hero fades between photos with water below. He likes both. Improve them if you can, don't replace them.
- noindex is on because it's a preview.
- Ontario has no reviews or customer names on it because none are confirmed. Don't suggest inventing any.
- Rope work above 50 feet is done by partners, and says so.

## How to look
- The box has 2 cores shared by many agents. Wrap every browser run: `python3 /home/claude/swarm/gate.py node …`. One at a time. Close browsers. No background loops. Never stop a process you didn't start.
- Tools (playwright-core, both engines work): `cd /home/claude/sites/tools`
  - one screen at a real scroll position: `node at3.mjs webkit|chromium URL OUT.jpg WIDTH HEIGHT SCALE SELECTOR_OR_Y SETTLE_MS`
  - a whole page as a sheet of screens: `node walk2.mjs webkit|chromium URL OUT.jpg WIDTH HEIGHT SCALE COLUMNS`
  - or write your own small playwright script in your own folder (import from /home/claude/sites/tools/node_modules/playwright-core, chromium at /usr/bin/google-chrome).
- Look at the pictures with Read. Judge what you SEE, at 390 px wide and 1440 px wide at least. Use it too: open menus, move sliders, fill the form (never submit to the real endpoint; block network posts).
- Keep pictures in your own folder under /tmp.
- Read only. Don't edit site files, don't deploy, don't touch git, don't use Sam's Mac.

## What to write
A file with your findings, best first, at most 25. Each one:
**Title.** Page and width. What's there now, what's wrong or what's missing, and exactly what you'd do (specific enough to build: sizes, words, position). Then a tag: [broken] [weak] [upgrade] and your confidence.
Start with the three that would lift the site most. Include at least five real UPGRADES that go beyond fixing: things the best studios would have done that nobody here thought of, and that still fit a home service business. Skip anything you can't point to on the page. No compliments section, one line on what must not be lost is enough.
