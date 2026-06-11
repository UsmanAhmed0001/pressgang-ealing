/**
 * Press Gang Ealing — Site constants
 * All data arrays live here so they can be shared across pages/components.
 */

import type {
  NavItem,
  ProcessStep,
  ServiceCard,
  Testimonial,
  StatItem,
  TrustItem,
} from "@/types";

// ─── Contact ──────────────────────────────────────────────────────────────────

export const CONTACT = {
  phone: "020 8997 1234",
  phoneHref: "tel:02089971234",
  email: "hello@pressgangealing.co.uk",
  emailHref: "mailto:hello@pressgangealing.co.uk",
  address: "Ealing, London, W5",
  website: "https://pressgangealing.co.uk",
} as const;

// ─── Navigation ───────────────────────────────────────────────────────────────

export const NAV_ITEMS: NavItem[] = [
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "Reviews", href: "#reviews" },
];

// ─── Stats ────────────────────────────────────────────────────────────────────

export const STATS: StatItem[] = [
  { value: "20+", label: "Years in Ealing" },
  { value: "1,000+", label: "Happy Customers" },
  { value: "5,000+", label: "Collections Done" },
  { value: "100%", label: "Fully Insured" },
];

// ─── Process steps ────────────────────────────────────────────────────────────

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "We Collect",
    description:
      "Book in under 60 seconds. Your dedicated driver arrives at the exact time you choose — no window, no waiting around.",
    accent: "#C8A96E",
  },
  {
    number: "02",
    title: "We Clean",
    description:
      "Garments treated with eco-certified, fabric-safe solvents. Every item hand-inspected before packaging — no shortcuts.",
    accent: "#1E3A5F",
  },
  {
    number: "03",
    title: "We Deliver",
    description:
      "Clean, pressed, beautifully packaged — returned to your door within 48 hours. Next-day and same-day express available.",
    accent: "#0A1628",
  },
];

// ─── Services ─────────────────────────────────────────────────────────────────

export const SERVICES: ServiceCard[] = [
  {
    title: "Dry Cleaning",
    description:
      "Expert solvent care for suits, coats, evening wear, and delicate fabrics. Professional stain removal included.",
    price: "From £8",
    badge: "Popular",
    accent: "#C8A96E",
  },
  {
    title: "Wash & Iron",
    description:
      "Freshly laundered and crisp-pressed shirts and workwear. Ready for your wardrobe, not your ironing board.",
    price: "From £12",
    badge: null,
    accent: "#1E3A5F",
  },
  {
    title: "Alterations",
    description:
      "In-house tailoring for hems, resizing, zip replacements, and bespoke repairs. Clothes that fit perfectly.",
    price: "From £10",
    badge: null,
    accent: "#4B5563",
  },
  {
    title: "Wedding Dress",
    description:
      "Specialist cleaning for your most precious garment. Tissue-wrapped, preservation-boxed, protected for decades.",
    price: "From £85",
    badge: "Specialist",
    accent: "#C8A96E",
  },
  {
    title: "Same-Day Express",
    description:
      "Need it back before evening? Our rush service collects and delivers the same day, guaranteed.",
    price: "From £15",
    badge: "Express",
    accent: "#1E3A5F",
  },
  {
    title: "Bundle Packages",
    description:
      "Value wash-and-fold for families & Airbnb hosts. 10 kg (£35) · 20 kg (£65) · 40 kg (£120) · 60 kg (£150).",
    price: "From £35",
    badge: null,
    accent: "#0A1628",
  },
];

// ─── Bundle pricing ───────────────────────────────────────────────────────────

export const BUNDLE_PRICES = [
  { label: "10 kg Wash & Fold", price: "£35" },
  { label: "20 kg Wash & Fold", price: "£65" },
  { label: "40 kg Bundle", price: "£120" },
  { label: "60 kg Bundle", price: "£150" },
] as const;

export const BUNDLE_INCLUDES = [
  "Detergent & softener included",
  "Tumble dry & neat folding",
  "Next-day turnaround guaranteed",
  "Same-day express on request",
  "Free collection over £30",
] as const;

// ─── Trust items ──────────────────────────────────────────────────────────────

export const TRUST_ITEMS: TrustItem[] = [
  { title: "48-Hour Turnaround", subtitle: "Next-day available" },
  { title: "Eco-Certified", subtitle: "Safe for your family" },
  { title: "Fully Insured", subtitle: "Every garment protected" },
  { title: "Free Collection", subtitle: "Orders over £30" },
  { title: "5-Star Rated", subtitle: "1,000+ happy locals" },
];

// ─── Testimonials ─────────────────────────────────────────────────────────────

export const TESTIMONIALS: Testimonial[] = [
  {
    initials: "SM",
    name: "Sarah M.",
    location: "Ealing Broadway",
    avatarBg: "#1E3A5F",
    review:
      "I've been using Press Gang for over five years — their dry cleaning is always perfect, and the door-to-door service is a genuine time-saver for busy people like me.",
  },
  {
    initials: "AD",
    name: "Anita D.",
    location: "South Ealing",
    avatarBg: "#C8A96E",
    review:
      "I was nervous about sending my wedding gown, but they handled it with exceptional care. It came back spotless, beautifully packaged, and looking brand new.",
  },
  {
    initials: "JT",
    name: "James T.",
    location: "Hanwell",
    avatarBg: "#374151",
    review:
      "Efficient, professional, and superb value. The collection and delivery service is absolutely brilliant. I'll never use another dry cleaner.",
  },
];

// ─── Footer ───────────────────────────────────────────────────────────────────

export const FOOTER_SERVICES = [
  "Dry Cleaning",
  "Wash & Iron",
  "Alterations",
  "Wedding Dress",
  "Bundle Packages",
  "Carpet Cleaning",
];

export const FOOTER_COMPANY = [
  { label: "About Us", href: "#" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "Reviews", href: "#reviews" },
  { label: "Refer a Friend", href: "#" },
];

export const FOOTER_LEGAL = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "Cookie Policy", href: "#" },
];
