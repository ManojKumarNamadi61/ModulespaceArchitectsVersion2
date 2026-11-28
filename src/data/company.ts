/**
 * Company information repository for Module Space Architects.
 *
 * Verified facts: company details and the user-supplied ten-project completed portfolio.
 * Every value wrapped in square brackets, e.g. "[Project title]", is an editable placeholder
 * and renders with a "to be confirmed" style until it is replaced with approved information.
 */

import p01GateDusk1 from "@/assets/Assets/project-01-hare-krishna/Ornate Golden Garden Gateway at Dusk-1.webp";
import p01HinduSunset2 from "@/assets/Assets/project-01-hare-krishna/Ornate Hindu Garden Entrance at Sunset-2.webp";
import p01EstateDusk3 from "@/assets/Assets/project-01-hare-krishna/Ornate Golden Estate Gate at Dusk-3.webp";
import p01KrishnaSunset4 from "@/assets/Assets/project-01-hare-krishna/Ornate Hare Krishna Gateway at Sunset-4.webp";
import p01Temple4 from "@/assets/Assets/project-01-hare-krishna/Grand Golden Hare Krishna Temple Entrance-4.webp";

import p02Cows1 from "@/assets/Assets/project-02-gaushala/Sunset Temple Pavilion and Cows-1.webp";
import p02Cows2 from "@/assets/Assets/project-02-gaushala/Golden-Hour Temple Garden with Cows-2.webp";
import p02Garden3 from "@/assets/Assets/project-02-gaushala/Golden-Hour Temple Garden Pavilion-3.webp";
import p02Pavilion4 from "@/assets/Assets/project-02-gaushala/Golden-Hour Gaushala Temple Pavilion-4.webp";
import p02Dusk4 from "@/assets/Assets/project-02-gaushala/Golden Pavilion at Dusk-4.webp";

import p03Aerial1 from "@/assets/Assets/project-03-gokula-kshetram/Aerial View of Ornate White Temple Complex-1.webp";
import p03Garden2 from "@/assets/Assets/project-03-gokula-kshetram/Grand Ivory Temple in Bloom-2.webp";
import p03Golden3 from "@/assets/Assets/project-03-gokula-kshetram/Golden-Hour Hindu Temple Garden-3.webp";
import p03Twilight4 from "@/assets/Assets/project-03-gokula-kshetram/Golden Twilight Temple Gardens-4.webp";
import p03Ornate2 from "@/assets/Assets/project-03-gokula-kshetram/Ornate White Stone Hindu Temple-2.webp";
import p03Stone4 from "@/assets/Assets/project-03-gokula-kshetram/Grand White Stone Temple Garden-4.webp";

import p04Atrium from "@/assets/Assets/project-04-srihari-raju-farm-house/Golden Courtyard Atrium with Lotus Bowl.webp";
import p04Exterior from "@/assets/Assets/project-04-srihari-raju-farm-house/Golden-Hour Villa Farmhouse Exterior.webp";
import p04Golden from "@/assets/Assets/project-04-srihari-raju-farm-house/Sri Hariraju Farm House in Golden Light.webp";
import p04Sunlit from "@/assets/Assets/project-04-srihari-raju-farm-house/Sunlit Terracotta Courtyard Retreat.webp";
import p04Pavilion from "@/assets/Assets/project-04-srihari-raju-farm-house/Terracotta Pavilion with Lush Tropical Gardens.webp";

import p05Aerial from "@/assets/Assets/project-05-mgu-engineering-colleges/Golden Aerial View of MGU Engineering College.webp";
import p05Academic from "@/assets/Assets/project-05-mgu-engineering-colleges/Modern Academic Building Campus.webp";
import p05Engineering from "@/assets/Assets/project-05-mgu-engineering-colleges/Modern Engineering College Campus.webp";
import p05Campus from "@/assets/Assets/project-05-mgu-engineering-colleges/Modern MGU Engineering College Campus.webp";

import p06Gateway from "@/assets/Assets/project-06-isro/ISRO NRSC Campus Gateway.webp";
import p06Entrance from "@/assets/Assets/project-06-isro/Modern Campus Building Entrance.webp";
import p06Observatory from "@/assets/Assets/project-06-isro/Sunset at the ISRO Observatory.webp";

import p07Golden from "@/assets/Assets/project-07-farm-house/Golden Hour Modern Villa Retreat.webp";
import p07Sunset from "@/assets/Assets/project-07-farm-house/Modern Farmhouse at Sunset.webp";
import p07Courtyard from "@/assets/Assets/project-07-farm-house/Sunset Luxury Villa Courtyard.webp";

import p08Concrete from "@/assets/Assets/project-08-gym-stadium/Modern Concrete Gym with Warm Lighting.webp";
import p08Landscape from "@/assets/Assets/project-08-gym-stadium/Modern Gym with Lush Landscaping.webp";
import p08Minimalist from "@/assets/Assets/project-08-gym-stadium/Modern Minimalist Gym Exterior.webp";
import p08Twilight from "@/assets/Assets/project-08-gym-stadium/Twilight Glow Modern Gym Exterior.webp";

import p09Dusk2 from "@/assets/Assets/project-09-yadadri-temple/Yadadri Temple at Dusk-2.webp";
import p09Dusk4 from "@/assets/Assets/project-09-yadadri-temple/Yadadri Temple at Dusk-4.webp";
import p09Golden1 from "@/assets/Assets/project-09-yadadri-temple/Yadadri Temple at Golden Dusk-1.webp";
import p09Golden3 from "@/assets/Assets/project-09-yadadri-temple/Yadadri Temple at Golden Dusk-3.webp";

import p10Sunset1 from "@/assets/Assets/project-10-bheemavaram-farm-house/Cinematic Sunset Villa with Veranda Glow-1.webp";
import p10Dusk3 from "@/assets/Assets/project-10-bheemavaram-farm-house/Luxurious Farmhouse at Dusk-3.webp";
import p10Twilight2 from "@/assets/Assets/project-10-bheemavaram-farm-house/Twilight Villa with Glowing Veranda-2.webp";
import p10Warm4 from "@/assets/Assets/project-10-bheemavaram-farm-house/Warm Dusk at the Elegant Residence-4.webp";

import homeHeroBackground from "@/assets/Assets/Home.Hero Background.webp";
import footerImage from "@/assets/Assets/Footer.webp";

const heroFacade = p01GateDusk1;

export const ESTABLISHED = 2004;

export function yearsInPractice(now: Date = new Date()): number {
  return now.getFullYear() - ESTABLISHED;
}

export const company = {
  name: "Module Space Architects",
  shortName: "Module Space",
  established: ESTABLISHED,
  headquarters: "Hyderabad, Telangana, India",
  coordinates: "17.3850° N, 78.4867° E",
  heroImage: homeHeroBackground,
  heroImageMobile: homeHeroBackground,
  introduction:
    "Module Space Architects is an architectural practice based in Hyderabad, established in 2004. The studio works across institutional, public, corporate, residential and planning commissions, taking each project from its first brief through design development and delivery.",
  overview: [
    "The practice approaches every commission by first understanding it: the site and its climate, the people who will use the building, the operational needs of the client and the regulatory frame within which the work must be delivered.",
    "Design decisions follow from that understanding. Plans are organised around how spaces are actually used, structure and services are resolved early, and material choices are made for durability and ease of maintenance as much as for appearance.",
    "The result the studio works towards is a built environment that functions well on its first day and continues to serve its occupants for decades.",
  ],
  vision: "[Approved vision statement — to be provided by Module Space Architects]",
  mission: "[Approved mission statement — to be provided by Module Space Architects]",
  contact: {
    address: "[Office address], Hyderabad, Telangana, India",
    email: "[official@email]",
    phone: "[+91 contact number]",
    hours: "[Office timings]",
    website: "[Website address]",
    social: [
      { label: "LinkedIn", handle: "[LinkedIn profile]" },
      { label: "Instagram", handle: "[Instagram handle]" },
    ],
  },
} as const;

export type Service = {
  slug: string;
  name: string;
  intro: string;
  scope: string[];
  requirements: string;
  value: string;
};

/** Service categories from the company brief — confirm the final list with the practice. */
export const services: Service[] = [
  {
    slug: "architectural-design",
    name: "Architectural Design",
    intro: "Complete design services for new buildings, from concept to construction documentation.",
    scope: ["Site analysis and feasibility", "Concept and schematic design", "Statutory approval drawings", "Working drawings"],
    requirements: "New-build projects requiring a single, accountable design lead.",
    value: "A coordinated design that is buildable, compliant and aligned with the brief.",
  },
  {
    slug: "interior-architecture",
    name: "Interior Architecture",
    intro: "Interior environments planned together with the architecture rather than applied afterwards.",
    scope: ["Space planning", "Interior detailing", "Material and finish specification", "Lighting coordination"],
    requirements: "Fit-outs, refurbishments and interiors for new buildings.",
    value: "Interiors that work with the building's structure, light and services.",
  },
  {
    slug: "residential",
    name: "Residential Architecture",
    intro: "Private residences, villas and multi-unit housing designed around the way people live.",
    scope: ["Individual residences", "Villas and row housing", "Apartment buildings", "Renovations and extensions"],
    requirements: "Private clients and developers seeking considered, long-lasting homes.",
    value: "Homes planned for comfort, climate and the specific needs of a household.",
  },
  {
    slug: "commercial",
    name: "Commercial Architecture",
    intro: "Workplaces and commercial buildings planned for efficient operation and flexibility.",
    scope: ["Office buildings", "Corporate campuses", "Retail and mixed-use", "Adaptive reuse"],
    requirements: "Corporate clients and developers with defined operational and leasing goals.",
    value: "Efficient floor plates, clear circulation and buildings that adapt over time.",
  },
  {
    slug: "institutional",
    name: "Institutional Architecture",
    intro: "Buildings for education, health, culture and civic use, where long service life is essential.",
    scope: ["Educational facilities", "Healthcare buildings", "Cultural and community buildings", "Campus buildings"],
    requirements: "Institutions with complex user groups and rigorous functional programmes.",
    value: "Robust, legible buildings that serve large numbers of users reliably.",
  },
  {
    slug: "government",
    name: "Government & Public Sector",
    intro: "Public buildings and infrastructure delivered within public-sector processes and standards.",
    scope: ["Public buildings", "Administrative facilities", "Tender documentation", "Compliance and approvals"],
    requirements: "Government departments and public bodies requiring accountable delivery.",
    value: "Transparent documentation and designs that meet public standards and budgets.",
  },
  {
    slug: "master-planning",
    name: "Master Planning",
    intro: "Site-wide plans that set out land use, movement, phasing and built form.",
    scope: ["Land-use planning", "Phasing strategies", "Infrastructure coordination", "Design guidelines"],
    requirements: "Large sites, campuses and townships developed over several phases.",
    value: "A clear framework that guides development consistently over many years.",
  },
  {
    slug: "urban-planning",
    name: "Urban Planning",
    intro: "Planning at neighbourhood and district scale, connecting buildings with streets and open space.",
    scope: ["Urban design frameworks", "Public realm planning", "Mobility and access", "Density studies"],
    requirements: "Public bodies and developers shaping larger urban areas.",
    value: "Coherent, walkable places with a strong relationship between building and street.",
  },
  {
    slug: "consultancy",
    name: "Project Planning & Consultancy",
    intro: "Advisory services that help clients define, evaluate and plan a project before design begins.",
    scope: ["Brief development", "Feasibility studies", "Area programming", "Design reviews"],
    requirements: "Clients at an early stage who need clarity before committing to a project.",
    value: "Informed decisions on scope, cost and timeline at the outset.",
  },
  {
    slug: "design-development",
    name: "Design Development",
    intro: "Detailed resolution of an approved concept into coordinated technical design.",
    scope: ["Structural and services coordination", "Façade and detail design", "Specifications", "Site supervision support"],
    requirements: "Projects moving from approved concept to construction.",
    value: "A fully resolved design that reduces risk and change during construction.",
  },
];

export const philosophy = [
  { title: "Context", text: "Every project begins with its site — orientation, climate, topography, neighbours and local building traditions." },
  { title: "Function", text: "Plans are shaped by how a building is actually used, so that daily operation is simple and intuitive." },
  { title: "Spatial order", text: "Clear organisation of spaces, circulation and thresholds gives buildings their legibility." },
  { title: "Expression", text: "Architectural form is restrained and purposeful, derived from structure, light and use." },
  { title: "Material", text: "Materials are selected for durability, climate suitability, maintenance and honest ageing." },
  { title: "Environment", text: "Passive strategies — shading, ventilation and daylight — are considered before mechanical solutions." },
  { title: "People", text: "Comfort, safety and dignity of the people who occupy a building guide the detail of every space." },
  { title: "Longevity", text: "Buildings are designed to remain relevant and adaptable well beyond their first use." },
];

export type GalleryImage = { src: string; alt: string; caption: string };

/** Maximum supplied gallery size; gallery rendering uses each project's actual image count. */
export const PROJECT_PHOTO_COUNT = 6;

export type Project = {
  slug: string;
  title: string;
  category: string;
  location: string;
  status: string;
  overview: string;
  image: string;
  imageAlt: string;
  gallery: GalleryImage[];
  featured: boolean;
};

/** User-supplied completed portfolio with project-specific photographs. */
export const projects: Project[] = [
  {
    "slug": "hare-krishna-entrance-exit-arch-gate",
    "title": "Hare Krishna Movement – Entrance & Exit Arch Gate",
    "category": "Religious & Spiritual",
    "location": "[Location to be confirmed]",
    "status": "Completed",
    "overview": "A distinctive architectural entrance and exit gateway designed for the Hare Krishna Movement, creating a welcoming and spiritually meaningful arrival experience. The project focuses on architectural identity, visual prominence, structural composition, and a harmonious relationship between traditional religious character and functional movement. The gateway establishes a recognizable entrance while maintaining a dignified architectural presence.",
    "image": p01GateDusk1,
    "imageAlt": "Hare Krishna Movement – Entrance & Exit Arch Gate",
    "gallery": [
      { src: p01GateDusk1, alt: "Hare Krishna Movement – Entrance & Exit Arch Gate at Dusk", caption: "Main entrance view at dusk." },
      { src: p01HinduSunset2, alt: "Hindu Garden Entrance at Sunset", caption: "Side view with sunset lighting." },
      { src: p01EstateDusk3, alt: "Golden Estate Gate at Dusk", caption: "Another angle at dusk." },
      { src: p01KrishnaSunset4, alt: "Hare Krishna Gateway at Sunset", caption: "Close-up with ornamental details." },
      { src: p01Temple4, alt: "Grand Golden Hare Krishna Temple Entrance", caption: "Wide shot of the temple entrance." },
    ],
    "featured": true
  },
  {
    "slug": "gaushala",
    "title": "Gaushala",
    "category": "Religious & Spiritual",
    "location": "Yenkapally, Moinabad, Ranga Reddy District, Hyderabad, Telangana",
    "status": "Completed",
    "overview": "A thoughtfully planned modern Gaushala incorporating a dedicated Shri Krishna Temple within its architectural environment. The project brings together traditional Indian spiritual values, animal-care facilities, and functional institutional planning. The architectural approach creates a peaceful environment that reflects the cultural and spiritual significance of cow protection while integrating the temple as an important focal point.",
    "image": p02Cows1,
    "imageAlt": "Gaushala",
    "gallery": [
      { src: p02Cows1, alt: "Sunset Temple Pavilion and Cows", caption: "Main pavilion with cows at sunset." },
      { src: p02Cows2, alt: "Golden-Hour Temple Garden with Cows", caption: "Temple garden view with cows." },
      { src: p02Garden3, alt: "Golden-Hour Temple Garden Pavilion", caption: "Close-up of the temple garden pavilion." },
      { src: p02Pavilion4, alt: "Golden-Hour Gaushala Temple Pavilion", caption: "Another angle of the temple pavilion." },
      { src: p02Dusk4, alt: "Golden Pavilion at Dusk", caption: "Pavilion view at dusk." },
    ],
    "featured": true
  },
  {
    "slug": "hare-krishna-gokula-kshetram",
    "title": "Hare Krishna Gokula Kshetram",
    "category": "Religious & Spiritual",
    "location": "[Location to be confirmed]",
    "status": "Completed",
    "overview": "A religious and spiritual development designed around the cultural and devotional identity of the Hare Krishna movement. The project emphasizes a harmonious architectural environment that supports spiritual activities, religious gatherings, and visitor experiences. Its architectural identity reflects the importance of traditional Indian spiritual values while creating an organized and welcoming built environment.",
    "image": p03Aerial1,
    "imageAlt": "Hare Krishna Gokula Kshetram",
    "gallery": [
      { src: p03Aerial1, alt: "Aerial View of Ornate White Temple Complex", caption: "Aerial view showing the temple layout." },
      { src: p03Garden2, alt: "Grand Ivory Temple in Bloom", caption: "Temple in bloom during golden hour." },
      { src: p03Golden3, alt: "Golden-Hour Hindu Temple Garden", caption: "Temple garden with golden lighting." },
      { src: p03Twilight4, alt: "Golden Twilight Temple Gardens", caption: "Twilight view of the temple gardens." },
      { src: p03Ornate2, alt: "Ornate White Stone Hindu Temple", caption: "Close-up of the temple's ornate details." },
      { src: p03Stone4, alt: "Grand White Stone Temple Garden", caption: "Wide shot of the white stone temple garden." },
    ],
    "featured": true
  },
  {
    "slug": "srihari-raju-farm-house",
    "title": "Srihari Raju Farm House",
    "category": "Residential",
    "location": "[Location to be confirmed]",
    "status": "Completed",
    "overview": "An exclusive farmhouse residence designed to create a comfortable connection between residential living and the surrounding natural environment. The project focuses on spacious living, architectural character, functional planning, and a peaceful residential atmosphere. The design brings together the experience of countryside living with the comfort and requirements of a contemporary private residence.",
    "image": p04Atrium,
    "imageAlt": "Srihari Raju Farm House",
    "gallery": [
      { src: p04Atrium, alt: "Golden Courtyard Atrium with Lotus Bowl", caption: "Atrium view with lotus bowl." },
      { src: p04Exterior, alt: "Golden-Hour Villa Farmhouse Exterior", caption: "Exterior view during golden hour." },
      { src: p04Golden, alt: "Sri Hariraju Farm House in Golden Light", caption: "Farmhouse view in golden light." },
      { src: p04Sunlit, alt: "Sunlit Terracotta Courtyard Retreat", caption: "Terracotta courtyard retreat." },
      { src: p04Pavilion, alt: "Terracotta Pavilion with Lush Tropical Gardens", caption: "Pavilion view with tropical gardens." },
    ],
    "featured": true
  },
  {
    "slug": "mgu-engineering-colleges",
    "title": "MGU Engineering Colleges",
    "category": "Educational",
    "location": "[Location to be confirmed]",
    "status": "Completed",
    "overview": "An educational infrastructure project focused on creating functional and organized academic environments. The architectural planning emphasizes institutional identity, efficient circulation, learning spaces, and the requirements of an engineering education campus. The project represents an approach to educational architecture that balances practical functionality with a professional institutional environment.",
    "image": p05Aerial,
    "imageAlt": "MGU Engineering Colleges",
    "gallery": [
      { src: p05Aerial, alt: "Golden Aerial View of MGU Engineering College", caption: "Aerial view of the engineering college." },
      { src: p05Academic, alt: "Modern Academic Building Campus", caption: "Academic building view." },
      { src: p05Engineering, alt: "Modern Engineering College Campus", caption: "Engineering college campus view." },
      { src: p05Campus, alt: "Modern MGU Engineering College Campus", caption: "Another view of the engineering college campus." },
    ],
    "featured": true
  },
  {
    "slug": "isro",
    "title": "ISRO",
    "category": "Institutional",
    "location": "[Location to be confirmed]",
    "status": "Completed",
    "overview": "An institutional architecture project associated with the Indian Space Research Organisation (ISRO). The project reflects the importance of precision, functionality, and professional institutional planning. Its architectural approach focuses on creating an organized built environment that responds to the requirements and identity of a specialized institutional setting.",
    "image": p06Gateway,
    "imageAlt": "ISRO",
    "gallery": [
      { src: p06Gateway, alt: "ISRO NRSC Campus Gateway", caption: "Main gateway of the ISRO campus." },
      { src: p06Entrance, alt: "Modern Campus Building Entrance", caption: "Entrance view of the campus building." },
      { src: p06Observatory, alt: "Sunset at the ISRO Observatory", caption: "Observatory view at sunset." },
    ],
    "featured": false
  },
  {
    "slug": "farm-house",
    "title": "Farm House",
    "category": "Residential",
    "location": "[Location to be confirmed]",
    "status": "Completed",
    "overview": "A premium farmhouse residential development designed to provide a peaceful and comfortable living experience. The project emphasizes the relationship between architecture, landscape, and residential spaces. The planning creates a balance between indoor living and outdoor surroundings, offering a private residential environment that combines functional spaces with the character of countryside living.",
    "image": p07Golden,
    "imageAlt": "Farm House",
    "gallery": [
      { src: p07Golden, alt: "Golden Hour Modern Villa Retreat", caption: "Villa retreat view during golden hour." },
      { src: p07Sunset, alt: "Modern Farmhouse at Sunset", caption: "Farmhouse view at sunset." },
      { src: p07Courtyard, alt: "Sunset Luxury Villa Courtyard", caption: "Courtyard view of the luxury villa." },
    ],
    "featured": false
  },
  {
    "slug": "gym-indoor-stadium",
    "title": "Gym & Indoor Stadium",
    "category": "Sports & Recreation",
    "location": "[Location to be confirmed]",
    "status": "Completed",
    "overview": "A sports and recreational infrastructure project designed to accommodate indoor fitness, physical training, and sporting activities. The project focuses on functional space planning, efficient circulation, and an organized indoor sports environment. The architectural development emphasizes the requirements of fitness and recreational facilities while creating a purposeful environment for sports, exercise, and physical well-being.",
    "image": p08Concrete,
    "imageAlt": "Gym & Indoor Stadium",
    "gallery": [
      { src: p08Concrete, alt: "Modern Concrete Gym with Warm Lighting", caption: "Gym exterior with warm lighting." },
      { src: p08Landscape, alt: "Modern Gym with Lush Landscaping", caption: "Gym view with lush landscaping." },
      { src: p08Minimalist, alt: "Modern Minimalist Gym Exterior", caption: "Minimalist exterior view of the gym." },
      { src: p08Twilight, alt: "Twilight Glow Modern Gym Exterior", caption: "Gym exterior glowing at twilight." },
    ],
    "featured": false
  },
  {
    "slug": "yadadri-temple",
    "title": "Yadadri Temple",
    "category": "Religious & Spiritual",
    "location": "[Location to be confirmed]",
    "status": "Completed",
    "overview": "A religious architecture project associated with the spiritual and cultural significance of Yadadri Temple. The architectural development reflects the importance of traditional religious environments, spiritual identity, and devotional experiences. The project highlights the relationship between religious architecture, cultural values, and the creation of meaningful spaces for worship and visitors.",
    "image": p09Dusk2,
    "imageAlt": "Yadadri Temple",
    "gallery": [
      { src: p09Dusk2, alt: "Yadadri Temple at Dusk", caption: "Temple view at dusk." },
      { src: p09Dusk4, alt: "Yadadri Temple at Dusk", caption: "Another dusk view of the temple." },
      { src: p09Golden1, alt: "Yadadri Temple at Golden Dusk", caption: "Temple at golden dusk." },
      { src: p09Golden3, alt: "Yadadri Temple at Golden Dusk", caption: "Another view at golden dusk." },
    ],
    "featured": false
  },
  {
    "slug": "bheemavaram-farm-house",
    "title": "Bheemavaram Farm House",
    "category": "Residential",
    "location": "[Location to be confirmed]",
    "status": "Completed",
    "overview": "A premium farmhouse residence featuring a distinctive architectural character and a carefully developed landscape environment. The residence combines elegant exterior architecture, welcoming entrance spaces, covered verandas, and landscaped outdoor surroundings. The project creates a comfortable connection between indoor and outdoor living through its residential planning, garden spaces, pathways, and architectural detailing. The overall development establishes a peaceful and inviting farmhouse environment.",
    "image": p10Sunset1,
    "imageAlt": "Bheemavaram Farm House",
    "gallery": [
      { src: p10Sunset1, alt: "Cinematic Sunset Villa with Veranda Glow", caption: "Villa with glowing veranda at sunset." },
      { src: p10Dusk3, alt: "Luxurious Farmhouse at Dusk", caption: "Farmhouse view at dusk." },
      { src: p10Twilight2, alt: "Twilight Villa with Glowing Veranda", caption: "Twilight view of the villa." },
      { src: p10Warm4, alt: "Warm Dusk at the Elegant Residence", caption: "Elegant residence at warm dusk." },
    ],
    "featured": false
  }
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function relatedProjects(project: Project, limit = 3): Project[] {
  const others = projects.filter((p) => p.slug !== project.slug);
  const same = others.filter((p) => p.category === project.category);
  const rest = others.filter((p) => p.category !== project.category);
  return [...same, ...rest].slice(0, limit);
}

export const projectCategories = [
  "Religious & Spiritual",
  "Residential",
  "Educational",
  "Institutional",
  "Sports & Recreation",
];

export const sectors = [
  { name: "Government organisations", note: "[Approved organisations and project associations]" },
  { name: "Institutional clients", note: "[Approved organisations and project associations]" },
  { name: "Corporate organisations", note: "[Approved organisations and project associations]" },
  { name: "Real estate developers", note: "[Approved organisations and project associations]" },
  { name: "Private clients", note: "[Approved references, where permitted]" },
  { name: "Professional collaborators", note: "[Consultants and partner firms]" },
];

export const leadership = [
  { role: "Founder & Principal Architect", name: "[Name]", qualifications: "[Qualifications]", bio: "[Professional biography]", memberships: "[Professional memberships]" },
  { role: "Director", name: "[Name]", qualifications: "[Qualifications]", bio: "[Professional biography]", memberships: "[Professional memberships]" },
  { role: "Senior Architect", name: "[Name]", qualifications: "[Qualifications]", bio: "[Professional biography]", memberships: "[Professional memberships]" },
];

export const timeline = [
  { year: "2004", title: "Practice established", text: "Module Space Architects is founded in Hyderabad, Telangana." },
  { year: "[Year]", title: "[Milestone]", text: "[Verified project milestone or professional development]" },
  { year: "[Year]", title: "[Milestone]", text: "[New capability or significant collaboration]" },
  { year: "[Year]", title: "[Milestone]", text: "[Verified recognition]" },
];

export const credentials = [
  { label: "Professional registration", value: "[Council of Architecture registration, if applicable]" },
  { label: "Memberships", value: "[Professional bodies]" },
  { label: "Certifications", value: "[Certifications]" },
  { label: "Awards & recognition", value: "[Verified awards]" },
];

export const enquiryCategories = [
  "Residential",
  "Commercial",
  "Institutional",
  "Government / Public sector",
  "Interior architecture",
  "Master planning / Urban planning",
  "Consultancy",
  "Other",
] as const;

export const studioCopy = {
  heroTitle: "Architecture with purpose.",
  heroIntroduction: "Thoughtful design shaped by people, place and everyday life.",
  homeAbout: [
    `Module Space Architects is a Hyderabad practice established in ${ESTABLISHED}. We design buildings and interiors around the people who use them.`,
    "We work closely with clients from the first brief to the final detail, balancing practical needs with lasting quality.",
  ],
  aboutCompany: [
    `Module Space Architects was established in Hyderabad in ${ESTABLISHED}. The studio works across architecture, interiors and planning.`,
    "Our design focus is simple: understand the brief, respond to the site and make spaces that work well.",
    "We value clear thinking, careful detail and close collaboration with every client.",
  ],
} as const;

export const expertise = [
  { title: "Residential Architecture", text: "Homes shaped around daily life, climate and context." },
  { title: "Commercial Architecture", text: "Clear, flexible spaces for work and business." },
  { title: "Interior Design", text: "Interiors planned with light, material and use in mind." },
  { title: "Renovation & Restoration", text: "Thoughtful updates that respect what already exists." },
  { title: "Landscape Design", text: "Outdoor spaces that connect buildings with their setting." },
  { title: "Project Management", text: "Coordinated decisions from early planning to delivery." },
] as const;

export const processSteps = [
  { title: "Discovery & Consultation", text: "We listen, visit the site and define the brief together." },
  { title: "Concept & Design", text: "We develop a clear design direction and refine it with you." },
  { title: "Planning & Development", text: "We coordinate drawings, approvals, materials and technical details." },
  { title: "Execution & Delivery", text: "We support the work on site and stay focused on the agreed design." },
] as const;

export const approachPrinciples = [
  { title: "Understanding the client", text: "We begin with your needs, priorities and the way you want to use the space." },
  { title: "Understanding the site", text: "We study context, climate, access and the character of each location." },
  { title: "Designing with purpose", text: "Every space, material and detail has a clear reason to be there." },
  { title: "Delivering with precision", text: "We coordinate the design carefully and carry its intent through delivery." },
] as const;

/** Illustrative slider content only. Replace with approved client quotes before publishing. */
export const testimonials = [
  {
    quote: "The team made the process clear from the first meeting. Every design decision was explained in simple terms.",
    name: "[Client name]",
    role: "Residential project",
    location: "[Location]",
  },
  {
    quote: "They listened carefully and turned a complex brief into a calm, practical and beautifully resolved space.",
    name: "[Client name]",
    role: "Commercial project",
    location: "[Location]",
  },
  {
    quote: "The design feels considered at every scale, from the overall plan to the smallest interior detail.",
    name: "[Client name]",
    role: "Interior design project",
    location: "[Location]",
  },
  {
    quote: "Communication stayed clear throughout. We always understood the next step and why it mattered.",
    name: "[Client name]",
    role: "Institutional project",
    location: "[Location]",
  },
  {
    quote: "The result respects the site and works beautifully for the people who use it every day.",
    name: "[Client name]",
    role: "Planning project",
    location: "[Location]",
  },
] as const;

