// ============================================================
//  data.js — Aura Living: All editable content in one place
//  Update categories, projects, testimonials, and nav links here.
// ============================================================

// ─── Navigation ────────────────────────────────────────────
export const NAV_LINKS = [
  { label: "Home",        href: "#home" },
  { label: "Categories",  href: "#categories" },
  { label: "Portfolio",   href: "#portfolio" },
  { label: "About",       href: "#about" },
  { label: "Contact",     href: "#contact" },
];

// ─── Hero Slides ───────────────────────────────────────────
export const HERO_SLIDES = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1800&q=85&fit=crop",
    tagline: "Transforming Spaces",
    headline: "Into Living Art",
    sub: "Where architecture meets emotion — interiors crafted for how you truly live.",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1800&q=85&fit=crop",
    tagline: "Refined by Detail",
    headline: "Defined by Soul",
    sub: "Every surface, texture, and light source chosen with quiet intention.",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1800&q=85&fit=crop",
    tagline: "Luxury Redefined",
    headline: "Beyond the Expected",
    sub: "Spaces that do not merely impress — they resonate.",
  },
];

// ─── Design Categories ─────────────────────────────────────
// Add / remove / rename categories freely. Each category shows
// a preview grid of `projects` filtered by its `id`.
export const CATEGORIES = [
  {
    id: "modern-minimalist",
    label: "Modern Minimalist",
    icon: "Layers",          // Lucide icon name
    description:
      "Clean lines, restrained palette, and deliberate negative space that lets form breathe.",
    coverImage:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&q=80&fit=crop",
  },
  {
    id: "luxury-living",
    label: "Luxury Living Rooms",
    icon: "Sofa",
    description:
      "Grand proportions, bespoke furnishings, and layered textures for the art of gathering.",
    coverImage:
      "https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?w=900&q=80&fit=crop",
  },
  {
    id: "architectural-kitchens",
    label: "Architectural Kitchens",
    icon: "ChefHat",
    description:
      "Precision-crafted cabinetry and sculptural islands where culinary ritual meets design.",
    coverImage:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=900&q=80&fit=crop",
  },
  {
    id: "corporate-spaces",
    label: "Corporate Spaces",
    icon: "Building2",
    description:
      "Workplaces that inspire performance — elegant, purposeful, and unmistakably premium.",
    coverImage:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&q=80&fit=crop",
  },
  {
    id: "cozy-bedrooms",
    label: "Cozy Bedrooms",
    icon: "Moon",
    description:
      "Sanctuaries of rest enveloped in warmth, softness, and carefully considered calm.",
    coverImage:
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=900&q=80&fit=crop",
  },
];

// ─── Portfolio Projects ────────────────────────────────────
// `category` maps to CATEGORIES id.
// `filter`   maps to portfolio filter buttons (Residential / Commercial / Hospitality).
export const PROJECTS = [
  // Modern Minimalist ──────────────────────────────────────
  {
    id: 1,
    title: "The Quiet Residence",
    location: "Delhi, India",
    category: "modern-minimalist",
    filter: "Residential",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80&fit=crop",
    span: "large",   // masonry sizing hint: large | small
  },
  {
    id: 2,
    title: "Palimpsest Loft",
    location: "Mumbai, India",
    category: "modern-minimalist",
    filter: "Residential",
    image: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=800&q=80&fit=crop",
    span: "small",
  },
  {
    id: 3,
    title: "Gallery Apartment",
    location: "Bangalore, India",
    category: "modern-minimalist",
    filter: "Residential",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80&fit=crop",
    span: "small",
  },

  // Luxury Living Rooms ─────────────────────────────────────
  {
    id: 4,
    title: "The Grand Parlour",
    location: "Gurgaon, India",
    category: "luxury-living",
    filter: "Residential",
    image: "https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?w=800&q=80&fit=crop",
    span: "large",
  },
  {
    id: 5,
    title: "Crimson & Gold Suite",
    location: "Hyderabad, India",
    category: "luxury-living",
    filter: "Residential",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80&fit=crop",
    span: "small",
  },
  {
    id: 6,
    title: "The Velvet Lounge",
    location: "Chennai, India",
    category: "luxury-living",
    filter: "Hospitality",
    image: "https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=800&q=80&fit=crop",
    span: "small",
  },

  // Architectural Kitchens ──────────────────────────────────
  {
    id: 7,
    title: "The Obsidian Kitchen",
    location: "Pune, India",
    category: "architectural-kitchens",
    filter: "Residential",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80&fit=crop",
    span: "large",
  },
  {
    id: 8,
    title: "Marble & Matte Studio",
    location: "Kolkata, India",
    category: "architectural-kitchens",
    filter: "Commercial",
    image: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=800&q=80&fit=crop",
    span: "small",
  },

  // Corporate Spaces ────────────────────────────────────────
  {
    id: 9,
    title: "Meridian HQ",
    location: "Mumbai, India",
    category: "corporate-spaces",
    filter: "Commercial",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80&fit=crop",
    span: "large",
  },
  {
    id: 10,
    title: "Apex Boardroom",
    location: "Delhi, India",
    category: "corporate-spaces",
    filter: "Commercial",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=80&fit=crop",
    span: "small",
  },
  {
    id: 11,
    title: "The Co-Lab Lounge",
    location: "Bangalore, India",
    category: "corporate-spaces",
    filter: "Commercial",
    image: "https://images.unsplash.com/photo-1604014237800-1c9102c219da?w=800&q=80&fit=crop",
    span: "small",
  },

  // Cozy Bedrooms ───────────────────────────────────────────
  {
    id: 12,
    title: "The Linen Refuge",
    location: "Jaipur, India",
    category: "cozy-bedrooms",
    filter: "Residential",
    image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80&fit=crop",
    span: "large",
  },
  {
    id: 13,
    title: "Dusk Suite",
    location: "Udaipur, India",
    category: "cozy-bedrooms",
    filter: "Hospitality",
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80&fit=crop",
    span: "small",
  },
];

// ─── Portfolio Filter Tabs ─────────────────────────────────
export const PORTFOLIO_FILTERS = ["All", "Residential", "Commercial", "Hospitality"];

// ─── Testimonials ──────────────────────────────────────────
export const TESTIMONIALS = [
  {
    id: 1,
    name: "Priya Mehta",
    role: "Homeowner, Delhi",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&q=80&fit=crop&crop=face",
    quote:
      "Aura Living didn't just redesign our home — they reimagined how we live within it. Every corner feels intentional, every material chosen with care. We feel luxury every single day.",
    rating: 5,
  },
  {
    id: 2,
    name: "Rahul Singhania",
    role: "CEO, Meridian Corp",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&q=80&fit=crop&crop=face",
    quote:
      "Our headquarters transformation was seamless. The team understood our brand identity intuitively and translated it into a workspace our clients are constantly impressed by.",
    rating: 5,
  },
  {
    id: 3,
    name: "Ananya Krishnan",
    role: "Design Enthusiast, Bangalore",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&q=80&fit=crop&crop=face",
    quote:
      "The attention to detail is extraordinary. From custom lighting to bespoke furniture selections, Aura Living elevated my apartment into something truly gallery-worthy.",
    rating: 5,
  },
  {
    id: 4,
    name: "Vikram Nair",
    role: "Hospitality Director, The Velvet Hotel",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&q=80&fit=crop&crop=face",
    quote:
      "Guest satisfaction scores jumped 40% after our lobby and suite redesign. Aura Living understood the balance between aesthetic boldness and functional hospitality.",
    rating: 5,
  },
];

// ─── About Section Stats ───────────────────────────────────
export const STATS = [
  { value: "12+",  label: "Years of Excellence" },
  { value: "340+", label: "Projects Delivered" },
  { value: "98%",  label: "Client Satisfaction" },
  { value: "24",   label: "Design Awards" },
];

// ─── Design Estimator Options ──────────────────────────────
// Used in the interactive estimator teaser section.
export const ESTIMATOR_ROOM_TYPES = [
  { id: "living",    label: "Living Room",   basePrice: 180000 },
  { id: "bedroom",   label: "Bedroom",       basePrice: 120000 },
  { id: "kitchen",   label: "Kitchen",       basePrice: 150000 },
  { id: "office",    label: "Home Office",   basePrice: 90000  },
  { id: "full-home", label: "Full Home",     basePrice: 600000 },
];

export const ESTIMATOR_STYLES = [
  { id: "minimalist", label: "Modern Minimalist", multiplier: 1.0 },
  { id: "luxury",     label: "Luxury Classic",    multiplier: 1.6 },
  { id: "eclectic",   label: "Eclectic",          multiplier: 1.3 },
  { id: "scandinavian", label: "Scandinavian",    multiplier: 1.1 },
];

// ─── Footer ────────────────────────────────────────────────
export const FOOTER_LINKS = {
  Company: ["About Us", "Our Process", "Careers", "Press"],
  Services: ["Residential", "Commercial", "Hospitality", "Consultation"],
  Legal:    ["Privacy Policy", "Terms of Service", "Cookie Policy"],
};

export const SOCIAL_LINKS = [
  { platform: "Instagram", href: "#", icon: "Instagram" },
  { platform: "Pinterest",  href: "#", icon: "Pin" },
  { platform: "LinkedIn",   href: "#", icon: "Linkedin" },
  { platform: "Behance",    href: "#", icon: "ExternalLink" },
];

export const CONTACT_INFO = {
  address: "14 Lodhi Estate, New Delhi, India – 110003",
  email:   "hello@aura-living.com",
  phone:   "+91 98765 43210",
};

