export interface RelatedPageLink {
  href: string;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
}

const ALL_SILO_PAGES: Record<string, RelatedPageLink> = {
  "/": {
    href: "/",
    eyebrow: "Resort Overview",
    title: "Annapurna Resort by PML Home",
    description:
      "Explore our coastal stay highlights, Golden Beach proximity, and verified guest impressions.",
    ctaLabel: "Visit Homepage",
  },
  "/things-to-do-in-puri": {
    href: "/things-to-do-in-puri",
    eyebrow: "Destination Guide",
    title: "Things to Do in Puri & Nearby Attractions",
    description:
      "Discover Puri Golden Beach, Shree Jagannath Temple, Puri Lighthouse, Swargadwar, Konark, and Chilika Lake.",
    ctaLabel: "Explore Things to Do in Puri",
  },
  "/about": {
    href: "/about",
    eyebrow: "Hospitality & Amenities",
    title: "About the Resort & Guest Essentials",
    description:
      "Learn about our 24-hour front desk, room comforts, CCTV security, and Baliapanda setting.",
    ctaLabel: "Explore About Us",
  },
  "/gallery": {
    href: "/gallery",
    eyebrow: "Visual Tour",
    title: "Resort & Beach Photo Gallery",
    description:
      "Inspect exterior, AC guest room, dining room, reception, and Golden Beach surroundings photographs.",
    ctaLabel: "View Photo Gallery",
  },
  "/blog": {
    href: "/blog",
    eyebrow: "Puri Travel Journal",
    title: "Travel Guides & Stay Planning",
    description:
      "Read practical local guides on Puri Sea Beach, Sri Jagannath Temple, and Baliapanda transit.",
    ctaLabel: "Read Travel Guides",
  },
  "/contact": {
    href: "/contact",
    eyebrow: "Direct Enquiries",
    title: "Contact, Map & Directions",
    description:
      "Call +91 90318 62064, send a WhatsApp stay enquiry, or open Google Maps directions.",
    ctaLabel: "Contact & Book",
  },
};

export function getRelatedPages(currentPath: string): RelatedPageLink[] {
  const orderMap: Record<string, string[]> = {
    "/about": ["/things-to-do-in-puri", "/gallery", "/contact"],
    "/things-to-do-in-puri": ["/about", "/gallery", "/contact"],
    "/gallery": ["/things-to-do-in-puri", "/about", "/contact"],
    "/blog": ["/things-to-do-in-puri", "/about", "/contact"],
    "/contact": ["/about", "/things-to-do-in-puri", "/gallery"],
  };

  const keys = orderMap[currentPath] ?? ["/", "/things-to-do-in-puri", "/contact"];
  return keys.map((key) => ALL_SILO_PAGES[key]).filter(Boolean);
}
