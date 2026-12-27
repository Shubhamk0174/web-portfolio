import typiqPreview from "@/assets/projects/typiq.webp";
import halidePreview from "@/assets/projects/halide.webp";
import nivaasPreview from "@/assets/projects/nivaas.webp";
import verbenaPreview from "@/assets/projects/verbena.webp";
import lamplighterPreview from "@/assets/projects/the-last-lamplighter.webp";
import parkezyPreview from "@/assets/projects/parkezy.webp";

export interface Project {
  id: string;
  title: string;
  label: string;
  tagline: string;
  categories: string[];
  url: string;
  preview: string;
  previewWidth: number;
  previewHeight: number;
  surface?: string;
  fit?: "cover" | "contain";
  summary: string;
  details: { title: string; text: string }[];
}

export const projects: Project[] = [
  {
    id: "typiq-75",
    title: "TypIQ 75",
    label: "Interactive 3D product page",
    tagline: "An interactive concept launch page for a 75% mechanical keyboard.",
    categories: ["3D experience", "Product launch"],
    url: "https://typiq-keyboard.iamshubham.in/",
    preview: typiqPreview,
    previewWidth: 1920,
    previewHeight: 1002,
    surface: "#d9dcd6",
    fit: "contain",
    summary: "A tactile 3D launch page for a machined 6063 aluminium mechanical keyboard.",
    details: [
      {
        title: "The website",
        text: "TypIQ 75 introduces a concept 75% mechanical keyboard with sculpted PBT keycaps, hot-swap switches, and Poron acoustic dampening.",
      },
      {
        title: "What it includes",
        text: "An exploded architecture view of every layer, finish selection, interactive keys to test, and clear hardware specifications.",
      },
      {
        title: "Visual direction",
        text: "Bead-blasted sage-grey surfaces, crisp charcoal typography, and vermilion switch accents give the page an industrial-design feel.",
      },
    ],
  },
  {
    id: "halide-atelier",
    title: "Halide Atelier",
    label: "Photography studio",
    tagline: "A photography studio website with an editorial feel.",
    categories: ["Photography", "Studio website"],
    url: "https://halide-atelier.iamshubham.in/",
    preview: halidePreview,
    previewWidth: 1440,
    previewHeight: 873,
    summary: "An image-led website for wedding, portrait and editorial photography.",
    details: [
      {
        title: "The website",
        text: "Halide Atelier presents photography across weddings, portraits, celebrations and brand stories, with a studio presence in Mumbai and Bengaluru.",
      },
      {
        title: "What it includes",
        text: "Selected galleries, dedicated albums, service packages and a session-booking page help visitors explore the work and enquire about a shoot.",
      },
      {
        title: "Visual direction",
        text: "Full-width photography, warm tones and large serif headlines keep the images at the centre of the experience.",
      },
    ],
  },
  {
    id: "nivaas",
    title: "Nivaas",
    label: "Property platform",
    tagline: "A place to discover hostels, PGs and co-living stays.",
    categories: ["Property platform", "Web application"],
    url: "https://nivaas.iamshubham.in/",
    preview: nivaasPreview,
    previewWidth: 1440,
    previewHeight: 873,
    summary: "A stay-discovery platform for comparing hostels and PGs across Indian cities.",
    details: [
      {
        title: "The website",
        text: "Nivaas brings hostel, paying-guest and co-living listings together, with monthly rent, room types, meals and house rules presented clearly.",
      },
      {
        title: "What it includes",
        text: "City browsing, budget and stay-type filters, property details and booking-request pages. An owner console is linked for managing properties and incoming requests.",
      },
      {
        title: "Visual direction",
        text: "A warm neutral palette, terracotta accents and photo-led listing cards make the search experience feel clear and welcoming.",
      },
    ],
  },
  {
    id: "verbena-kitchen",
    title: "Verbena Kitchen",
    label: "Restaurant & bakery",
    tagline: "A welcoming website for a kitchen, bakery and roastery.",
    categories: ["Restaurant", "Ordering website"],
    url: "https://verbena-kitchen.iamshubham.in/",
    preview: verbenaPreview,
    previewWidth: 1440,
    previewHeight: 873,
    summary: "A restaurant website bringing seasonal food, online ordering and table reservations together.",
    details: [
      {
        title: "The website",
        text: "Verbena Kitchen & Roastery showcases a neighbourhood cafe, bakery and wood-fired kitchen in Portland through its food, spaces and seasonal offerings.",
      },
      {
        title: "What it includes",
        text: "A menu with dish details and customisation links, online ordering, table reservations, offers and an events schedule.",
      },
      {
        title: "Visual direction",
        text: "Sunlit interiors, food photography, soft cream surfaces and green accents create a warm, relaxed atmosphere.",
      },
    ],
  },
  {
    id: "the-last-lamplighter",
    title: "The Last Lamplighter",
    label: "3D browser game",
    tagline: "A story-driven 3D island adventure built for the browser.",
    categories: ["3D game", "Interactive experience"],
    url: "https://the-last-lamplighter.iamshubham.in/",
    preview: lamplighterPreview,
    previewWidth: 1650,
    previewHeight: 1000,
    surface: "#235f7a",
    summary: "An atmospheric WebGL island exploration game centred on a darkened harbour and lighthouse.",
    details: [
      {
        title: "The experience",
        text: "The Last Lamplighter is a playable 3D story set across a coastal island with a harbour dock, village, windmill, pond walkways, ruins, and a hilltop lighthouse.",
      },
      {
        title: "What it includes",
        text: "Interactive characters and dialogue, guided objectives, a top-down island map, save-and-continue progress, and a companion Asset Studio.",
      },
      {
        title: "Visual direction",
        text: "Stylised low-poly geometry, warm sunset-to-harbour lighting, and a clean parchment-style UI frame the island world without clutter.",
      },
    ],
  },
  {
    id: "parkezy",
    title: "ParkEzy",
    label: "App landing page",
    tagline: "A focused landing page for finding and reserving parking.",
    categories: ["App landing page", "Mobility"],
    url: "https://parkezy.in/",
    preview: parkezyPreview,
    previewWidth: 1440,
    previewHeight: 873,
    surface: "#ffffff",
    summary: "A product website introducing the ParkEzy parking app and guiding visitors to download it.",
    details: [
      {
        title: "The website",
        text: "ParkEzy explains how its app helps people find, compare and reserve parking near their destination before arriving.",
      },
      {
        title: "What it includes",
        text: "App-screen previews, feature sections, frequently asked questions, a Google Play link and a download QR code. The App Store option is marked coming soon.",
      },
      {
        title: "Visual direction",
        text: "Bright blue accents, clean white space and prominent phone mockups give the product story a direct, easy-to-scan presentation.",
      },
    ],
  },
];
