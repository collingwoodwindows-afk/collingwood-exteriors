/**
 * Long-form copy for each service page: what a visitor needs to decide, written
 * in the words people search with ("glass railings Collingwood", "deck builder",
 * "flagstone patio"). Keep every claim to what the crew's photos and project
 * journals show; leave out materials, brands, prices and lead times unless the
 * owners confirm them.
 */
export type ServicePage = {
  /** Three short facts shown under the cover. */
  facts: string[]
  /** One line that sums up the service, shown large. */
  lead: string
  /** Two or three paragraphs, plain and specific. */
  intro: string[]
  faqs: { q: string; a: string }[]
  /** Services that are often planned together, by slug. */
  related: string[]
}

export const servicePages: Record<string, ServicePage> = {
  'natural-stone': {
    facts: ['Patios, walkways and front steps', 'Built on an excavated, compacted base', 'Hand-cut joints, fitted on site'],
    lead: 'Stone that stays flat after the freeze.',
    intro: [
      'We build natural stone patios, flagstone walkways, stone steps and stone-clad porches across Collingwood and The Blue Mountains. Most stone problems start underground, so the work starts there too: the old soil comes out, a granular base goes in and is compacted in lifts, and the surface is set to fall away from the house.',
      'On top of that base, each stone is cut and fitted to the one beside it. The joints stay tight, water runs off instead of sitting, and the walk or patio still reads as one surface after a few winters. We also lift and re-set tired patios, re-using good stone where it is sound.',
    ],
    faqs: [
      { q: 'Do you build flagstone patios and walkways in Collingwood?', a: 'Yes. Flagstone patios, front walks, entry courts and stone steps are a large part of our work in Collingwood, The Blue Mountains and the surrounding towns.' },
      { q: 'Can you re-use the stone from my old patio?', a: 'Often, yes. Good stone usually outlasts the base under it. We look at it on the site visit, and where it is sound we lift it, rebuild the base and re-set it.' },
      { q: 'Why do some patios heave or sink?', a: 'Usually because of what is underneath: too little base, poor compaction or water with nowhere to go. That is why we dig out, build the base in compacted lifts and set a fall away from the house before any stone goes down.' },
      { q: 'Can you add a railing to new stone steps?', a: 'Yes. We install aluminum picket and glass-panel railings, so steps and railing can be planned and built together.' },
    ],
    related: ['railings', 'landscape-lighting', 'fire-features'],
  },
  railings: {
    facts: ['Aluminum picket and glass panel', 'Steps, porches, decks and stairs', 'Measured and fitted on site'],
    lead: 'The finishing line on the front of the house.',
    intro: [
      'We install aluminum railings and glass railings on front steps, porches, decks and stairs in Collingwood, The Blue Mountains, Wasaga Beach and across southern Georgian Bay. Black aluminum picket suits brick, stucco and stone and runs neatly down a set of steps. Glass panels in aluminum frames keep the view open from a deck, porch or terrace.',
      'Every run is measured on site, and each post is anchored to what it stands on, whether that is concrete, stone or deck framing. Stair sections follow the rise of the steps, and where picket meets glass the two are planned as one railing, not two products side by side.',
    ],
    faqs: [
      { q: 'Do you install glass railings in Collingwood and The Blue Mountains?', a: 'Yes. We install glass-panel railings with black aluminum posts and top rail on decks, porches and terraces across Collingwood, The Blue Mountains and southern Georgian Bay.' },
      { q: 'Picket or glass: which should I choose?', a: 'Glass keeps the view open, which suits decks, verandas and terraces. Picket suits front steps and stairs. Many of our jobs use both: glass on the landing or deck, picket down the stairs.' },
      { q: 'Can you add a railing to my existing steps or deck?', a: 'Yes. On the site visit we look at the concrete, stone or framing the posts will mount to and plan the anchoring around it.' },
      { q: 'Can you replace an old wood or wrought-iron railing?', a: 'Yes. We remove the old railing and install aluminum picket or glass panels in its place.' },
    ],
    related: ['custom-decks', 'natural-stone'],
  },
  'landscape-lighting': {
    facts: ['Paths, steps and stonework', 'Planned with the build', 'Aimed and adjusted at night'],
    lead: 'The property after dark, the way you want to see it.',
    intro: [
      'We design and install landscape lighting and outdoor lighting for paths, steps, patios and stonework in Collingwood and The Blue Mountains. Good lighting starts with how people move around the property at night: where they arrive, which steps need to be seen and which surfaces are worth showing off.',
      'When lighting is part of a stone or deck project, the wiring is planned before the base goes in, so nothing has to be cut in later. Fixtures come from our specialist supplier, and the final aiming is done after dark, with you, once the job is complete.',
    ],
    faqs: [
      { q: 'Can you add lighting to an existing yard?', a: 'Yes. We plan the wire runs around the stone, planting and decking that is already there and keep disturbance to a minimum.' },
      { q: 'Should lighting be planned with a new patio or deck?', a: 'Ideally, yes. Running the wiring before the base or framing is finished keeps it hidden and protected, and avoids cutting into new work later.' },
      { q: 'Which parts of the property should be lit?', a: 'Usually the arrival, any steps and changes in level, and one or two features worth seeing from the house. We work it out on a night walk-through rather than lighting everything.' },
    ],
    related: ['natural-stone', 'custom-decks', 'fire-features'],
  },
  'outdoor-tables': {
    facts: ['Built and restored in our shop', 'Sized to your patio', 'Finished for outdoor use'],
    lead: 'A table built to live outside.',
    intro: [
      'We build and restore custom outdoor tables, harvest tables and benches for patios and terraces around Collingwood and The Blue Mountains. Size comes from the space and the people around it: seating clearance, how the table sits on the stone and where the shade falls.',
      'Restoration is a big part of it. Our Harvest Table was headed for the firewood pile; the crew rebuilt its structure in the shop and kept the worn edges, nail holes and original joinery that made it worth saving. The project journal follows it from start to finish.',
    ],
    faqs: [
      { q: 'Can you restore an old outdoor table?', a: 'Often, yes. We look at the structure and the timber, rebuild what needs it and keep the marks that give the piece its character. Our Harvest Table journal shows one restoration step by step.' },
      { q: 'Can you build a table to a specific size?', a: 'Yes. Tables are sized to your patio, the number of people and the clearance needed to pull chairs out comfortably.' },
      { q: 'How do I look after an outdoor table?', a: 'It depends on the timber and finish. We go through the care for your piece when we deliver it.' },
    ],
    related: ['natural-stone', 'fire-features'],
  },
  'fire-features': {
    facts: ['Built into the stonework', 'Wood or gas', 'Seating planned around the fire'],
    lead: 'The place everyone ends up at the end of the night.',
    intro: [
      'We build outdoor fire pits, fire features and seat walls into the stonework of patios around Collingwood and The Blue Mountains, so the fire reads as part of the property rather than something set on top.',
      'Placement comes first: wind, distance from the house and trees, sightlines and room to move around the seating. Gas features are connected by a licensed fitter, and local rules for recreational fires are checked on the site visit.',
    ],
    faqs: [
      { q: 'Are backyard fire pits allowed in my town?', a: 'Most local bylaws allow recreational fires with conditions. We check the rules for your property on the site visit before anything is designed.' },
      { q: 'Wood or gas?', a: 'Wood gives you the real fire and crackle; gas gives instant heat with no ash or smoke. Gas lines are run and connected by a licensed fitter.' },
      { q: 'Can a fire pit be added to an existing patio?', a: 'Often, yes, depending on the stone, the base and the clearances around it. We look at it on the site visit.' },
    ],
    related: ['natural-stone', 'landscape-lighting', 'outdoor-tables'],
  },
  'custom-decks': {
    facts: ['Decks, stairs and landings', 'Railings planned with the frame', 'Seating and privacy screens'],
    lead: 'A deck drawn from the door outward.',
    intro: [
      'We build custom decks, deck stairs and landings in Collingwood, The Blue Mountains and across southern Georgian Bay. The first step out of the house sets everything else: the deck height, where the stairs land, how people move to the yard and what you see from inside.',
      'Railings, built-in seating and privacy screens are planned with the frame instead of added at the end, so they line up and fasten to solid framing. Our decks pair with glass-panel or aluminum picket railings, and with stone patios and steps at the bottom of the stairs.',
    ],
    faqs: [
      { q: 'Are you a deck builder in Collingwood?', a: 'Yes. We design and build custom decks, stairs and landings in Collingwood, The Blue Mountains and the surrounding towns.' },
      { q: 'Can you build the railing too?', a: 'Yes. We install glass-panel and aluminum picket railings, so the deck and railing are planned and built by one crew.' },
      { q: 'Can you add built-in seating or a privacy screen?', a: 'Yes. Seating, screens and planters are worked into the layout and framing from the start.' },
      { q: 'Can a deck connect to a stone patio?', a: 'Yes. We build both, so the stairs can land on a stone patio or walk that is planned at the same time.' },
    ],
    related: ['railings', 'natural-stone', 'landscape-lighting'],
  },
}
