export const SITE_URL = 'https://getcostprice.com';
export const SITE_HOST = 'getcostprice.com';

// The app reads articles from the site's public WordPress REST API.
// If the site itself is unreachable (firewall, caching edge, etc.), it falls
// back to the WordPress.com public API for the same site.
export const API_BASES = [
  `${SITE_URL}/wp-json/wp/v2`,
  'https://public-api.wordpress.com/wp/v2/sites/258109696',
];

export const BRAND = {
  red: '#d62828',
  redDark: '#a61e1e',
  ink: '#0f1b2d',
};

export type ParentCategory = {
  id: number;
  name: string;
  short: string;
  icon: string; // Ionicons name
  pillarSlug: string;
};

export const PARENT_CATEGORIES: ParentCategory[] = [
  { id: 114, name: 'Home & Garden', short: 'Home', icon: 'home-outline', pillarSlug: 'home-improvement-cost-guide' },
  { id: 115, name: 'Auto', short: 'Auto', icon: 'car-sport-outline', pillarSlug: 'car-ownership-cost-guide' },
  { id: 116, name: 'Health & Beauty', short: 'Health', icon: 'medkit-outline', pillarSlug: 'healthcare-cost-guide' },
  { id: 117, name: 'Family & Life', short: 'Family', icon: 'people-outline', pillarSlug: 'family-cost-guide' },
  { id: 118, name: 'Insurance, Legal & Real Estate', short: 'Money', icon: 'shield-checkmark-outline', pillarSlug: 'insurance-legal-real-estate-cost-guide' },
  { id: 119, name: 'Business', short: 'Business', icon: 'briefcase-outline', pillarSlug: 'small-business-startup-cost-guide' },
  { id: 120, name: 'Travel & Moving', short: 'Travel', icon: 'airplane-outline', pillarSlug: 'travel-and-moving-cost-guide' },
  { id: 121, name: 'Electronics', short: 'Tech', icon: 'phone-portrait-outline', pillarSlug: 'electronics-price-guide' },
];

export type Tool = { slug: string; title: string; blurb: string; icon: string };

export const TOOLS: Tool[] = [
  { slug: 'roof-replacement-cost-calculator', title: 'Roof Replacement', blurb: 'Estimate a new roof by size, pitch and material.', icon: 'home-outline' },
  { slug: 'house-construction-cost-calculator', title: 'House & Barndominium', blurb: 'Ballpark a new build from bare lot to move-in.', icon: 'construct-outline' },
  { slug: 'concrete-slab-cost-calculator', title: 'Concrete Slab', blurb: 'Price slabs, driveways and patios by the yard.', icon: 'grid-outline' },
  { slug: 'closing-costs-calculator', title: 'Closing Costs', blurb: 'See what buying a home costs on closing day.', icon: 'key-outline' },
  { slug: 'car-repair-cost-estimator', title: 'Car Repair', blurb: 'Typical shop prices for common repairs.', icon: 'car-outline' },
  { slug: 'medical-dental-cost-estimator', title: 'Medical & Dental', blurb: 'Cash and insured prices for common procedures.', icon: 'medkit-outline' },
  { slug: 'moving-cost-calculator', title: 'Moving', blurb: 'Movers, truck rental, PODS and storage.', icon: 'cube-outline' },
  { slug: 'hvac-replacement-cost-calculator', title: 'HVAC Replacement', blurb: 'AC, furnace and heat pump replacement costs.', icon: 'thermometer-outline' },
];

export const INFO_PAGES = [
  { title: 'About GetCostPrice', path: '/about/' },
  { title: 'Contact us', path: '/contact/' },
  { title: 'Privacy policy', path: '/privacy-policy/' },
  { title: 'Disclaimer', path: '/disclaimer/' },
  { title: 'Terms of use', path: '/terms-and-conditions/' },
];
