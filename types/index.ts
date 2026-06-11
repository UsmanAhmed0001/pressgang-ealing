/**
 * Press Gang Ealing — Shared TypeScript types
 */

// ─── Navigation ───────────────────────────────────────────────────────────────

export interface NavItem {
  label: string;
  href: string;
}

// ─── Process ──────────────────────────────────────────────────────────────────

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  /** Hex colour for the icon background and bottom accent bar */
  accent: string;
}

// ─── Services ─────────────────────────────────────────────────────────────────

export interface ServiceCard {
  title: string;
  description: string;
  price: string;
  badge: string | null;
  /** Hex colour for icon background tint and accent elements */
  accent: string;
}

// ─── Stats ────────────────────────────────────────────────────────────────────

export interface StatItem {
  value: string;
  label: string;
}

// ─── Trust ────────────────────────────────────────────────────────────────────

export interface TrustItem {
  title: string;
  subtitle: string;
}

// ─── Testimonials ─────────────────────────────────────────────────────────────

export interface Testimonial {
  initials: string;
  name: string;
  location: string;
  avatarBg: string;
  review: string;
}

// ─── Animation helpers ────────────────────────────────────────────────────────

export interface FloatingShapeProps {
  size: number;
  color: string;
  top: string;
  left: string;
  animationDuration: number;
  animationDelay: number;
  blurRadius: number;
}

// ─── Component props ──────────────────────────────────────────────────────────

export interface NavbarProps {
  scrolled: boolean;
  mobileOpen: boolean;
  onMobileToggle: () => void;
}

export interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}
