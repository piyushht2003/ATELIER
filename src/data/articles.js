import { IMAGES } from './images';

export const ARTICLES = [
  {
    slug: 'the-language-of-materials',
    number: '01',
    category: 'Materiality',
    title: 'The Language of Materials',
    excerpt:
      'Why raw board-formed concrete, honed travertine, and smoked oak age with dignity when left unmasked by ornament.',
    date: 'October 2025',
    readTime: '5 min read',
    cover: IMAGES.journalConcrete,
    secondaryImage: IMAGES.philosophyForm,
    paragraphs: [
      'In an era of synthetic finishes engineered to resist time, honest architectural materials accept weathering as part of their narrative. Board-formed concrete records the grain of the timber shuttering that held it wet; honed travertine holds the slow sedimentation of ancient water.',
      'At ATELIER, our material library begins not with colour swatches, but with weight, porosity, and how a surface transforms between overcast morning light and the warm glow of dusk. A quiet wall of cast concrete rarely reads as flat grey — beside pine foliage and dark basalt water, it carries deep ochre, silver, and charcoal undertones.',
      'When materials are allowed to meet cleanly through deliberate shadow gaps and recessed joints, ornament becomes unnecessary. The junction between a rough stone plinth and a smooth oak soffit speaks with greater clarity than any decorative moulding.',
    ],
    pullQuote:
      '“True restraint is not the absence of warmth; it is giving honest materials enough stillness to speak.”',
  },
  {
    slug: 'living-with-architecture',
    number: '02',
    category: 'Practice',
    title: 'Living With Architecture',
    excerpt:
      'Notes on sourcing European travertine, crafting quiet thresholds, and designing homes that deepen with daily ritual.',
    date: 'August 2025',
    readTime: '6 min read',
    cover: IMAGES.journalTravertine,
    secondaryImage: IMAGES.studioArchive,
    paragraphs: [
      'Most architecture is photographed on the day it finishes, yet its true measure emerges years later in how it holds silence during rain, gathers late afternoon light across a dining table, or shelters conversation around a stone hearth.',
      'Walking a stepped European travertine quarry reminds us that every interior surface originates in a vast geological section. Selecting blocks in person allows us to orient veining intentionally — running strata horizontally along a kitchen monolith or vertically beside a double-height stair.',
      'We design thresholds slowly: stepping stones across gravel, deep overhanging canopies, shifts in ceiling height from intimate corridor to expansive horizon room. These subtle transitions prepare the body to leave the pace of the city behind and settle fully into the space.',
    ],
    pullQuote:
      '“Architecture succeeds when you stop noticing the walls and begin noticing the quality of the light.”',
  },
  {
    slug: 'finding-beauty-in-simplicity',
    number: '03',
    category: 'Spatial Thinking',
    title: 'Finding Beauty in Simplicity',
    excerpt:
      'Inside the studio’s model workshop: how proportion, negative space, and shadow turn austere geometry into calm sanctuaries.',
    date: 'June 2025',
    readTime: '4 min read',
    cover: IMAGES.veridianGallery[2],
    secondaryImage: IMAGES.philosophyNature,
    paragraphs: [
      'Simplicity is often mistaken for austerity. In practice, arriving at a calm, effortless architectural plan requires far more editing than adding layers. Every structural beam, skylight slit, and courtyard tree is placed in dialogue with the void surrounding it.',
      'In our model workshop, we test ideas under real raking light long before they reach a computer screen. A small plaster block shifted by a few millimetres reveals how a roof overhang alters the emotional temperature of an entire living pavilion.',
      'Whether designing a coastal hospitality retreat or a cultural museum, our aim remains unchanged: remove the superfluous until only proportion, texture, natural light, and human comfort remain.',
    ],
    pullQuote:
      '“Negative space is the most generous material an architect can offer.”',
  },
];

export function getArticleBySlug(slug) {
  return ARTICLES.find((a) => a.slug === slug);
}
