import type { Project } from './types';

// The array order is also the default gallery and dialog order.
export const projects: Project[] = [
  {
    id: 'typiq',
    title: 'TypIQ 75',
    label: 'Interactive 3D product page',
    action: 'Visit site',
    filters: ['Websites', 'Products', '3D'],
    wide: false,
    thumb: 'typiq-site.webp',
    art: {
      kind: 'keyboard',
      src: 'typiq-site.webp',
    },
    line: 'Take a mechanical keyboard apart, layer by layer, right in the browser.',
    intro:
      'It’s hard to explain why a mechanical keyboard feels different with a list of specs. I made the hardware itself the navigation.',
    build:
      'The exploded view separates the aluminium case, acoustic foam, hot-swap switches and PBT keycaps. Visitors can compare finishes, test keys and inspect how each layer fits.',
    note: 'Sage grey, charcoal and vermilion echo the materials of the keyboard.',
    stack: 'Three.js, React, GSAP, WebGL',
    links: [['Try the keyboard', 'https://typiq-keyboard.iamshubham.in/']],
    shots: [['typiq-site.webp', 'Exploded view']],
  },
  {
    id: 'halide',
    title: 'Halide Atelier',
    label: 'Photography studio',
    action: 'Visit site',
    filters: ['Websites'],
    wide: false,
    thumb: 'halide-cover.webp',
    art: {
      kind: 'cover',
      src: 'halide-cover.webp',
    },
    line: 'Browse wedding stories, explore complete albums and enquire about a shoot.',
    intro:
      'Halide Atelier is a photography studio portfolio for weddings, portraits and editorial work in Mumbai and Bengaluru.',
    build:
      'I designed the gallery so a couple can start with one image that catches their eye, then open the album to see how the photographer captured the whole day.',
    note: 'The packages and enquiry form give visitors a place to share their date, location and plans for the shoot.',
    stack: 'Art direction, responsive galleries, session enquiries',
    links: [['Visit site', 'https://halide-atelier.iamshubham.in/']],
    shots: [
      ['halide-site.webp', 'Website'],
      ['halide-cover.webp', 'Wedding portrait'],
    ],
  },
  {
    id: 'lamplighter',
    title: 'The Last Lamplighter',
    label: '3D browser game',
    action: 'Play game',
    filters: ['3D'],
    wide: true,
    thumb: 'lamplighter-harbour.webp',
    art: {
      kind: 'game',
      src: 'lamplighter-harbour.webp',
    },
    line: 'Explore a harbour village and find your way to the lighthouse.',
    intro:
      'I built a story game around a place you could learn by walking. From the docks, the windmill and lighthouse give you landmarks to follow.',
    build:
      'The island connects a village, pond walkways and ruins. Conversations lead to objectives, a top-down map helps players find their way and saved progress lets them come back to the story.',
    note: 'Low-poly shapes, changing light and a parchment-style interface keep the island in focus. I also built a companion Asset Studio.',
    stack: 'WebGL, 3D environments, interaction design',
    links: [
      ['Play game', 'https://the-last-lamplighter.iamshubham.in/'],
      ['Asset Studio', 'https://the-last-lamplighter.iamshubham.in/assets.html'],
    ],
    shots: [
      ['lamplighter-harbour.webp', 'Harbour'],
      ['lamp.webp', 'Island overview'],
    ],
  },
  {
    id: 'verbena',
    title: 'Verbena Kitchen',
    label: 'Restaurant & bakery',
    action: 'Visit site',
    filters: ['Websites'],
    wide: false,
    thumb: 'verbena-cover.webp',
    art: {
      kind: 'cover',
      src: 'verbena-cover.webp',
    },
    line: 'Seasonal menus, online orders and table reservations for a bakery and roastery.',
    intro:
      'Verbena Kitchen brings a neighbourhood bakery, a wood-fired kitchen and a coffee roastery together on one site.',
    build:
      'Visitors can browse the seasonal menu, customise a dish and place a pickup order. Guests planning a meal at the restaurant can reserve a table instead.',
    note: 'The event listings give regulars a reason to return between visits to the bakery.',
    stack: 'Menu design, online ordering, reservations',
    links: [['Visit site', 'https://verbena-kitchen.iamshubham.in/']],
    shots: [
      ['verbena-site.webp', 'Website'],
      ['verbena-cover.webp', 'Dining room'],
    ],
  },
  {
    id: 'nivaas',
    title: 'Nivaas',
    label: 'Property platform',
    action: 'Visit site',
    filters: ['Websites', 'Products'],
    wide: false,
    thumb: 'nivaas-cover.webp',
    art: {
      kind: 'cover',
      src: 'nivaas-cover.webp',
    },
    line: 'Compare hostels and paying guest stays by rent, meals and house rules.',
    intro:
      'Nivaas helps students and working professionals compare hostels, paying guest accommodation and co-living spaces across Indian cities.',
    build:
      'I put room types, meal plans and house rules alongside the rent. People can narrow the list by budget before opening a property to look through the photos.',
    note: 'Once they find a suitable room, visitors can request a booking. Property owners have a separate space to manage listings and requests.',
    stack: 'Property search, booking requests, owner dashboard',
    links: [['Visit site', 'https://nivaas.iamshubham.in/']],
    shots: [
      ['nivaas-site.webp', 'Website'],
      ['nivaas-cover.webp', 'Courtyard'],
    ],
  },
  {
    id: 'parkezy',
    title: 'ParkEzy',
    label: 'App landing page',
    action: 'Visit site',
    filters: ['Websites', 'Products'],
    wide: true,
    thumb: 'parkezy-site.webp',
    art: {
      kind: 'phones',
      images: ['compare.webp', 'home.webp', 'explore.webp'],
    },
    line: 'Find a parking spot, compare prices and reserve it before you arrive.',
    intro: 'The ParkEzy landing page shows drivers how to book parking before they leave home.',
    build:
      'I used screens from the app to walk through a booking. Visitors can see how to search the map, compare hourly rates and choose an arrival time.',
    note: 'A Google Play link and QR code let visitors switch from the website to their phone. The early app screens still carry the original PrePark name.',
    stack: 'Product design, responsive web development, app walkthrough',
    links: [
      ['Visit site', 'https://parkezy.in/'],
      ['Google Play', 'https://play.google.com/store/apps/details?id=com.prepark.user'],
    ],
    shots: [
      ['parkezy-site.webp', 'Website'],
      ['explore.webp', 'Map'],
      ['compare.webp', 'Prices'],
      ['booking.webp', 'Booking'],
    ],
  },
];
