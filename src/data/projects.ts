import halidePreview from "@/assets/projects/halide.webp";
import nivaasPreview from "@/assets/projects/nivaas.webp";
import verbenaPreview from "@/assets/projects/verbena.webp";
import parkezyPreview from "@/assets/projects/parkezy.webp";

export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  categories: string[];
  url: string;
  preview: string;
  summary: string;
  details: { title: string; text: string }[];
}

export const projects: Project[] = [
  {
    id: "halide-atelier",
    number: "01",
    title: "Halide Atelier",
    tagline: "A photography studio website with an editorial feel.",
    categories: ["Photography", "Studio website"],
    url: "https://halide-atelier.iamshubham.in/",
    preview: halidePreview,
    summary: "An image-led website for wedding, portrait and editorial photography.",
    details: [
      { title: "The website", text: "Halide Atelier presents photography across weddings, portraits, celebrations and brand stories, with a studio presence in Mumbai and Bengaluru." },
      { title: "What it includes", text: "Selected galleries, dedicated albums, service packages and a session-booking page help visitors explore the work and enquire about a shoot." },
      { title: "Visual direction", text: "Full-width photography, warm tones and large serif headlines keep the images at the centre of the experience." },
    ],
  },
  {
    id: "nivaas",
    number: "02",
    title: "Nivaas",
    tagline: "A place to discover hostels, PGs and co-living stays.",
    categories: ["Property platform", "Web application"],
    url: "https://nivaas.iamshubham.in/",
    preview: nivaasPreview,
    summary: "A stay-discovery platform for comparing hostels and PGs across Indian cities.",
    details: [
      { title: "The website", text: "Nivaas brings hostel, paying-guest and co-living listings together, with monthly rent, room types, meals and house rules presented clearly." },
      { title: "What it includes", text: "City browsing, budget and stay-type filters, property details and booking-request pages. An owner console is linked for managing properties and incoming requests." },
      { title: "Visual direction", text: "A warm neutral palette, terracotta accents and photo-led listing cards make the search experience feel clear and welcoming." },
    ],
  },
  {
    id: "verbena-kitchen",
    number: "03",
    title: "Verbena Kitchen",
    tagline: "A welcoming website for a kitchen, bakery and roastery.",
    categories: ["Restaurant", "Ordering website"],
    url: "https://verbena-kitchen.iamshubham.in/",
    preview: verbenaPreview,
    summary: "A restaurant website bringing seasonal food, online ordering and table reservations together.",
    details: [
      { title: "The website", text: "Verbena Kitchen & Roastery showcases a neighbourhood cafe, bakery and wood-fired kitchen in Portland through its food, spaces and seasonal offerings." },
      { title: "What it includes", text: "A menu with dish details and customisation links, online ordering, table reservations, offers and an events schedule." },
      { title: "Visual direction", text: "Sunlit interiors, food photography, soft cream surfaces and green accents create a warm, relaxed atmosphere." },
    ],
  },
  {
    id: "parkezy",
    number: "04",
    title: "ParkEzy",
    tagline: "A focused landing page for finding and reserving parking.",
    categories: ["App landing page", "Mobility"],
    url: "https://parkezy.in/",
    preview: parkezyPreview,
    summary: "A product website introducing the ParkEzy parking app and guiding visitors to download it.",
    details: [
      { title: "The website", text: "ParkEzy explains how its app helps people find, compare and reserve parking near their destination before arriving." },
      { title: "What it includes", text: "App-screen previews, feature sections, frequently asked questions, a Google Play link and a download QR code. The App Store option is marked coming soon." },
      { title: "Visual direction", text: "Bright blue accents, clean white space and prominent phone mockups give the product story a direct, easy-to-scan presentation." },
    ],
  },
];
