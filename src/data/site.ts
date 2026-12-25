export type Lang = 'id' | 'en';

export interface ServiceLink {
  num: string;
  title: string;
  titleId: string;
  description: string;
  descriptionId: string;
  href: string;
}

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://permataindika.com').replace(
  /\/$/,
  ''
);

export const SITE_INFO = {
  brandName: 'PT Permata Indika Mandiri',
  shortName: 'PIM Cargo',
  defaultTitle: 'PIM Cargo - a sturdy, trusted land transportation company',
  defaultTitleId: 'PIM Cargo - Perusahaan Kargo Darat Kokoh & Terpercaya',
  defaultDescription:
    'PT Permata Indika Mandiri delivers overland transportation with its own fleet, proactive journey updates, and one contact who looks after your cargo from pickup until it is received.',
  defaultDescriptionId:
    'PT Permata Indika Mandiri mengirim kargo darat ke seluruh Indonesia dengan armada sendiri, pembaruan perjalanan yang proaktif, dan satu kontak yang mengurus muatan Anda dari penjemputan sampai diterima.',
  tagline: 'PT Permata Indika Mandiri — a sturdy, trusted land transportation company.',
  taglineId: 'PT Permata Indika Mandiri — perusahaan kargo darat yang kokoh dan terpercaya.',
  phoneDisplay: '0811-1192-7989',
  phoneE164: '+6281111927989',
  phoneHref: 'https://wa.me/6281111927989',
  email: 'CS@permataindika.com',
  address:
    'Green Lake View Apartemen C1170, Jl. Dewi Sartika H. Sueb No. 28, RT 003/RW 001, Cipayung, Ciputat, Kota Tangerang Selatan, Banten',
  addressParts: {
    streetAddress:
      'Green Lake View Apartemen C1170, Jl. Dewi Sartika H. Sueb No. 28, RT 003/RW 001, Cipayung',
    addressLocality: 'Ciputat, Kota Tangerang Selatan',
    addressRegion: 'Banten',
    addressCountry: 'ID',
  },
  logoSrc: '/images/pim-logo.png',
  ogImage: '/images/og-pim-cargo.jpg',
};

export const SERVICES_LIST: ServiceLink[] = [
  {
    num: '01',
    title: 'Dump Truck Rental',
    titleId: 'Sewa Dump Truck',
    description: 'CDD and CDL dump trucks for earthwork, haulage and construction projects.',
    descriptionId: 'Dump truck CDD dan CDL untuk pekerjaan tanah, angkut dan proyek konstruksi.',
    href: '/dump-truck-rental',
  },
  {
    num: '02',
    title: 'Box Rental',
    titleId: 'Sewa Box',
    description:
      'Enclosed box trucks for palletised and packaged goods, rented by the day, week or project.',
    descriptionId:
      'Truk box tertutup untuk barang berpalet dan kemasan, disewa harian, mingguan atau per proyek.',
    href: '/box-rental',
  },
  {
    num: '03',
    title: 'Refrigerated Rental',
    titleId: 'Sewa Refrigerated',
    description:
      'Temperature-controlled box trucks for food, medicine and other goods that must stay within a set range.',
    descriptionId:
      'Truk box bersuhu terkontrol untuk makanan, obat dan barang lain yang harus tetap dalam rentang tertentu.',
    href: '/refrigerated-rental',
  },
  {
    num: '04',
    title: 'Relocation Service',
    titleId: 'Layanan Relokasi',
    description:
      'Planned moves of offices, equipment and stock between sites, from packing to placement.',
    descriptionId:
      'Pemindahan kantor, peralatan dan stok yang terencana antar lokasi, dari pengemasan sampai penempatan.',
    href: '/relocation-service',
  },
  {
    num: '05',
    title: 'Warehouse Service',
    titleId: 'Layanan Gudang',
    description: 'Storage, handling and stock movement support, with stock records you can check.',
    descriptionId:
      'Dukungan penyimpanan, penanganan dan pergerakan stok, dengan catatan stok yang bisa Anda periksa.',
    href: '/warehouse-service',
  },
  {
    num: '06',
    title: 'Lubricant Sales Agent',
    titleId: 'Agen Penjualan Pelumas',
    description:
      'Engine, hydraulic and gear lubricants supplied for dump truck fleets, with scheduled reorders.',
    descriptionId:
      'Pelumas mesin, hidrolik dan gardan untuk armada dump truck, dengan pemesanan ulang terjadwal.',
    href: '/lubricant-sales-agent',
  },
  {
    num: '07',
    title: 'Cargo',
    titleId: 'Kargo',
    description:
      'Land transportation on our own fleet, with dispatch that keeps you updated from pickup to delivery.',
    descriptionId:
      'Kargo darat dengan armada sendiri, dispatch yang terus memberi kabar dari penjemputan sampai pengiriman.',
    href: '/cargo',
  },
  {
    num: '08',
    title: 'Project Cargo',
    titleId: 'Project Cargo',
    description:
      'Heavy and oversized loads for construction, mining and industrial projects, planned step by step.',
    descriptionId:
      'Muatan berat dan berlebih ukuran untuk konstruksi, tambang dan industri, direncanakan langkah demi langkah.',
    href: '/project-cargo',
  },
  {
    num: '09',
    title: 'Special Handling Cargo',
    titleId: 'Special Handling Cargo',
    description:
      'Secure transport for gold, two-wheel and four-wheel vehicles, with careful handling from pickup to delivery.',
    descriptionId:
      'Pengangkutan aman untuk emas, kendaraan roda dua dan roda empat, dengan penanganan hati-hati dari penjemputan sampai pengiriman.',
    href: '/special-handling-cargo',
  },
];

export const COMPANY_LINKS = [
  { label: 'About', labelId: 'Tentang', href: '/about' },
  { label: 'B2B Cargo', labelId: 'B2B Cargo', href: '/b2b-cargo' },
  { label: 'FAQ', labelId: 'FAQ', href: '/#faq' },
  { label: 'News', labelId: 'Berita', href: '/news' },
  { label: 'Contact', labelId: 'Kontak', href: '/contact' },
  { label: 'Terms & Conditions', labelId: 'Syarat & Ketentuan', href: '/terms' },
];

export function localizeHref(href: string, lang: Lang): string {
  if (!href.startsWith('/') || href.startsWith('//')) return href;
  if (lang === 'id') return href;
  if (href === '/') return '/en';
  if (href.startsWith('/#')) return `/en${href.slice(1)}`;
  if (href === '/en' || href.startsWith('/en/')) return href;
  return `/en${href}`;
}
