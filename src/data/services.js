import { IMAGES } from './images';

export const SERVICES = [
  {
    number: '01',
    id: 'architecture',
    title: 'Architecture',
    subtitle: 'Residential & commercial architectural design',
    summary:
      'From private hillside residences to cultural landmarks and contemporary commercial buildings, we shape calm, enduring structures rooted in site, light, and tectonic clarity.',
    description:
      'Every architectural commission begins with attentive reading of topography, climate, and human ritual. Through physical study models, technical drawings, and close engineering collaboration, we guide projects from initial feasibility through construction detailing.',
    deliverables: [
      'Site analysis & feasibility studies',
      'Concept & schematic design',
      'Masterplanning & massing studies',
      'Architectural detailing & documentation',
      'Construction administration',
    ],
    image: IMAGES.serviceArchitecture,
  },
  {
    number: '02',
    id: 'interior-design',
    title: 'Interior Design',
    subtitle: 'Thoughtful interiors shaped by material, light and proportion',
    summary:
      'Our interiors extend the architectural language inward — pairing honest stone, smoked timber, brushed metal, and woven textiles with custom millwork and tranquil daylighting.',
    description:
      'We approach interior architecture with the same restraint and structural logic as the building shell. Fireplaces, staircases, cabinetry, and acoustic wall treatments are resolved as integral architectural elements rather than applied decoration.',
    deliverables: [
      'Interior architecture & spatial choreography',
      'Bespoke joinery & stone detailing',
      'Lighting design & atmosphere studies',
      'Furniture, fixture & textile curation',
      'Art placement & final styling direction',
    ],
    image: IMAGES.serviceInteriors,
  },
  {
    number: '03',
    id: 'spatial-planning',
    title: 'Spatial Planning',
    subtitle: 'Functional environments that balance movement and experience',
    summary:
      'We organize circulation, sightlines, privacy gradients, and material palettes so every room feels effortless to inhabit, intuitive to navigate, and harmonious over time.',
    description:
      'Combining material research with spatial zoning, we test adjacencies, daylight penetration, and acoustic comfort early in the process — crafting adaptable floor plans for residences, galleries, hospitality retreats, and contemporary workplaces.',
    deliverables: [
      'Program & adjacency strategy',
      'Circulation & daylight optimization',
      'Material curation & archival sampling',
      'Flexible residential & commercial zoning',
      'Physical mock-ups & prototype review',
    ],
    image: IMAGES.serviceSpatial,
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Listen & Observe',
    body: 'Site visits, client conversations, and cultural research uncover the quiet constraints and opportunities that define a project’s character.',
  },
  {
    step: '02',
    title: 'Form & Model',
    body: 'Ideas take shape through charcoal sketches, massing studies, and handcrafted plaster and timber scale models inside our workshop.',
  },
  {
    step: '03',
    title: 'Material & Detail',
    body: 'Stone quarries, timber mills, and bronze foundries inform tactile palettes resolved down to shadow gaps, joints, and lighting coves.',
  },
  {
    step: '04',
    title: 'Realize & Refine',
    body: 'Close partnership with structural engineers, artisans, and builders ensures the built work preserves the precision of the original drawing.',
  },
];
