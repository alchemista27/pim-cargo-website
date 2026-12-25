export interface RouteLandingData {
  slug: string;
  origin: string;
  destination: string;
  distanceKm: string;
  estTransitId: string;
  estTransitEn: string;
  heroImg: string;
  heroAltId: string;
  heroAltEn: string;
  titleId: string;
  titleEn: string;
  leadId: string;
  leadEn: string;
  summaryId: string;
  summaryEn: string;
  fleetsId: string[];
  fleetsEn: string[];
  faqsId: { question: string; answer: string }[];
  faqsEn: { question: string; answer: string }[];
}

export const POPULAR_ROUTES: RouteLandingData[] = [
  {
    slug: '/kargo-jakarta-surabaya',
    origin: 'Jakarta',
    destination: 'Surabaya',
    distanceKm: '±780 km',
    estTransitId: '2–3 hari perjalanan darat (menyesuaikan jadwal muat & cuaca)',
    estTransitEn: '2–3 days overland transit (depending on loading schedule & weather)',
    heroImg: '/images/armada-truk-jalan-tol-pim.webp',
    heroAltId: 'Armada truk kargo darat rute Jakarta ke Surabaya melalui tol Trans-Jawa',
    heroAltEn: 'Land transportation truck fleet on the Jakarta to Surabaya Trans-Java corridor',
    titleId: 'Jasa Kargo Darat Jakarta – Surabaya',
    titleEn: 'Jakarta – Surabaya Land Transportation',
    leadId:
      'Pengiriman FTL, LTL, truk box, dan berpendingin melalui koridor tol Trans-Jawa dengan pembaruan status proaktif dan verifikasi PIN di lokasi jemput.',
    leadEn:
      'FTL, LTL, box truck, and refrigerated shipments across the Trans-Java toll corridor with proactive status alerts and pickup PIN verification.',
    summaryId:
      'Rute Jakarta–Surabaya adalah salah satu koridor distribusi tersibuk kami. Armada milik sendiri diberangkatkan setiap minggu untuk kebutuhan pabrik, ritel modern, distributor bahan pangan, dan proyek konstruksi di Jawa Timur.',
    summaryEn:
      'The Jakarta–Surabaya lane is one of our busiest distribution corridors. Our own fleet dispatches weekly for manufacturers, modern retail, food distributors, and construction projects across East Java.',
    fleetsId: [
      'CDD & CDL Box untuk barang kering, karton, dan palet',
      'Refrigerated Box Truck (suhu terkontrol) untuk makanan & farmasi',
      'Trailer / Flatbed & Dump Truck untuk proyek dan muatan berat',
      'Layanan FTL (satu truk penuh) maupun LTL (muatan gabungan)',
    ],
    fleetsEn: [
      'CDD & CDL box trucks for dry, packaged, and palletised goods',
      'Refrigerated box trucks (temperature-controlled) for food & medicine',
      'Trailers, flatbeds, and dump trucks for project and heavy loads',
      'FTL (dedicated truck) and LTL (shared load) options',
    ],
    faqsId: [
      {
        question: 'Berapa estimasi waktu kirim kargo Jakarta ke Surabaya?',
        answer:
          'Estimasi standar adalah 2–3 hari perjalanan darat melalui tol Trans-Jawa, tergantung titik jemput, jadwal bongkar, serta kondisi cuaca di jalan.',
      },
      {
        question: 'Apakah tersedia layanan jemput langsung di area Jabodetabek?',
        answer:
          'Ya, tim kami menjemput langsung dari gudang, pabrik, atau lokasi proyek di seluruh Jabodetabek dan mengantar sampai alamat penerima di Surabaya dan sekitarnya.',
      },
      {
        question: 'Bagaimana cara mendapatkan estimasi harga rute Jakarta–Surabaya?',
        answer:
          'Kirimkan berat, dimensi, jenis barang, dan tanggal jemput melalui WhatsApp 0811-1192-7989 atau form estimasi cepat di beranda.',
      },
    ],
    faqsEn: [
      {
        question: 'How long does land transportation from Jakarta to Surabaya take?',
        answer:
          'Standard transit is 2–3 days overland via the Trans-Java toll road, depending on pickup location, unloading schedule, and road conditions.',
      },
      {
        question: 'Do you offer direct pickup across Greater Jakarta?',
        answer:
          'Yes. Our team picks up directly from your warehouse, plant, or project site across Jabodetabek and delivers to the recipient in Surabaya and nearby areas.',
      },
      {
        question: 'How do I get a quote for Jakarta–Surabaya?',
        answer:
          'Send your weight, dimensions, cargo type, and pickup date via WhatsApp at 0811-1192-7989 or the quick estimate form on our home page.',
      },
    ],
  },
  {
    slug: '/kargo-jakarta-bandung',
    origin: 'Jakarta',
    destination: 'Bandung',
    distanceKm: '±150 km',
    estTransitId: '1 hari (same-day / next-day sesuai jadwal jemput)',
    estTransitEn: '1 day (same-day / next-day depending on pickup schedule)',
    heroImg: '/images/sewa-truk-box-tertutup.webp',
    heroAltId: 'Truk box tertutup untuk pengiriman kargo rute Jakarta ke Bandung',
    heroAltEn: 'Enclosed box truck for Jakarta to Bandung freight shipments',
    titleId: 'Jasa Kargo Darat Jakarta – Bandung',
    titleEn: 'Jakarta – Bandung Land Transportation',
    leadId:
      'Pengiriman cepat dan terjadwal untuk ritel, tekstil, peralatan kantor, dan stok gudang antara Jabodetabek dan Bandung Raya.',
    leadEn:
      'Fast, scheduled deliveries for retail, textiles, office equipment, and warehouse stock between Greater Jakarta and Greater Bandung.',
    summaryId:
      'Untuk rute jarak dekat Jakarta–Bandung, ketepatan jam muat dan bongkar menjadi kunci. Kami menyediakan jadwal fleksibel harian maupun kontrak rutin mingguan dengan satu koordinator khusus.',
    summaryEn:
      'On the short-haul Jakarta–Bandung corridor, loading and unloading punctuality matters most. We provide flexible daily slots and regular weekly contracts with one dedicated coordinator.',
    fleetsId: [
      'Truk Box CDD / Fuso untuk stok ritel dan barang berpalet',
      'Refrigerated Rental untuk produk dingin dan makanan segar',
      'Tim Relokasi untuk pemindahan kantor dan inventaris antar kota',
      'Dukungan penjemputan terverifikasi dengan PIN pengiriman',
    ],
    fleetsEn: [
      'CDD / Fuso box trucks for retail stock and palletised goods',
      'Refrigerated rentals for chilled products and fresh food',
      'Relocation teams for intercity office and inventory moves',
      'PIN-verified pickups matching driver ID and shipment record',
    ],
    faqsId: [
      {
        question: 'Apakah pengiriman Jakarta–Bandung bisa tiba di hari yang sama?',
        answer:
          'Untuk muatan FTL dengan penjemputan pagi hari, pengiriman umumnya dapat tiba di hari yang sama atau keesokan paginya sesuai kondisi lalu lintas tol Cipularang.',
      },
      {
        question: 'Bisakah sewa truk harian untuk rute Jakarta–Bandung?',
        answer:
          'Bisa. Kami menyediakan opsi sewa box truck dan refrigerated truck secara harian, mingguan, maupun kontrak proyek.',
      },
      {
        question: 'Apakah menerima pengiriman barang relokasi kantor ke Bandung?',
        answer:
          'Ya, layanan relokasi kami mencakup pengemasan, penomoran unit, pengangkutan, hingga penempatan di lokasi tujuan.',
      },
    ],
    faqsEn: [
      {
        question: 'Can Jakarta–Bandung shipments arrive the same day?',
        answer:
          'For dedicated FTL loads picked up in the morning, deliveries generally arrive the same day or next morning depending on Cipularang toll traffic.',
      },
      {
        question: 'Can we rent a truck by the day for Jakarta–Bandung?',
        answer:
          'Yes. Box truck and refrigerated truck rentals are available by the day, week, or project contract.',
      },
      {
        question: 'Do you handle office relocation from Jakarta to Bandung?',
        answer:
          'Yes, our relocation service covers packing, item labelling, transport, and placement at the destination.',
      },
    ],
  },
  {
    slug: '/kargo-jakarta-semarang',
    origin: 'Jakarta',
    destination: 'Semarang',
    distanceKm: '±445 km',
    estTransitId: '1–2 hari perjalanan darat melalui tol Trans-Jawa',
    estTransitEn: '1–2 days overland transit via the Trans-Java toll road',
    heroImg: '/images/pengiriman-kargo-fcl-lcl.webp',
    heroAltId: 'Trailer kontainer di dok muat untuk pengiriman Jakarta ke Semarang',
    heroAltEn: 'Container trailers at the loading dock for Jakarta to Semarang freight',
    titleId: 'Jasa Kargo Darat Jakarta – Semarang',
    titleEn: 'Jakarta – Semarang Land Transportation',
    leadId:
      'Solusi distribusi B2B, pengiriman barang industri, dan sewa armada darat terpercaya untuk rute Jakarta ke Semarang dan Jawa Tengah.',
    leadEn:
      'Reliable B2B distribution, industrial cargo, and fleet rental solutions for Jakarta to Semarang and Central Java.',
    summaryId:
      'Koridor Jakarta–Semarang mendukung arus distribusi bahan baku, produk jadi, dan kebutuhan proyek di kawasan industri Jawa Tengah. Setiap perjalanan dipantau oleh tim dispatch 24/7 hingga bukti pengiriman diterima.',
    summaryEn:
      'The Jakarta–Semarang corridor supports raw materials, finished goods, and project logistics across Central Java industrial zones. Dispatch monitors every trip 24/7 until signed proof of delivery is received.',
    fleetsId: [
      'Cargo FTL & LTL terjadwal untuk pabrik dan distributor',
      'Dump Truck CDD/CDL & Project Cargo untuk proyek infrastruktur',
      'Truk Box tertutup dan berpendingin untuk barang bernilai & farmasi',
      'Pembaruan ETA dan alasan keterlambatan disampaikan secara transparan',
    ],
    fleetsEn: [
      'Scheduled FTL & LTL cargo for factories and distributors',
      'CDD/CDL dump trucks & project cargo for infrastructure work',
      'Enclosed box and refrigerated trucks for sensitive & pharma loads',
      'Transparent ETA updates and delay explanations',
    ],
    faqsId: [
      {
        question: 'Apakah PIM Cargo melayani pengantaran ke kawasan industri di Semarang?',
        answer:
          'Ya, kami mengantar ke gudang, pabrik, maupun kawasan industri seperti Kendal, Bawen, dan sekitar Kota Semarang.',
      },
      {
        question: 'Apakah tersedia layanan muatan campuran (LTL) ke Semarang?',
        answer:
          'Tersedia. Kirimkan berat, dimensi, dan jenis kemasan agar tim kami membantu menentukan kapasitas dan kelas LTL yang paling efisien.',
      },
      {
        question: 'Bagaimana bukti pengiriman diberikan setelah barang tiba?',
        answer:
          'Setelah serah terima selesai, Anda akan menerima bukti pengiriman (POD) yang telah ditandatangani oleh penerima.',
      },
    ],
    faqsEn: [
      {
        question: 'Do you deliver to industrial parks around Semarang?',
        answer:
          'Yes, we deliver to warehouses, plants, and industrial estates including Kendal, Bawen, and Greater Semarang.',
      },
      {
        question: 'Are shared LTL loads available for Jakarta–Semarang?',
        answer:
          'Yes. Share your weight, dimensions, and packaging and our team will recommend the right capacity and LTL class.',
      },
      {
        question: 'How is proof of delivery provided?',
        answer:
          'Once handover is complete, you receive signed proof of delivery (POD) from the recipient.',
      },
    ],
  },
  {
    slug: '/kargo-jakarta-medan',
    origin: 'Jakarta',
    destination: 'Medan',
    distanceKm: '±1.900 km',
    estTransitId: '5–7 hari perjalanan darat lintas Jawa–Sumatera',
    estTransitEn: '5–7 days overland transit across Java–Sumatra',
    heroImg: '/images/layanan-project-cargo-berat.webp',
    heroAltId: 'Pengiriman kargo jarak jauh dan muatan proyek rute Jakarta ke Medan',
    heroAltEn: 'Long-haul freight and project cargo on the Jakarta to Medan route',
    titleId: 'Jasa Kargo Darat Jakarta – Medan',
    titleEn: 'Jakarta – Medan Land Transportation',
    leadId:
      'Pengiriman jarak jauh lintas Jawa–Sumatera dengan perencanaan rute matang, dispatch siaga 24/7, dan satu kontak penanggung jawab.',
    leadEn:
      'Long-haul Java–Sumatra freight with structured route planning, 24/7 dispatch standby, and one accountable point of contact.',
    summaryId:
      'Untuk rute jarak jauh Jakarta–Medan, kejelasan koordinasi dan keamanan muatan selama perjalanan lintas pulau sangat penting. Tim kami mengatur jadwal penyeberangan, pembaruan posisi berkala, dan verifikasi sopir di setiap tahap.',
    summaryEn:
      'For long-haul Jakarta–Medan freight, clear coordination and cargo security across the inter-island leg are critical. Our team manages crossing schedules, regular position updates, and driver verification at every milestone.',
    fleetsId: [
      'Armada darat tertutup untuk stok distribusi jarak jauh',
      'Project Cargo untuk alat berat, mesin industri, dan muatan besar',
      'Special Handling Cargo untuk kendaraan roda dua & roda empat',
      'Kontrak B2B untuk pengiriman rutin antar pulau Jawa–Sumatera',
    ],
    fleetsEn: [
      'Enclosed overland fleet for long-haul distribution stock',
      'Project cargo for heavy machinery and oversized loads',
      'Special handling cargo for motorcycles and cars',
      'B2B contracts for recurring Java–Sumatra shipments',
    ],
    faqsId: [
      {
        question: 'Berapa lama estimasi pengiriman Jakarta ke Medan via darat?',
        answer:
          'Estimasi standar adalah 5–7 hari perjalanan darat lintas Jawa–Sumatera termasuk penyeberangan selat Sunda, menyesuaikan antrean pelabuhan dan cuaca.',
      },
      {
        question: 'Apakah pengiriman jarak jauh ke Medan mendapat update rutin?',
        answer:
          'Ya, setiap pengiriman mendapatkan pembaruan tahap jemput, transit, jadwal tiba (ETA), dan konfirmasi alasan jika ada kendala cuaca atau pelabuhan.',
      },
      {
        question: 'Bisakah mengirim kendaraan atau alat berat ke Medan?',
        answer:
          'Bisa. Gunakan layanan Special Handling Cargo untuk mobil/motor atau Project Cargo untuk alat berat dengan survei rute terlebih dahulu.',
      },
    ],
    faqsEn: [
      {
        question: 'How long does overland shipping from Jakarta to Medan take?',
        answer:
          'Standard transit is 5–7 days across Java and Sumatra including the Sunda Strait crossing, depending on port queues and weather.',
      },
      {
        question: 'Do long-haul Medan shipments receive regular status updates?',
        answer:
          'Yes, every shipment receives pickup, transit, ETA updates, and proactive explanations if port or weather delays occur.',
      },
      {
        question: 'Can you transport vehicles or heavy equipment to Medan?',
        answer:
          'Yes. Use our Special Handling Cargo for cars and motorcycles, or Project Cargo for heavy machinery with advance route survey.',
      },
    ],
  },
];
