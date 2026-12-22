# Where everything stands, 22 Dec 2026, 8:55 am

One person at a time from here. No agent swarms (Sam: "none of that swarm bullshit, it used so much so quick").

## Done and on preview
- **Ontario** https://owc-website--redesign-5yzzhoto.web.app, repo owc-site, branch redesign (7d4dae3). Squeegee demo and droplets removed, two real photos on a slant instead. New hero, one photo per town, texts section, new quote form.
- **Collingwood** https://cwc-website-27c1f--redesign-ykat1md4.web.app, repo cwc-site, branch redesign-preview (90ddf90). Real photos lead every service page. Drawn pictures only for lights, garage and ice behind a gutter. Sam: "wow... looks incredible".
- Master copies are in the cloud workspace: /home/claude/sites/{owc,cwc}-redesign. Build: `OFFLINE=1 python3 src/build.py`. Photos: `node src/photos.mjs`. Serve public on 5185 / 5184. Ship: `/home/claude/swarm/pack.sh owc-redesign owc`, commit the parts to ~/crewdocket/.xfer on the Mac, then `bash ~/sites/tools/land.sh owc "message"` there.

## Next, in this order
1. **Go-live prep for both window sites** (nothing goes live until Sam says):
   - firebase.json sends X-Robots-Tag noindex on both. Needs a live version without it, plus `build.py --live`.
   - Ontario: copy the live google-site-verification tag (wlNPuoiDn4zAkSgk0Aq7XXjTrp7K8-hW-VP76wQOQKc) and the live redirects (56 or more, list in reviews/owc-tech.md number 2). Get the full list from the live project if possible.
   - Collingwood: check the live redirects and verification the same way.
   - Ontario 404: "Free quote" goes nowhere, point it at /#quote. Ontario needs a privacy page. www.ontariowindowcleaning.ca has no DNS.
   - Leads: the new forms keep a second copy in Firestore pendingLeads like the live sites do, but only on the .ca address. One real test quote per site after launch.
2. **Rest of the Ontario reviews**: reviews/owc-design.md, owc-customer.md, owc-tech.md. Open ones worth doing: links from guides to towns, photos inside guides, chart labels for screen readers, town chart by real frost dates, service pages (/gutter-cleaning/ and others), Barrie "How often" answers now agree.
3. **Exteriors**: facts are in EXT-FACTS.md and EXT-FACTS-LEAD.md. Photo prep and fonts are in ext-redesign. No layout written yet. The current review link shows a client's house number in three pictures, so replace it soon.
4. **CrewDocket app**: unfinished new look on branch wip/docket-app (tokens, Docket, Stamp, Slip, new shell started). Never compiled or checked. Only Today, Schedule, Money, Sales, Crew, Comms, Clients, Settings, Admin and the public pages are live screens; Dashboard, Jobs, Calendar, Invoices, Quotes and Leads.svelte are dead.
5. **CrewDocket website**: unfinished new home page on branch web-redesign (site/scripts/build-home.mjs, styles/docket.css, js/docket.js). Not checked.
6. Final look over all five, one fresh reviewer at the very end, then ask Sam what goes live.

## Sam said on 22 Dec
- Both sites "look so much better than before in this direction". There are "a couple layout and formatting things" he didn't name. Keep hunting for them.
- Final look at everything before going live.
- Real photos lead. No renders unless there's no photo and it explains something.

## Ask Sam
- Is "it's Sam" fine in the sample texts? Which town was each job photo in? Any real photos of the garage job or this year's lights?
