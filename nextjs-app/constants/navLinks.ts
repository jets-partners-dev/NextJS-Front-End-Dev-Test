export const MENU_ITEMS = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    submenu: [
      {
        label: "Private Charter",
        href: "/private-charter",
      },
      { label: "Cargo", href: "/cargo" },
      { label: "Medevac", href: "/medevac" },
      { label: "War Zones", href: "/war-zones" },
    ],
  },
  { label: "Empty Legs", href: "/emptylegs" },
  {
    label: "Sales & Acquisitions",
    href: "/sales-aquisitions",
  },
  {
    label: "Fleet",
    href: "/fleet",
    submenu: [
      { label: "Gulfstream", href: "/gulfstream" },
      { label: "King Air 200", href: "/king-air-200" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Careers", href: "/careers" },
];

export const SITEMAP_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Fleet", href: "/fleet" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];
