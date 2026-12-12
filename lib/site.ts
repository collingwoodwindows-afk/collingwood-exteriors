export const site = {
  name: 'Collingwood Exteriors',
  tagline: 'Southern Georgian Bay',
  url: 'https://collingwood-exteriors-review.web.app',
  phone: '(705) 220-6574',
  tel: '+17052206574',
  email: 'cullencontracting@gmail.com',
  description:
    'Custom stonework, architectural lighting, railings, decks and handcrafted outdoor tables in southern Georgian Bay.',
  // CrewDocket request-form id (Leads → Request form). Empty keeps the email-draft flow.
  crewdocketForm: process.env.NEXT_PUBLIC_CREWDOCKET_FORM_ID ?? '',
  towns: ['Collingwood', 'The Blue Mountains', 'Thornbury', 'Meaford', 'Wasaga Beach', 'Creemore', 'Clarksburg', 'Barrie'],
}

export const nav = [
  { href: '/#services', label: 'Services' },
  { href: '/services/railings/', label: 'Railings' },
  { href: '/services/landscape-lighting/', label: 'Lighting' },
  { href: '/projects/', label: 'Project journal' },
  { href: '/#craft', label: 'Craft' },
  { href: '/about/', label: 'About' },
]
