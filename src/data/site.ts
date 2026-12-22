export interface ServiceLink {
  num: string;
  title: string;
  description: string;
  href: string;
}

export const SITE_INFO = {
  brandName: 'PT Permata Indika Mandiri',
  defaultTitle: 'PIM Cargo - a sturdy, trusted land freight company',
  tagline: 'PT Permata Indika Mandiri — a sturdy, trusted land freight company.',
  phoneDisplay: '0811-1192-7989',
  phoneHref: 'tel:+6281111927989',
  email: 'CS@permataindika.com',
  address:
    'Green Lake View Apartemen C1170, Jl. Dewi Sartika H. Sueb No. 28, RT 003/RW 001, Cipayung, Ciputat, Kota Tangerang Selatan, Banten',
  logoSrc: '/images/pim-logo.png',
};

export const SERVICES_LIST: ServiceLink[] = [
  {
    num: '01',
    title: 'Dump Truck Rental',
    description: 'CDD and CDL dump trucks for earthwork, haulage and construction projects.',
    href: '/dump-truck-rental',
  },
  {
    num: '02',
    title: 'Box Rental',
    description: 'Enclosed box trucks for palletised and packaged goods, rented by the day, week or project.',
    href: '/box-rental',
  },
  {
    num: '03',
    title: 'Refrigerated Rental',
    description:
      'Temperature-controlled box trucks for food, medicine and other goods that must stay within a set range.',
    href: '/refrigerated-rental',
  },
  {
    num: '04',
    title: 'Relocation Service',
    description: 'Planned moves of offices, equipment and stock between sites, from packing to placement.',
    href: '/relocation-service',
  },
  {
    num: '05',
    title: 'Warehouse Service',
    description: 'Storage, handling and stock movement support, with stock records you can check.',
    href: '/warehouse-service',
  },
  {
    num: '06',
    title: 'Lubricant Sales Agent',
    description:
      'Engine, hydraulic and gear lubricants supplied for dump truck fleets, with scheduled reorders.',
    href: '/lubricant-sales-agent',
  },
  {
    num: '07',
    title: 'Cargo',
    description: 'Land freight on our own fleet, with dispatch that keeps you updated from pickup to delivery.',
    href: '/cargo',
  },
  {
    num: '08',
    title: 'Project Cargo',
    description: 'Heavy and oversized loads for construction, mining and industrial projects, planned step by step.',
    href: '/project-cargo',
  },
  {
    num: '09',
    title: 'Special Handling Cargo',
    description:
      'Secure transport for gold, two-wheel and four-wheel vehicles, with careful handling from pickup to delivery.',
    href: '/special-handling-cargo',
  },
];

export const COMPANY_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'B2B Cargo', href: '/b2b-cargo' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'News', href: '/news' },
  { label: 'Contact', href: '/contact' },
  { label: 'Terms & Conditions', href: '/terms' },
];
