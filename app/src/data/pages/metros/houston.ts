import type { MetroData } from './types';
import { FIRE_ANSWER, HOA_ANSWER, PRICE_ANSWER, SEND_ANSWER } from './shared';

export const HOUSTON: MetroData = {
  slug: 'houston',
  name: 'Houston',
  kind: 'metro',
  mapActive: 'Houston',
  photo: 'houston',
  callout: '◦ HOUSTON, TX',
  title: 'Artificial green walls and privacy hedges in Houston',
  lede: 'An artificial green wall gives your Houston patio a backdrop without irrigation. A privacy hedge can screen your table from the sidewalk.',
  needsTitle: 'Should you choose a green wall or a hedge?',
  needsIntro:
    'Take a photo from where you sit. Include the wall, the window overlooking your pool or the path people take past your tables.',
  needs: [
    {
      title: 'For a blank wall',
      text: 'Measure the width and height of the area you want to cover. We cut mixed foliage panels to fit and check how they’ll attach to the wall or frame during the site review.',
    },
    {
      title: 'For pool or patio privacy',
      text: 'A hedge that screens the street may still leave you in view of an upstairs window. We use the angle from the pool or patio to work out how tall the screen needs to be.',
    },
    {
      title: 'For a busy walkway',
      text: 'At a Houston restaurant, we anchored boxwood hedge panels to the concrete patio to guide people around the tables. At a Houston storefront, we covered the existing concrete barriers with hedge panels.',
    },
  ],
  systems: {
    hedge: 'Patio barriers and frontage.',
    'living-wall': 'Lobbies and feature walls.',
    'fence-extension': 'More height, same fence.',
    'privacy-wall': 'Decks and amenity edges.',
    'commercial-wall': 'Facades and storefronts.',
  },
  guides: [
    {
      slug: 'houston-no-water-greenery-fix-choosing-artificial-hedges',
      title: 'Houston no-water greenery fix',
      text: 'Choosing screens and living walls that still look right in August.',
    },
    {
      slug: 'artificial-living-walls-and-hedges-in-houston',
      title: 'Artificial living walls and hedges in Houston',
      text: 'A local guide for patios, offices and restaurants.',
    },
    {
      slug: 'nfpa-701-vs-astm-e84-fire-ratings-for-artificial-greenery',
      title: 'NFPA 701 vs ASTM E84, explained',
      text: 'How the two fire standards differ, before a commercial project goes to approval.',
    },
    {
      slug: 'green-wall-maintenance-in-texas-what-it-actually-takes',
      title: 'What green wall maintenance takes in Texas',
      text: 'Living walls against artificial ones.',
    },
  ],
  setups: [
    { title: 'Fire-rated hedges', href: '/fire-rated-artificial-hedge', text: 'For hospitality and multifamily scopes.' },
    { title: 'Pool privacy', href: '/pool-privacy-hedge', text: 'Deck and amenity screening.' },
    { title: 'HOA-friendly hedges', href: '/hoa-approved-artificial-hedge', text: 'Planning around an association.' },
  ],
  faq: [
    {
      question: 'How do the hedges handle Houston humidity?',
      answer:
        'There is no soil, irrigation or live growth to manage in wet weather. Standard foliage is UV-stabilized for outdoor sun, so ask which product suits direct sun and which a covered area. Rinse off dust and pollen now and then.',
    },
    { question: 'Are the hedges fire-rated?', answer: FIRE_ANSWER },
    {
      question: 'Have you done work in Houston?',
      answer:
        'Yes, two projects we can show: a restaurant patio hedge barrier and a storefront hedge over existing concrete barriers. Both are on this page.',
    },
    { question: 'What does a Houston project cost?', answer: PRICE_ANSWER },
    { question: 'I am in an HOA. Where do I start?', answer: HOA_ANSWER },
    { question: 'What do I send for a Houston quote?', answer: SEND_ANSWER },
  ],
  suburbs: ['sugar-land', 'the-woodlands'],
};
