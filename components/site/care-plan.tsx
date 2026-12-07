const upkeep = [
  { name: 'Natural stone', tip: 'Check joints and step edges after winter. Clear leaf buildup and rinse gently.' },
  { name: 'Lighting', tip: 'Keep soil and leaves off lenses. Review timers as the days get shorter or longer.' },
  { name: 'Railings', tip: 'Check fasteners and handrails each season, and use a cleaner suited to the finish.' },
  { name: 'Outdoor timber', tip: 'Follow the finish manufacturer’s care instructions and leave room for air to circulate under covers.' },
]

export function CarePlan() {
  return (
    <section id="care" aria-labelledby="care-title">
      <div className="wrap folio care-reference">
        <div className="home-section-head">
          <div><p className="field-label"><span aria-hidden="true" /> Property care</p><h2 className="font-serif" id="care-title">Care after the build</h2></div>
          <p>What to check as the seasons change. On a site visit, ask us about the upkeep for the materials you&apos;re considering.</p>
        </div>
        <ul>
          {upkeep.map(({ name, tip }) => <li key={name}><h3 className="font-serif">{name}</h3><p>{tip}</p></li>)}
        </ul>
      </div>
    </section>
  )
}
