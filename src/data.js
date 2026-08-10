// ============================================================
// Islam Din Interior — single source of content
// Real facts are marked [REAL]. Everything else is placeable
// stock ready to be swapped without touching components.
// ============================================================

export const BUSINESS = {
  name: "Islam Din Interior",
  tagline: "Interior fit-out, custom joinery and renovation across Karachi",
  // [REAL] placeholders — swap before launch
  address: "Sector 34-A, Scheme 33, Gulzar-e-Hijri, Karachi 75330",
  addressShort: "34-A Scheme 33, Gulzar-e-Hijri",
  phone: "0312 1030851",
  phoneHref: "tel:+923121030851",
  whatsapp: "https://wa.me/923121030851",
  whatsappLabel: "Chat on WhatsApp",
  hours: "Mon to Sat, 10 AM to 10 PM",
  // [REAL] swap close time + coords
  hoursNote: "Sunday closed",
  rating: "5.0",
  reviewCount: 2,
  area: "Karachi",
  founderName: "Founder Name", // SWAP: real founder name
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=Islam+Din+Interior+Gulzar-e-Hijri+Karachi",
  // [REAL] swap these coordinates
  geo: { lat: "24.9028", lng: "67.1607" },
};

export const FOUNDER = {
  // SWAP: real founder portrait + real story, years and background
  portrait:
    "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=1200&q=80",
  portraitAlt: "The founder at the workshop, marking out a piece of wood",
  caption: "At the workshop, marking out by hand",
  quote: "I do not sell interiors. I build them, and I stand behind every joint.",
  bio: "Founder Name works the site, not just the phone. Every measurement, every joint and every handover is signed off by the same hands that started Islam Din Interior. No subcontractors, no middlemen, no hand-offs.",
  signature: "Founder Name", // SWAP: replace with the founder's real name
};

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Founder", href: "#founder" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Reviews", href: "#reviews" },
];

export const SERVICES = [
  {
    index: "01",
    key: "fitout",
    name: "Full Interior Fit-Out",
    blurb:
      "One crew, one site manager, one fixed quote for the whole flat or house, from raw shell to handover.",
    points: ["Turnkey delivery", "Fixed written quote", "Single on-site crew"],
  },
  {
    index: "02",
    key: "joinery",
    name: "Custom Joinery & Woodwork",
    blurb:
      "Wardrobes, TV walls, dining sets and storage designed and built in our own workshop, to your room, not a catalogue.",
    points: ["Bespoke cabinetry", "Own workshop", "Solid + engineered wood"],
  },
  {
    index: "03",
    key: "kitchen",
    name: "Modular Kitchens",
    blurb:
      "Kitchens planned around how you cook: work triangle, drawers that close softly, and hardware that survives daily use.",
    points: ["Layout planning", "Soft-close hardware", "Stone + quartz tops"],
  },
  {
    index: "04",
    key: "renovation",
    name: "Home Renovation",
    blurb:
      "Floors, false ceilings, electrical points, plumbing reroutes, paint and finishes done in phases so you stay in control.",
    points: ["Phased plan", "Civil + finishing", "Site clean-up included"],
  },
];

export const PORTFOLIO = [
  {
    src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0",
    alt: "Living room with a low beige sofa and warm wood accents",
    caption: "Living Room Design",
    ratio: "4/5",
  },
  {
    src: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea",
    alt: "Modern kitchen with white cabinetry and a breakfast island",
    caption: "Modular Kitchen",
    ratio: "4/3",
  },
  {
    src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
    alt: "Minimalist bedroom with headboard wall and soft lighting",
    caption: "Bedroom Design",
    ratio: "4/5",
  },
  {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    alt: "Contemporary lounge with layered lighting and stone wall",
    caption: "Lounge Interior",
    ratio: "4/3",
  },
  {
    src: "https://images.unsplash.com/photo-1600573472592-401b489a3cdc",
    alt: "Warm-toned living area with a media wall and shelving",
    caption: "Custom TV Wall",
    ratio: "4/5",
  },
  {
    src: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b",
    alt: "Walk-in wardrobe with dark wood cabinetry",
    caption: "Custom Wardrobe",
    ratio: "4/3",
  },
];

export const PROCESS = [
  {
    index: "01",
    title: "Site Visit",
    text: "We walk the space together, take measurements, and hear what is actually annoying you about it today.",
  },
  {
    index: "02",
    title: "Fixed Quote",
    text: "You get one written figure covering materials, labour, delivery and finishing. No mid-project surprises.",
  },
  {
    index: "03",
    title: "Build",
    text: "Our own crew works the site in planned phases, with one point of contact who updates you as we go.",
  },
  {
    index: "04",
    title: "Handover",
    text: "We walk the finished space with you, snag anything you spot, and hand over on the agreed date.",
  },
];

export const REVIEWS = [
  {
    // SWAP: replace with real Google review text + name (screenshots of original if possible)
    quote:
      "They turned our new flat into a home before the family even moved in. The woodwork is better than what we saw in showrooms.",
    name: "Verified Client, Scheme 33",
  },
  {
    // SWAP: second real review
    quote:
      "Finished the kitchen on time and left the site spotless. Fixed quote meant the price we agreed is the price we paid.",
    name: "Verified Client, Karachi",
  },
];

export const FAQS = [
  {
    q: "What does a fixed quote actually include?",
    a: "Materials, labour, delivery and finishing for the scope agreed at the site visit. If we discover extra work mid-build, we flag it and price it before doing it, never after. That is the whole point of the fixed quote.",
  },
  {
    q: "Do you cover the whole of Karachi?",
    a: "Yes. We work across Karachi, with most of our recent projects in Scheme 33, Gulzar-e-Hijri, Shah Faisal and nearby areas. The site visit is free anywhere in the city.",
  },
  {
    q: "How long does a typical project take?",
    a: "A single room fit-out is usually 2 to 4 weeks; a full flat or house runs 6 to 12 weeks depending on scope. You get a phase-by-phase timeline in writing before we start.",
  },
  {
    q: "Is it your own crew or subcontracted labour?",
    a: "Our own crew. No chain of subcontractors between you and us, which is why the quality and the schedule stay predictable.",
  },
];
