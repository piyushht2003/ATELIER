// Centralized image asset mapping derived from the verified ATELIER photography set.
// Originals remain preserved in /images; optimized 16:9 JPEGs are served from /public/images.

export const IMAGES = {
  // Homepage: Hero
  hero: {
    src: '/images/hero.jpg',
    alt: 'Monumental cantilevered concrete residence by ATELIER glowing warmly over a dark reflecting pool at dusk',
  },

  // Homepage & Studio: Introduction
  studioExterior: {
    src: '/images/studio-exterior.jpg',
    alt: 'ATELIER headquarters combining historic industrial brickwork with a board-formed concrete and steel-framed glass addition',
  },
  studioDesignRoom: {
    src: '/images/studio-design-room.jpg',
    alt: 'Double-height concrete design library with dark timber shelving, scale models, and architectural drawings on travertine tables',
  },

  // Homepage & Portfolio: Selected Project Covers
  horizonCover: {
    src: '/images/project-horizon-cover.jpg',
    alt: 'The Horizon House — cantilevered exposed concrete volume projecting from a wooded hillside above a lap pool at twilight',
  },
  minimalistCover: {
    src: '/images/project-minimalist-cover.jpg',
    alt: 'The Minimalist Retreat — serene concrete living room with low linen seating and floor-to-ceiling views over misty rolling hills',
  },
  veridianCover: {
    src: '/images/project-veridian-cover.jpg',
    alt: 'The Veridian Museum — monumental stepped board-formed concrete cultural building with wide entry steps and warm interior glow',
  },
  casaSolisCover: {
    src: '/images/project-casa-solis-cover.jpg',
    alt: 'Casa Solis — multi-level concrete and travertine coastal retreat anchored into a rocky ravine with an infinity pool edge',
  },

  // Homepage: Philosophy
  philosophyForm: {
    src: '/images/philosophy-form.jpg',
    alt: 'Close geometric composition of raw board-formed concrete, honed travertine, and dark timber over a linear water rill',
  },
  philosophyNature: {
    src: '/images/philosophy-nature.jpg',
    alt: 'Secluded internal courtyard atrium framed by concrete walls and glass around a sculptural pine tree and dark stone water basin',
  },

  // Homepage & Services
  serviceArchitecture: {
    src: '/images/service-architecture.jpg',
    alt: 'Dark stone drafting table displaying architectural site plans, technical elevations, topographic scale model, and brass tools',
  },
  serviceInteriors: {
    src: '/images/service-interiors.jpg',
    alt: 'Minimalist interior vignette featuring a monolithic travertine fireplace set in raw concrete beside fluted dark oak panels',
  },
  serviceSpatial: {
    src: '/images/service-spatial.jpg',
    alt: 'Curated flat-lay of board-formed concrete blocks, honed travertine slabs, smoked oak planks, and brushed bronze samples',
  },

  // Homepage & Studio: Behind the Scenes
  studioWorkshop: {
    src: '/images/studio-workshop.jpg',
    alt: 'ATELIER model workshop filled with plaster, timber, and concrete architectural scale study models under steel-mullioned windows',
  },
  studioArchive: {
    src: '/images/studio-archive.jpg',
    alt: 'Double-height material archive room lined with stone blocks, timber boards, architectural monographs, and curated sample trays',
  },

  // Journal
  journalConcrete: {
    src: '/images/journal-concrete.jpg',
    alt: 'Stark monolithic board-formed concrete pavilion embedded into a misty European pine hillside beside a wet concrete walkway',
  },
  journalTravertine: {
    src: '/images/journal-travertine.jpg',
    alt: 'Stepped European travertine quarry showing cut limestone excavation terraces under an overcast sky',
  },

  // Contact / Final CTA
  contactPavilion: {
    src: '/images/contact-pavilion.jpg',
    alt: 'Minimalist concrete and glass arrival pavilion glowing warmly at dusk across a still dark reflecting pool',
  },

  // Project Detail Galleries (4 images each)
  horizonGallery: [
    {
      src: '/images/horizon-01.jpg',
      alt: 'Low-angle twilight view of The Horizon House concrete cantilever projecting over a wooded hillside',
      caption: '01 — Exterior Cantilever View',
    },
    {
      src: '/images/horizon-02.jpg',
      alt: 'Concrete stepping stones in dark gravel leading to a recessed dark timber entrance door',
      caption: '02 — Entry & Approach Courtyard',
    },
    {
      src: '/images/horizon-03.jpg',
      alt: 'Corner floor-to-ceiling black steel-framed glass enclosing the concrete living and dining room',
      caption: '03 — Main Living & Dining Area',
    },
    {
      src: '/images/horizon-04.jpg',
      alt: 'Dark stone infinity lap pool running beneath the textured underside of the concrete cantilever at dusk',
      caption: '04 — Poolside Terrace at Dusk',
    },
  ],

  retreatGallery: [
    {
      src: '/images/retreat-01.jpg',
      alt: 'Raw concrete living pavilion with fireplace, skylight slit, and full-height glass over misty hills',
      caption: '01 — Panoramic Living Pavilion',
    },
    {
      src: '/images/retreat-02.jpg',
      alt: 'Monolithic honed travertine kitchen island with dark smoked oak cabinetry beside hillside views',
      caption: '02 — Minimalist Kitchen & Dining',
    },
    {
      src: '/images/retreat-03.jpg',
      alt: 'Primary bedroom suite with raw concrete walls, slatted timber ceiling, and earthy linen bedding',
      caption: '03 — Primary Bedroom Suite',
    },
    {
      src: '/images/retreat-04.jpg',
      alt: 'Sculptural carved stone soaking tub on dark slate flooring facing a private walled garden',
      caption: '04 — Spa Bathroom Sanctuary',
    },
  ],

  veridianGallery: [
    {
      src: '/images/veridian-01.jpg',
      alt: 'Stepped board-formed concrete facade of The Veridian Museum with recessed canopy and wide steps',
      caption: '01 — Monumental Entrance Facade',
    },
    {
      src: '/images/veridian-02.jpg',
      alt: 'Double-height concrete exhibition gallery lit by coffered overhead skylights',
      caption: '02 — Main Exhibition Gallery',
    },
    {
      src: '/images/veridian-03.jpg',
      alt: 'Sweeping monolithic board-formed concrete staircase with backlit dark bronze handrail',
      caption: '03 — Sculptural Concrete Staircase',
    },
    {
      src: '/images/veridian-04.jpg',
      alt: 'Open-air museum courtyard enclosed by concrete walls around a dark reflecting pool and pine trees',
      caption: '04 — Exterior Courtyard & Water Basin',
    },
  ],

  casaSolisGallery: [
    {
      src: '/images/casa-solis-01.jpg',
      alt: 'Multi-level concrete and stone coastal residence anchored into cliffs overlooking the ocean at dusk',
      caption: '01 — Coastal Cliffside Exterior',
    },
    {
      src: '/images/casa-solis-02.jpg',
      alt: 'Deep cantilevered concrete and timber-slat overhang sheltering a sunken fire pit lounge and infinity pool',
      caption: '02 — Covered Outdoor Lounge',
    },
    {
      src: '/images/casa-solis-03.jpg',
      alt: 'Open-air concrete and travertine internal atrium centered around a sculpted olive tree and water basin',
      caption: '03 — Internal Atrium Courtyard',
    },
    {
      src: '/images/casa-solis-04.jpg',
      alt: 'Upper travertine sunset deck with open sliding glass walls leading to an infinity pool facing coastal cliffs',
      caption: '04 — Elevated Sunset Terrace',
    },
  ],
};
