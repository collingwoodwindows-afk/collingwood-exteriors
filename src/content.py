"""Every word on the Collingwood Exteriors site. Facts come from notes/EXT-FACTS.md: Mike's scope papers, the job sheet, the hour log and the dates on the photos.
If it isn't in there, it doesn't go in here. No names, no street addresses, no prices."""

NAME, TEL, TELH, MAIL = 'Collingwood Exteriors', '(705) 220-6574', 'tel:+17052206574', 'cullencontracting@gmail.com'
TOWNS = ['Collingwood', 'The Blue Mountains', 'Thornbury', 'Meaford', 'Wasaga Beach', 'Creemore', 'Clarksburg', 'Barrie']

# ---------- jobs ----------
# steps: (when, heading, [paragraphs], [(photo, alt, caption), ...], shape)
JOBS = {
 'granite-walk': dict(
  name='Granite walk', what='Granite flagstone walk, near Collingwood', h1='A foot of digging first.', place='Near Collingwood', when='May to July 2026',
  title='Granite Flagstone Walk near Collingwood | Collingwood Exteriors',
  desc='How a 350 square foot granite walk got built near Collingwood in 2026, from fourteen inches of topsoil to the river stone down the sides. Every stage, in photos.',
  lede='About 350 square feet of two-inch granite, from the porch out to the drive. Most of the work is under it.',
  card='About 350 square feet of two-inch granite, every side of every stone cut to meet the next.',
  photo=('walk-porch', 'Granite flagstone floor under a timber porch, with river stone along the edge', '50% 45%'), field=['granite-close', 'river'],
  pair=('walk', '14 May', '24 July', 'The front of the house, from the same spot in the yard'), svc='natural-stone',
  facts=[('Where', 'Near Collingwood'), ('When', 'May to July 2026'), ('Size', 'About 350 square feet'), ('Stone', 'Canadian Shield granite, two inches thick and some of it three'), ('Gaps', 'Half an inch to three quarters'), ('Edge', 'About 82 feet of concrete with rebar in it, under river stone')],
  steps=[
   ('June', 'Twelve inches down, still topsoil.', ["When the house was built, the ground around it was filled back in with topsoil. The usual dig for a walk is six to eight inches. At eight inches this was still topsoil, and it kept going to twelve, then fourteen.", "Stone laid over that sinks wherever the soil does. So all of it came out, down to sand that had never been moved. Gravel went back in, packed down in layers, then two to three inches of stone chip, screeded flat."], [('base-level', 'Stone chip screeded level in front of the porch, with a long level lying on it', 'Stone chip, screeded level and ready for the first stones.')], 'wide'),
   ('22 June to 8 July', "Granite doesn't do what you tell it.", ["You can fit limestone with a hammer and a chisel. Granite won't break where you want it to, so every side of every stone was cut on a wet saw. Where a cut looked too straight, it got chiselled by hand until it didn't.", "The first blade was gone in less than a day. It took special ones to get through the rest: three of them, and part of a fourth. About 25 square feet a day is as fast as it goes."], [('granite-raw', 'A pile of rough granite slabs', 'How it arrives.'), ('stones-loose', 'Granite pieces set out loose around the porch posts', '3 July. Set out loose, to see what fits what.'), ('porch-floor', 'The finished granite floor under the porch', '8 July. The porch floor is down.')], 'three'),
   ('20 to 22 July', 'Out to the drive, then one straight cut.', ["The walk was laid with a ragged edge all the way out. Then the edge was cut straight, right through the stones."], [('edge-ragged', 'The granite walk with uneven stones along its edges', '22 July, before the cut.'), ('edge-straight', 'The same walk with its edge cut in a straight line', 'The same day, after it.')], 'two'),
   ('28 to 31 July', "An edge you can't see.", ["Stones want to wander outward. A concrete edge with rebar in it runs down the sides just below the surface and holds them where they are. River stone goes on top, so nobody ever sees it."], [('edge-forms', 'Wooden forms, rebar and fresh concrete beside the walk', '28 July. Forms, rebar, concrete.'), ('river', 'River stone packed along the edge of the granite walk', '31 July. Covered.')], 'two')],
  end="The walk, a couple of days after the last stone went in."),
 'front-steps': dict(
  name='Front steps', what='Concrete front steps and railing, Barrie', h1='The old steps had let go.', place='Barrie', when='April to July 2026',
  title='New Front Steps and Railing in Barrie | Collingwood Exteriors',
  desc='Front steps in Barrie with lifted flagstone and a ten-inch rise, taken back to the concrete and poured again, every step the same height. With photos.',
  lede='Lifted flagstone and one step over ten inches high. Now every one is the same.',
  card='One rise was over ten inches. Now they are all seven and a half.',
  photo=('steps-after', 'New concrete front steps with black aluminum railings', '50% 50%'), field=['steps-rail', 'steps-cured'],
  pair=('steps', '10 April', '18 July', 'The front door, before and after'), svc='steps-porches',
  facts=[('Where', 'Barrie'), ('When', 'April to July 2026'), ('Each step', '7½ inches up, 11 inches deep'), ('Concrete', '2.8 yards'), ('Finish', 'Brushed on top for grip, chiselled on the faces'), ('Railing', 'Black aluminum picket')],
  steps=[
   ('April', 'Ten inches up, and loose.', ["The flagstone had lifted off the old steps, and one rise was more than ten inches. That's a stumble going up and a surprise coming down."], [('steps-tape', 'A tape measure held against the old stone step', 'Measuring the old bottom step.'), ('steps-rubble', 'Broken flagstone piled beside the stripped steps', 'Everything loose came off.')], 'two'),
   ('Then', 'Cut so the new concrete grabs.', ["Under the stone was sound concrete, so that stayed. It was ground smooth, washed with acid, and cut across so the new pour had something to hold on to. Then forms, and 2.8 yards of concrete."], [('steps-forms', 'New steps poured in wooden forms', 'Poured, and still in the forms.'), ('steps-cured', 'The new concrete steps before the railing', 'Forms off. The faces are chiselled to look like block.')], 'two'),
   ('July', 'A rail on both sides.', ["Black aluminum picket, set into the new concrete. We brought in a railing installer for this part."], [('steps-rail', 'The finished steps with black picket railings on both sides', '18 July.')], 'wide')],
  end='The same door, three months apart.'),
 'back-deck': dict(
  name='Back deck', what='Deck rebuild with bench and screen, Barrie', h1='New deck, old bones.', place='Barrie', when='May to July 2026',
  title='Deck Rebuild in Barrie | Collingwood Exteriors',
  desc='A rotted back deck in Barrie, stripped to its frame, braced, flashed at the house and rebuilt with wraparound steps and a built-in bench. With photos.',
  lede='The boards were rotten. The concrete columns under them were fine, so they stayed.',
  card='Stripped to the frame, braced, flashed at the house, and built back up with a bench and wraparound steps.',
  photo=('deck-wide', 'Finished wood deck with wide steps, a built-in bench and a dark privacy screen', '55% 60%'), field=['deck-corner', 'deck-bench'],
  pair=('deck', '8 May', '18 July', 'The corner by the hot tub steps, from the same spot'), svc='custom-decks',
  facts=[('Where', 'Barrie'), ('When', 'May to July 2026'), ('Kept', 'The sound concrete columns and the big flagstones'), ('Replaced', 'Every board, and the framing that needed it'), ('Boards', '5/4 pressure-treated, stained, on coated screws'), ('At the house', 'Metal flashing')],
  steps=[
   ('May', 'What was letting it rot.', ["There was no flashing where the deck met the house, so every rain ran down behind it. The boards had gone, and so had the steps."], [], 'pair'),
   ('Then', 'Keep what is good.', ["The boards came off and the frame got a proper look. The concrete columns were sound, so they stayed. The framing was repaired, tied down and braced across, and metal flashing went on at the house before a single new board.", "The big flagstones at the bottom of the steps were lifted, bedded on new gravel and set back down."], [('deck-flash', 'New deck boards meeting the flashing at the house wall', 'Flashing at the wall, then boards.'), ('deck-corner', 'The corner of the new deck landing on a large flagstone', 'The steps land on the old flagstone, reset.')], 'two'),
   ('July', 'Somewhere to sit.', ["Wide steps wrap the corner so you can come off it anywhere. The corners are mitred, like a picture frame, and so is the border round the hot tub. The bench has a back, and the screen behind it keeps the neighbours out of dinner."], [('deck-bench', 'Built-in wood bench with a tall back on the finished deck', 'The bench.'), ('deck-door', 'New wood steps up to the patio door', 'Two steps up to the door.'), ('deck-tub', 'Hot tub set into the deck behind dark privacy screens', 'The hot tub corner.')], 'three')],
  end='Same flagstones, new steps.'),
 'stone-porch': dict(
  name='Stone porch', what='Stone porch and steps, Barrie', h1='Wood came off, stone went on.', place='Barrie', when='June to November 2025',
  title='Stone Porch and Steps in Barrie | Collingwood Exteriors',
  desc='A tired wood porch in Barrie rebuilt with stone piers, a stone front and three black stone steps over the summer and fall of 2025. Photos from June to November.',
  lede='Stone around the posts, stone along the front, and three steps with black stone treads.',
  card='Wood panels off, stone around every post, and three new steps with black treads.',
  photo=('porch-front', 'Porch with stone piers and three black stone steps up to the front door', '50% 55%'), field=['porch-steps', 'porch-scratch'],
  pair=('porch', '9 June', '21 October', 'The left corner of the porch'), svc='steps-porches',
  facts=[('Where', 'Barrie'), ('When', 'June to November 2025'), ('Posts', 'Kept, with stone built up around them'), ('Steps', 'Poured concrete with black stone treads'), ('Front', 'Stone along the full width')],
  steps=[
   ('June to August', 'Off with the old.', ["The slat panels and the old wood trim came off first. The timber posts were staying, so the stone had to be built around them."], [('porch-old', 'The porch with its panels off, the old wood steps still in place and a brown dog standing between the posts', 'Panels off, old steps still there. Dog for scale.')], 'wide'),
   ('September', 'Something for the stone to hold.', ["Each post got metal lath and a coat of mortar, combed while it was wet. The ridges are what the stone grabs. Then the stone went up from the floor, one course at a time."], [('porch-scratch', 'Combed grey mortar on a porch post', '4 September. Combed mortar.'), ('porch-mid', 'Stone built halfway up the porch posts', '15 September. Going up.')], 'two'),
   ('October and November', 'Three steps, then the treads.', ["The old wood steps came out and new ones were formed and poured against the porch. The black stone treads went on in November."], [('porch-form', 'Fresh concrete steps in wooden forms against the porch', '3 October. Poured.'), ('porch-steps', 'Black stone treads on the finished steps', '16 November. Treads on.')], 'two')],
  end='June to October, from the same corner.'),
 'herringbone-patio': dict(
  name='Herringbone patio', what='Herringbone patio, near Collingwood', h1='Every edge, cut at 45.', place='Near Collingwood', when='2026',
  title='Herringbone Paver Patio near Collingwood | Collingwood Exteriors',
  desc='A herringbone paver patio near Collingwood, with a border cut at 45 degrees all the way round and a concrete edge you can\'t see. Photos from the first row on.',
  lede='Round the back of the house with the granite walk. A pattern that makes you earn the border.',
  card='Round the back of the granite walk house. Every paver that meets the border is cut at 45 degrees.',
  photo=('patio-done', 'Finished herringbone patio behind a dark board house', '45% 70%'), field=['patio-field', 'patio-concrete'], pair=None, svc='natural-stone',
  facts=[('Where', 'Near Collingwood'), ('When', '2026'), ('Pattern', 'Herringbone, with a border'), ('Border cuts', '45 degrees'), ('Edge', 'Concrete')],
  steps=[
   ('First', 'Start square to the house.', ["Herringbone shows every mistake. If the first row is out by a little at the wall, it's out by a lot at the far end, so the first row takes the longest."], [('patio-start', 'The first rows of herringbone pavers on a screeded base', 'The first rows, on screeded chip.')], 'wide'),
   ('Then', 'The border is the job.', ["The pattern runs on the diagonal, so every single paver that touches the border has to be cut at 45 degrees. A concrete edge goes in around the outside, then the ground comes back up over it."], [('patio-field', 'Close view of the herringbone pattern', 'The field.'), ('patio-concrete', 'The corner of the patio with a fresh concrete edge', 'The edge, before the soil went back.')], 'two')],
  end=''),
 'marina-docks': dict(
  name='Marina docks', what='Marina docks, Barrie', h1='More than 360 hours of dock.', place='Barrie', when='2025 and 2026',
  title='Marina Dock Rebuild in Barrie | Collingwood Exteriors',
  desc='More than 360 hours at a marina in Barrie. An L-shaped dock taken apart over the water and put back with steel bracing, new framing and new boards.',
  lede='Two seasons at a marina in Barrie, one dock at a time, with the boats still in.',
  card='Taken apart over the water in July 2026 and put back with steel in it.',
  photo=('dock-done', 'New L-shaped wood dock at a marina', '50% 60%'), field=['dock-stripped', 'dock-big'], pair=None, svc='custom-decks',
  facts=[('Where', 'Barrie'), ('When', '2025 and 2026'), ('Hours', 'More than 360'), ('Frame', 'Steel bracing and ties')],
  steps=[
   ('10 July', 'Down to the posts.', ["The big deck was rebuilt in June. The <span class=nb>L-shaped</span> dock was next, and the only way to see what was holding it up was to take it apart."], [('dock-stripped', 'The old dock frame opened up over the water', '10 July.'), ('dock-water', 'Old dock framing over clear water', 'Not much left holding on.')], 'two'),
   ('19 to 21 July', 'Steel in it this time.', ["New framing went in with steel bracing and ties, then new boards. Eleven days from the first board off to the last one on."], [('dock-boards', 'New boards on the L-shaped dock', '19 July.'), ('dock-done', 'The finished L-shaped dock with a small boat tied up', '21 July.')], 'two')],
  end=''),
}
JOB_ORDER = ['granite-walk', 'front-steps', 'back-deck', 'stone-porch', 'herringbone-patio', 'marina-docks']
TABLE = dict(name='Harvest table', place='Near Collingwood', when='Fall 2026', card='An old fir table headed for the firewood pile. Mike wrote this one up himself.', photo=('table', 'Restored harvest table with a whitewashed top', '60% 55%'))

# ---------- services ----------
SERVICES = {
 'natural-stone': dict(
  name='Stone walks and patios', nav='Stone', pick='Walk or patio', what='Stone walks and patios around Collingwood', h1='Flat starts underneath.', job='granite-walk', jobs=['granite-walk', 'herringbone-patio'],
  title='Stone Walks and Patios in Collingwood | Collingwood Exteriors', desc='Granite and flagstone walks, paver patios and porch floors around Collingwood and Barrie, built up from solid ground. See what went under a real one.',
  lede='Granite and flagstone walks, porch floors, herringbone patios. We dig until the ground is solid, then build back up.',
  photo=('walk-long', 'A granite flagstone walk running out from a porch', '50% 60%'), field=['granite-close', 'patio-done', 'flag-gold'],
  h2='What we build in stone.', does=[('Front walks', 'Granite or flagstone, irregular or cut, from the drive to the door.'), ('Porch and entry floors', 'Stone right up to the threshold, so there is no lip to catch a toe on.'), ('Patios', 'Flagstone, or pavers in herringbone with a proper border.'), ('Edges', 'Concrete with rebar in it, hidden under river stone or soil.')],
  qas=[('How deep do you dig?', "Until it's solid. Six to eight inches is the usual answer, but on the granite walk near Collingwood it was twelve to fourteen, because the ground around the house had been filled with topsoil."), ('Granite or limestone?', "Limestone splits where you ask it to, so it goes down faster. Granite is harder and has to be cut on a wet saw, every side. It takes longer, and it's very hard to wear out."), ('Can you reuse the stone I have?', "Often. Good stone usually outlasts what's under it. If yours is sound, we can lift it, fix the ground, and set it back down."), ('When can you start?', "Once the ground has thawed and dried, usually late April or May. Winter is a good time to have us out to look, so you're not at the back of the line in spring.")],
  gallery=[('flag-gold', 'Flagstone patio with a low stone wall', 'Flagstone patio, Barrie'), ('arbour', 'Flagstone path under a log arbour', 'Flagstone path and log arbour, Barrie'), ('granite-warm', 'Granite walk in low sun', 'Granite walk, near Collingwood'), ('patio-field', 'Herringbone pavers', 'Herringbone patio, near Collingwood')]),
 'steps-porches': dict(
  name='Front steps and porches', nav='Steps', pick='Steps or porch', what='Front steps and porches around Collingwood and Barrie', h1='Every step the same.', job='front-steps', jobs=['front-steps', 'stone-porch'],
  title='Front Steps and Stone Porches | Collingwood Exteriors', desc='Front steps poured new, stone porches and stone-faced posts around Collingwood and Barrie. Real before and after photos, taken from the same spot.',
  lede='Concrete steps, stone treads, stone porches. Your feet notice a step that is half an inch off before you do.',
  photo=('porch-front', 'Porch with stone piers and black stone steps', '50% 55%'), field=['steps-after', 'porch-scratch', 'porch-steps'],
  h2='What we do at the front door.', does=[('New steps', 'Formed and poured, with an even rise all the way up and a brushed finish for grip.'), ('Stone treads', 'Stone set on a solid step, instead of stone set on hope.'), ('Stone porches', 'Piers around the posts and stone along the front.'), ('Repairs', 'If what is underneath is sound, we keep it and fix the top.')],
  qas=[('My steps are crumbling. Do they have to come out?', "Not always. In Barrie the stone on top had failed but the concrete under it was fine, so we stripped it, cut it for grip and poured over it. We'd have to see yours."), ('What makes a good step?', "All of them being the same. Around seven and a half inches up and eleven deep is comfortable for most people. The one that's different is the one that gets you."), ('Can you put a railing on at the same time?', "Yes, and it's the best time. The posts want solid concrete to stand on, so it helps to know where they're going before the pour."), ('Can you do it while we live there?', "Yes. You'll need another door for a while, because fresh concrete can't be walked on.")],
  gallery=[('porch-night', 'The porch at night, part way through the stonework', 'Stone porch, Barrie, part way through'), ('steps-rail', 'Concrete steps with black railings', 'Front steps, Barrie'), ('porch-mid', 'Stone going up around porch posts', 'Stone porch, Barrie, September 2025')]),
 'custom-decks': dict(
  name='Decks and screens', nav='Decks', pick='Deck', what='Decks, benches and privacy screens around Collingwood and Barrie', h1='Good boards need good bones.', job='back-deck', jobs=['back-deck', 'marina-docks'],
  title='Decks and Privacy Screens in Collingwood | Collingwood Exteriors', desc='Decks built and rebuilt around Collingwood and Barrie, with flashing at the house, braced frames, wide steps, benches and privacy screens. See a real one.',
  lede='New decks, tired decks, benches, screens and docks. We look at the frame first, because that is the part that decides.',
  photo=('deck-wide', 'Finished deck with wide steps and a built-in bench', '55% 60%'), field=['deck-bench', 'deck-corner', 'dock-done'],
  h2='What goes into one.', does=[('Flashing', 'Metal where the deck meets the house, so water runs over it and not behind it.'), ('Ties and bracing', 'So it doesn\'t sway when everybody walks to the same corner.'), ('Mitred corners', 'Boards that meet like a picture frame, with no end grain showing.'), ('Steps, benches and screens', 'Wide steps you can sit on, a bench with a back, and a screen where you want one.')],
  qas=[('Can you save my deck?', "Sometimes. If the posts and frame are sound we can keep them and replace what isn't. On the one in Barrie the concrete columns were good, so they stayed."), ('Why do decks rot at the house?', "Usually no flashing. Rain gets in behind the first board and sits there. It's the first thing we look for."), ('Pressure treated, cedar or composite?', "The deck in Barrie is pressure-treated lumber with a stain on it. We'll talk through what each costs, how it wears and what it needs from you."), ('Do I need a permit?', "It depends on the height, the size and the town. We'll check for yours before anything gets built.")],
  gallery=[('deck-tub', 'Hot tub set into a deck behind dark screens', 'Back deck, Barrie'), ('deck-screen', 'Outside of a dark privacy screen', 'The screen, from outside'), ('dock-big', 'A large new deck over the water at a marina', 'Marina deck, Barrie'), ('deck-door', 'Wood steps up to a patio door', 'Back deck, Barrie')]),
 'railings': dict(
  name='Railings', nav='Railings', pick='Railings', what='Aluminum and glass railings around Collingwood and Barrie', h1='Picket or glass.', job='front-steps', jobs=['front-steps'],
  title='Aluminum and Glass Railings in Collingwood | Collingwood Exteriors', desc='Black aluminum picket and glass railings for front steps, porches, decks and terraces around Collingwood and Barrie. Compare the two and get yours measured.',
  lede='Black aluminum on the steps. Glass where there is something to look at. Plenty of houses want one of each.',
  photo=('steps-rail', 'Black aluminum picket railings on new front steps', '45% 50%'), field=['rail-deck', 'rail-steps', 'rail-view'],
  h2='Which one goes where.', does=[('Picket', 'Black aluminum uprights. Good on steps and stairs, easy to keep clean, and it suits brick, stone and stucco.'), ('Glass', 'Clear panels in a black frame. Good on a deck or terrace where a picket would be standing in the view.'), ('Both', 'Glass along the deck, picket down the stairs, in the same black.'), ('What it stands on', 'Posts need concrete, stone or framing that can take a shove. If yours can\'t, that gets fixed first.')],
  qas=[('Do I need a railing by law?', "Usually once there's enough of a drop. The height it kicks in at, and how high the rail has to be, are in the building code. We'll tell you what applies to yours when we measure."), ('Can you replace an old wood or iron one?', "Yes. The old one comes off, we check what the posts will stand on, and the new one gets measured to fit."), ('Does glass show every fingerprint?', "It shows some. If you've got small kids and a dog, picket might be kinder. One of us also runs a window cleaning company, so there's that."), ('Who puts it in?', "On the steps in Barrie we brought in a railing installer to work alongside us. You still deal with us from start to finish.")],
  gallery=[('rail-view', 'Glass railing along a terrace above the water', 'Glass, along a terrace'), ('rail-deck', 'Glass around a deck with picket down the stairs', 'Glass on the deck, picket on the stairs'), ('rail-steps', 'Black picket railings on curved concrete steps', 'Picket, on front steps'), ('rail-veranda', 'Glass railing around a covered veranda', 'Glass, on a veranda'), ('rail-dusk', 'Glass railing on a raised deck at dusk', 'Glass, on a raised deck'), ('rail-porch-glass', 'Glass panel meeting a picket stair rail on a porch', 'Where the two meet'), ('rail-porch', 'Black picket railing on a concrete porch', 'Picket, on a porch')]),
 'landscape-lighting': dict(
  name='Lighting', nav='Lighting', pick='Lighting', what='Landscape lighting around Collingwood', h1='Wire first, then stone.', job='granite-walk', jobs=['granite-walk', 'stone-porch'],
  title='Landscape Lighting in Collingwood | Collingwood Exteriors', desc='Path, step and tree lighting around Collingwood and Barrie, planned before the stone goes down so nothing has to be cut open later.',
  lede='Path lights, step lights, lights up into the trees. The best time to run the wire is before anything is on top of it.',
  photo=('porch-night', 'A stone porch lit up at night', '50% 45%'), field=['walk-long', 'arbour'],
  h2='Where light earns its keep.', does=[('The way in', 'From the car to the door, so nobody is walking up by the light of a phone.'), ('Steps', 'Every change in height. This is the one that matters most.'), ('Stone and trees', 'Low light across rough stone, or up into a big tree. One or two is plenty.'), ('Room for more', 'A spare wire under the walk while it is open, so adding lights later is an evening and not an excavation.')],
  qas=[('Can you light a yard that is already finished?', "Yes. We work around what's there and keep the digging small. It's just easier when the ground is already open."), ('What does running a spare wire mean?', "On the granite walk near Collingwood we planned conduit under the base with a second wire in it, enough for up to three separate zones. It costs very little while the ground is open."), ('How many lights do I need?', "Fewer than most people think. Start with the steps and the way to the door, look at it at night, then add."), ('Do you do Christmas lights?', "Our sister company does. Collingwood Window Cleaning hangs them every fall.")],
  note='That is a real photo, part way through the stonework, lit by the lights already in the porch ceiling. Low light across rough stone does the rest.', gallery=[]),
 'outdoor-tables': dict(
  name='Outdoor tables', nav='Tables', pick='Table', what='Outdoor tables, built and restored near Collingwood', h1='Built to be left outside.', job=None, jobs=[],
  title='Outdoor Tables, Built and Restored | Collingwood Exteriors', desc='Outdoor tables restored and built near Collingwood. Read how an old fir table was saved from the firewood pile and sealed to live in the weather.',
  lede='Old tables brought back, new ones built to size, and all of it sealed for full sun and rain.',
  photo=('table', 'Restored harvest table with a whitewashed top', '60% 55%'), field=['table-nail', 'table-before'],
  h2='What it takes to live outside.', does=[('Joints that move', 'Wood swells and shrinks. Boards get a gap so rain drains through and nothing cracks.'), ('Every crack sealed', 'Marine epoxy, the kind used on wooden boats.'), ('A finish for sun', 'Seven coats of marine clear on the one below, rubbed down to satin.'), ('Dry feet', 'Rubber set into the bottom of each leg, so the end grain never sits in a puddle.')],
  qas=[('Is my old table worth saving?', "If the joints are good and there's no rot, probably. Send a photo and we'll tell you honestly."), ('Can you build one to fit my patio?', "Yes. We measure the space and leave room to pull the chairs out."), ('Can it stay out all winter?', "The one below was sealed to live in full sun and rain. A cover never hurt anything, though.")], gallery=[]),
}
SVC_ORDER = ['natural-stone', 'steps-porches', 'custom-decks', 'railings', 'landscape-lighting', 'outdoor-tables']
