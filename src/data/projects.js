import { IMAGES } from './images';

export const PROJECT_CATEGORIES = ['All', 'Residential', 'Commercial', 'Cultural', 'Hospitality'];

export const PROJECTS = [
  {
    slug: 'the-horizon-house',
    number: '01',
    title: 'The Horizon House',
    category: 'Residential',
    categoryLabel: 'Residential Architecture',
    location: 'Lake Como, Italy',
    year: '2025',
    area: '640 m²',
    status: 'Conceptual Portfolio Study',
    cover: IMAGES.horizonCover,
    summary:
      'A cantilevered board-formed concrete residence poised above a wooded escarpment, framed to hold twilight light and long horizon views.',
    overview:
      'Conceived as a quiet geological extension of its forested slope, The Horizon House anchors a stone-clad lower plinth into the terrain while projecting its primary living volume dramatically into the canopy. The structural cantilever shelters a dark granite lap pool below, turning threshold and reflection into a single continuous gesture.',
    concept:
      'Rather than resisting the topography, the plan steps along its natural contours. Approaching across floating concrete slabs through dark gravel, visitors pass a deeply recessed vertical-slat timber entry before entering a cornerless glass pavilion where warm oak ceilings soften the rigor of cast concrete.',
    details: [
      { label: 'Typology', value: 'Private Residence' },
      { label: 'Location', value: 'Lake Como, Italy (Conceptual)' },
      { label: 'Year', value: '2025' },
      { label: 'Floor Area', value: '640 m²' },
      { label: 'Primary Materials', value: 'Board-formed concrete, smoked oak, blackened steel, dark basalt' },
      { label: 'Scope', value: 'Architecture, Interiors, Landscape Integration' },
    ],
    gallery: IMAGES.horizonGallery,
    layoutVariant: 'hero-wide',
  },
  {
    slug: 'the-minimalist-retreat',
    number: '02',
    title: 'The Minimalist Retreat',
    category: 'Residential',
    categoryLabel: 'Residential Architecture',
    location: 'Engadin Valley, Switzerland',
    year: '2024',
    area: '480 m²',
    status: 'Conceptual Portfolio Study',
    cover: IMAGES.minimalistCover,
    summary:
      'An introspective alpine sanctuary where raw concrete walls, honed travertine, and muted linen frame shifting mist across rolling hills.',
    overview:
      'Designed as an antidote to visual noise, The Minimalist Retreat distills domestic life to light, proportion, and tactile warmth. Full-height black steel glazing erases the boundary between interior hearth and valley fog, while carefully placed roof slits draw raking daylight across monolithic concrete surfaces throughout the day.',
    concept:
      'Every room follows a quiet progression from public gathering to restorative solitude. The central living pavilion flows seamlessly into a travertine-monolith kitchen and smoked oak dining space, culminating in a timber-ceiled bedroom suite and a carved stone soaking sanctuary facing a walled moss garden.',
    details: [
      { label: 'Typology', value: 'Alpine Residence' },
      { label: 'Location', value: 'Engadin Valley, Switzerland (Conceptual)' },
      { label: 'Year', value: '2024' },
      { label: 'Floor Area', value: '480 m²' },
      { label: 'Primary Materials', value: 'Raw cast concrete, honed travertine, brushed oak, natural linen' },
      { label: 'Scope', value: 'Architecture, Interior Architecture, Custom Millwork' },
    ],
    gallery: IMAGES.retreatGallery,
    layoutVariant: 'tall-offset',
  },
  {
    slug: 'the-veridian-museum',
    number: '03',
    title: 'The Veridian Museum',
    category: 'Cultural',
    categoryLabel: 'Cultural Architecture',
    location: 'Copenhagen, Denmark',
    year: '2025',
    area: '4,200 m²',
    status: 'Conceptual Portfolio Study',
    cover: IMAGES.veridianCover,
    summary:
      'A stepped civic monument crafted in board-formed concrete, balancing austere civic presence with contemplative skylight-lit galleries.',
    overview:
      'The Veridian Museum invites quiet encounter between sculpture, architecture, and seasonal light. Stepping back gently from a rain-slicked public plaza, its deeply recessed entry canopy draws visitors upward along broad concrete stairs into a sequence of double-height exhibition halls calibrated for diffuse northern daylight.',
    concept:
      'Circulation itself is treated as exhibition. A sweeping monolithic staircase connects upper and lower levels under crisp geometric shadow lines, guided by a continuous dark bronze backlit handrail. Beyond the main galleries, an enclosed courtyard water basin offers stillness before guests re-enter the city.',
    details: [
      { label: 'Typology', value: 'Cultural Institution' },
      { label: 'Location', value: 'Copenhagen, Denmark (Conceptual)' },
      { label: 'Year', value: '2025' },
      { label: 'Floor Area', value: '4,200 m²' },
      { label: 'Primary Materials', value: 'Board-formed concrete, bronze, Danish limestone, low-iron glass' },
      { label: 'Scope', value: 'Architecture, Spatial Planning, Exhibition Environments' },
    ],
    gallery: IMAGES.veridianGallery,
    layoutVariant: 'editorial-medium',
  },
  {
    slug: 'casa-solis',
    number: '04',
    title: 'Casa Solis',
    category: 'Hospitality',
    categoryLabel: 'Hospitality Architecture',
    location: 'Menorca, Spain',
    year: '2026',
    area: '1,180 m²',
    status: 'Conceptual Portfolio Study',
    cover: IMAGES.casaSolisCover,
    summary:
      'A coastal sanctuary terraced directly into limestone cliffs, uniting open-air hospitality lounges, olive courtyards, and horizon pools.',
    overview:
      'Anchored into a rugged Mediterranean ravine, Casa Solis unfolds across staggered concrete and travertine planes that mirror the stratification of the cliff below. Guests transition effortlessly between shaded communal terraces, sunken fire-pit lounges, and sunlit private suites overlooking the open sea.',
    concept:
      'Threshold and microclimate govern every section. Deep cantilevered overhangs temper the summer sun while framing uninterrupted coastal panoramas. At the heart of the plan, a two-story internal atrium gathers light around a sculpted mature olive tree and a dark stone reflecting basin.',
    details: [
      { label: 'Typology', value: 'Boutique Coastal Retreat' },
      { label: 'Location', value: 'Menorca, Spain (Conceptual)' },
      { label: 'Year', value: '2026' },
      { label: 'Floor Area', value: '1,180 m²' },
      { label: 'Primary Materials', value: 'Honed travertine, rough local stone, architectural concrete, cedar' },
      { label: 'Scope', value: 'Architecture, Hospitality Interiors, Exterior Terraces' },
    ],
    gallery: IMAGES.casaSolisGallery,
    layoutVariant: 'landscape-anchor',
  },
];

export function getProjectBySlug(slug) {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getNextProject(slug) {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) return PROJECTS[0];
  return PROJECTS[(index + 1) % PROJECTS.length];
}
