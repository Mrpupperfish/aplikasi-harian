// Seed (dummy) data for HARIAN, shared by the React app and the database
// scripts (scripts/db-seed.mjs). Plain JavaScript: no JSX, no browser APIs.
import { locationFromLegacyText } from './locationCatalog.js';

const structuredLocationFromLegacy = (value) => {
  const location = locationFromLegacyText(value);
  return location
    ? {
        id: location.locationId,
        province: location.province,
        municipality: location.municipality,
        detail: location.locationDetail
      }
    : null;
};

// Akun terdaftar (US-01/US-02). Password disimpan sebagai hash SHA-256 dari "email:password".
export const DEMO_WORKER_ACCOUNT_ID = 'worker-demo-budi';

export const DEMO_HRD_ACCOUNT_ID = 'hrd-demo-karyamaju';

export const DEMO_HRD_COMPANY = 'PT Karya Maju';

export const DEMO_ACCOUNTS = [
  {
    id: DEMO_WORKER_ACCOUNT_ID,
    email: 'budisantoso@gmail.com',
    role: 'worker',
    createdAt: 'Akun demo'
  },
  {
    id: DEMO_HRD_ACCOUNT_ID,
    email: 'hrd@karyamaju.co.id',
    role: 'hrd',
    createdAt: 'Akun demo'
  },
  {
    id: 'hrd-demo-fastlogistics',
    email: 'hrd@fastlogistics.id',
    role: 'hrd',
    createdAt: 'Akun demo'
  },
  {
    id: 'hrd-demo-hotelmulia',
    email: 'hrd@hotelmulia.id',
    role: 'hrd',
    createdAt: 'Akun demo'
  },
  {
    id: 'hrd-demo-restoranfgh',
    email: 'hrd@restoranfgh.id',
    role: 'hrd',
    createdAt: 'Akun demo'
  }
];

// Seed companies (other than PT Karya Maju) and the demo HRD account that owns their jobs.
export const DEMO_COMPANY_ACCOUNTS = [
  {
    accountId: 'hrd-demo-fastlogistics',
    walletBalance: 12375000,
    companyName: 'FastLogistics ID',
    industry: 'Logistik & Gudang',
    picContact: 'Andi Pratama (+62 811-1000-2001)',
    location: 'Bekasi'
  },
  {
    accountId: 'hrd-demo-hotelmulia',
    walletBalance: 6300000,
    companyName: 'Hotel Mulia Senayan',
    industry: 'Perhotelan (Hotel)',
    picContact: 'Sari Dewi (+62 811-1000-2002)',
    location: 'Jakarta Pusat'
  },
  {
    accountId: 'hrd-demo-restoranfgh',
    walletBalance: 5000000,
    companyName: 'Restoran FGH Sudirman',
    industry: 'Restoran & F&B',
    picContact: 'Yoga Saputra (+62 811-1000-2003)',
    location: 'Jakarta Selatan'
  }
];

export const createSeedDoc = (id, docType, fileName, fileSize, mimeType = 'application/pdf') => ({
  id,
  docType,
  fileName,
  fileSize,
  mimeType,
  uploadedAt: 'Terverifikasi Sistem',
  dataUrl: null
});

export const INITIAL_WORKER_PROFILE = {
  id: 'worker-demo-budi',
  fullName: 'Budi Santoso',
  phone: '+62 812-3456-7890',
  city: 'Bekasi, Jawa Barat',
  locationData: structuredLocationFromLegacy('Bekasi, Jawa Barat'),
  bio: 'Pekerja harian cekatan dengan pengalaman operasional gudang, sortir paket logistik, dan pelayanan event dengan kehadiran tepat waktu.',
  bankName: 'BCA',
  accountNumber: '7410889210',
  accountHolder: 'Budi Santoso',
  bankAccount: 'BCA - 7410889210 (Budi Santoso)',
  experiences: [
    {
      id: 'exp-1',
      role: 'Delivery Driver & Warehouse Helper',
      company: 'Speedy Deliveries Inc',
      period: 'Jan 2025 - Des 2025',
      description:
        'Sortir paket logistik harian, pemindaian barcode, dan operasional gudang shift malam.'
    }
  ]
};

export const INITIAL_HRD_PROFILE = {
  companyName: 'PT Karya Maju',
  industry: 'Event & Pameran',
  picContact: 'Rina Wijaya (+62 811-2233-4455)',
  location: 'Jakarta & Tangerang',
  locationData: structuredLocationFromLegacy('Jakarta Selatan'),
  description:
    'Instansi penyelenggara pameran nasional dan manajemen operasional gudang terpadu yang berkomitmen pada transparansi upah harian via Payment Gateway.',
  paymentMethod: 'Virtual Account BCA (Escrow HarianPay)'
};

// Empty profiles for newly registered accounts (and the signed-out register form).
export const createBlankWorkerProfile = (id = '') => ({
  id,
  fullName: '',
  phone: '',
  city: '',
  locationData: null,
  bio: '',
  bankName: 'BCA',
  accountNumber: '',
  accountHolder: '',
  bankAccount: '',
  experiences: []
});

export const createBlankHrdProfile = () => ({
  companyName: '',
  industry: '',
  picContact: '',
  location: '',
  locationData: null,
  description: '',
  paymentMethod: 'Virtual Account BCA (Escrow HarianPay)'
});

export const INITIAL_JOBS = [
  {
    id: 'job-1',
    title: 'Warehouse Packer (Night Shift)',
    company: 'FastLogistics ID',
    location: 'Bekasi',
    rate: 175000,
    workDate: '2026-11-28',
    workTime: '22:00 - 06:00',
    scheduleType: 'Night Shift',
    category: 'Logistics & Warehouse',
    quota: 15,
    applicantsCount: 12,
    escrowHeld: 2625000,
    escrowStage: 'HELD',
    status: 'OPEN',
    picName: 'Budi Hartono (Supervisor Shift Malam)',
    picPhone: '+62 812-8890-1122',
    dresscode: 'Sepatu tertutup (safety shoes diutamakan), celana panjang rapi.',
    description:
      'Mencari tenaga packer harian cekatan untuk memenuhi lonjakan pesanan kampanye bulanan di gudang utama Bekasi. Melakukan pemindaian barcode dan pelabelan paket sesuai SOP.'
  },
  {
    id: 'job-2',
    title: 'SPG Event Pameran',
    company: 'PT Karya Maju',
    location: 'ICE BSD',
    rate: 250000,
    workDate: '2026-11-29',
    workTime: '09:00 - 17:00',
    scheduleType: 'Morning Shift',
    category: 'Event Staff',
    quota: 10,
    applicantsCount: 8,
    escrowHeld: 2500000,
    escrowStage: 'HELD',
    status: 'OPEN',
    picName: 'Rina Wijaya (Event Coordinator)',
    picPhone: '+62 811-9021-3344',
    dresscode: 'Kemeja putih bersih, celana bahan rapi, sepatu kets bersih.',
    description:
      'Menyambut pengunjung booth pameran elektronik nasional, menjelaskan katalog promo produk, serta membantu registrasi pengunjung di aplikasi acara.'
  },
  {
    id: 'job-3',
    title: 'Banquet Waiter / Waitress',
    company: 'Hotel Mulia Senayan',
    location: 'Jakarta',
    rate: 185000,
    workDate: '2026-11-30',
    workTime: '07:00 - 15:00',
    scheduleType: 'Morning Shift',
    category: 'Hospitality',
    quota: 20,
    applicantsCount: 9,
    escrowHeld: 3700000,
    escrowStage: 'HELD',
    status: 'OPEN',
    picName: 'Hendra Kusuma (Banquet Captain)',
    picPhone: '+62 813-7788-9900',
    dresscode: 'Kemeja putih lengan panjang, celana kain formal, pantofel.',
    description:
      'Melayani jamuan konferensi nasional di ballroom utama, menata table set-up standar perhotelan bintang lima, dan menjaga kerapihan area prasmanan.'
  },
  {
    id: 'job-4',
    title: 'Kitchen Helper Harian',
    company: 'Restoran FGH Sudirman',
    location: 'Jakarta',
    rate: 150000,
    workDate: '2026-12-01',
    workTime: '10:00 - 18:00',
    scheduleType: 'Morning Shift',
    category: 'Food & Beverage',
    quota: 8,
    applicantsCount: 5,
    escrowHeld: 0,
    escrowStage: 'UNPAID',
    status: 'OPEN',
    picName: 'Chef Antonius',
    picPhone: '+62 815-4433-2211',
    dresscode: 'Kaos polos rapi, apron disediakan di lokasi, sepatu anti-slip.',
    description:
      'Membantu persiapan bahan masakan dapur utama, menjaga sanitasi peralatan masak, dan membantu pengemasan pesanan pesan-antar.'
  },
  {
    id: 'job-5',
    title: 'Crew Bongkar Muat Logistik',
    company: 'PT Karya Maju',
    location: 'Bekasi',
    rate: 190000,
    workDate: '2026-12-02',
    workTime: '08:00 - 16:00',
    scheduleType: 'Morning Shift',
    category: 'Logistics & Warehouse',
    quota: 12,
    applicantsCount: 6,
    escrowHeld: 2280000,
    escrowStage: 'HELD',
    status: 'OPEN',
    picName: 'Darmawan Putra (Koordinator Gudang)',
    picPhone: '+62 812-7700-8811',
    dresscode: 'Kaos lengan pendek rapi, celana panjang kerja, sepatu tertutup.',
    description:
      'Membantu pemindahan palet barang masuk dari armada ekspedisi, pengecekan jumlah karton, serta penataan rak area staging.'
  },
  {
    id: 'job-6',
    title: 'Usher & Registrasi Seminar Nasional',
    company: 'PT Karya Maju',
    location: 'Jakarta',
    rate: 220000,
    workDate: '2026-12-03',
    workTime: '07:30 - 15:30',
    scheduleType: 'Morning Shift',
    category: 'Event Staff',
    quota: 8,
    applicantsCount: 5,
    escrowHeld: 1760000,
    escrowStage: 'HELD',
    status: 'OPEN',
    picName: 'Rina Wijaya (Event Coordinator)',
    picPhone: '+62 811-9021-3344',
    dresscode: 'Blazer gelap atau kemeja putih formal, sepatu pantofel/flat rapi.',
    description:
      'Memandu tamu VIP dan peserta seminar menuju ruang auditorium, melakukan scan QR tiket masuk, dan membagikan seminar kit.'
  },
  {
    id: 'job-7',
    title: 'Kurir Sortir Promo Flash Sale (Arsip)',
    company: 'FastLogistics ID',
    location: 'Bekasi',
    rate: 165000,
    workDate: '2026-11-24',
    workTime: '20:00 - 04:00',
    scheduleType: 'Night Shift',
    category: 'Logistics & Warehouse',
    quota: 6,
    applicantsCount: 6,
    escrowHeld: 0,
    escrowStage: 'REFUNDED_CLOSED',
    status: 'CLOSED',
    picName: 'Budi Hartono (Supervisor Shift Malam)',
    picPhone: '+62 812-8890-1122',
    dresscode: 'Sepatu tertutup dan rompi keselamatan disediakan di lokasi.',
    description:
      'Lowongan promo mingguan yang telah ditutup dan disembunyikan dari pencarian aktif pelamar (contoh status Ditutup untuk uji coba US-08).'
  },
  {
    id: 'job-8',
    title: 'Crew Booth Pameran Otomotif',
    company: 'PT Karya Maju',
    ownerId: 'hrd-demo-karyamaju',
    location: 'ICE BSD',
    rate: 230000,
    workDate: '2026-12-05',
    workTime: '09:00 - 18:00',
    scheduleType: 'Morning Shift',
    category: 'Event Staff',
    quota: 6,
    applicantsCount: 2,
    escrowHeld: 1380000,
    escrowDisbursed: 0,
    escrowStage: 'HELD',
    status: 'OPEN',
    picName: 'Rina Wijaya (Event Manager)',
    picPhone: '+62 811-2233-4455',
    dresscode: 'Kemeja hitam rapi, celana panjang hitam, sepatu pantofel.',
    description:
      'Menjaga booth pameran otomotif, menyambut pengunjung, membagikan brosur, dan membantu demo produk bersama tim sales.'
  },
  {
    id: 'job-9',
    title: 'Petugas Ticketing & Gate Konser',
    company: 'PT Karya Maju',
    ownerId: 'hrd-demo-karyamaju',
    location: 'Jakarta',
    rate: 210000,
    workDate: '2026-12-06',
    workTime: '15:00 - 23:00',
    scheduleType: 'Night Shift',
    category: 'Event Staff',
    quota: 10,
    applicantsCount: 2,
    escrowHeld: 0,
    escrowDisbursed: 0,
    escrowStage: 'UNPAID',
    status: 'OPEN',
    picName: 'Fikri Ananda (Koordinator Gate)',
    picPhone: '+62 812-5544-3322',
    dresscode: 'Kaos panitia disediakan, celana jeans gelap, sepatu sneakers.',
    description:
      'Memindai e-ticket pengunjung, mengatur antrean gate masuk, dan membantu pemeriksaan gelang akses area konser.'
  },
  {
    id: 'job-10',
    title: 'Helper Gudang Merchandise Event',
    company: 'PT Karya Maju',
    ownerId: 'hrd-demo-karyamaju',
    location: 'Bekasi',
    rate: 180000,
    workDate: '2026-12-04',
    workTime: '08:00 - 16:00',
    scheduleType: 'Morning Shift',
    category: 'Logistics & Warehouse',
    quota: 5,
    applicantsCount: 1,
    escrowHeld: 900000,
    escrowDisbursed: 0,
    escrowStage: 'HELD',
    status: 'OPEN',
    picName: 'Darmawan Putra (Koordinator Gudang)',
    picPhone: '+62 812-7700-8811',
    dresscode: 'Kaos rapi, celana panjang kerja, sepatu tertutup.',
    description:
      'Menghitung stok merchandise event, packing paket goodie bag, dan menyiapkan pengiriman ke lokasi acara.'
  },
  {
    id: 'job-11',
    title: 'Crew Setup Dekorasi Gala Dinner (Selesai)',
    company: 'PT Karya Maju',
    ownerId: 'hrd-demo-karyamaju',
    location: 'Jakarta',
    rate: 200000,
    workDate: '2026-11-22',
    workTime: '10:00 - 18:00',
    scheduleType: 'Morning Shift',
    category: 'Event Staff',
    quota: 2,
    applicantsCount: 2,
    escrowHeld: 0,
    escrowDisbursed: 400000,
    escrowStage: 'PAID_H2',
    status: 'COMPLETED',
    picName: 'Rina Wijaya (Event Manager)',
    picPhone: '+62 811-2233-4455',
    dresscode: 'Kaos hitam, celana panjang, sepatu tertutup.',
    description:
      'Lowongan yang sudah selesai dan gajinya sudah dicairkan (contoh untuk uji coba rating pekerja US-23).'
  }
];

export const INITIAL_APPLICATIONS = [
  {
    id: 'app-1',
    jobId: 'job-1',
    jobTitle: 'Warehouse Packer (Night Shift)',
    company: 'FastLogistics ID',
    rate: 175000,
    status: 'Pending',
    appliedAt: 'Hari ini, 14:20 WIB',
    documents: [
      createSeedDoc('seed-app1-cv', 'CV', 'CV_Budi_Santoso_2026.pdf', 248000),
      createSeedDoc('seed-app1-ktp', 'KTP', 'KTP_Budi_Santoso_Verified.jpg', 192000, 'image/jpeg')
    ]
  },
  {
    id: 'app-3',
    jobId: 'job-6',
    jobTitle: 'Usher & Registrasi Seminar Nasional',
    company: 'PT Karya Maju',
    rate: 220000,
    status: 'Diterima',
    appliedAt: 'Kemarin, 16:05 WIB',
    documents: [
      createSeedDoc('seed-app3-cv', 'CV', 'CV_Budi_Santoso_2026.pdf', 248000),
      createSeedDoc('seed-app3-ktp', 'KTP', 'KTP_Budi_Santoso_Verified.jpg', 192000, 'image/jpeg'),
      createSeedDoc('seed-app3-sk', 'Surat Pendukung', 'Sertifikat_Event_Budi.pdf', 184000)
    ]
  },
  {
    id: 'app-2',
    jobId: 'job-4',
    jobTitle: 'Kitchen Helper Harian',
    company: 'Restoran FGH Sudirman',
    rate: 150000,
    status: 'Ditolak',
    appliedAt: '2 Hari Lalu',
    documents: [
      createSeedDoc('seed-app2-cv', 'CV', 'CV_Budi_Santoso_2026.pdf', 248000),
      createSeedDoc('seed-app2-ktp', 'KTP', 'KTP_Budi_Santoso_Verified.jpg', 192000, 'image/jpeg')
    ]
  }
];

export const INITIAL_CANDIDATES = [
  {
    id: 'cand-1',
    applicationId: 'app-1',
    jobId: 'job-1',
    name: 'Budi Santoso',
    email: 'budisantoso@gmail.com',
    phone: '+62 812-3456-7890',
    city: 'Bekasi, Jawa Barat',
    bankAccount: 'BCA - 7410889210 (Budi Santoso)',
    roleTarget: 'Warehouse Packer (Night Shift)',
    exp: 90,
    avail: 92,
    dist: 90,
    doc: 100,
    status: 'Pending',
    appliedAt: 'Hari ini, 14:20 WIB',
    notes: 'Berpengalaman sortir paket & siap shift malam.',
    documents: [
      createSeedDoc('seed-c1-cv', 'CV', 'CV_Budi_Santoso_2026.pdf', 248000),
      createSeedDoc('seed-c1-ktp', 'KTP', 'KTP_Budi_Santoso_Verified.jpg', 192000, 'image/jpeg'),
      createSeedDoc('seed-c1-sk', 'Surat Pendukung', 'Paklaring_SpeedyDeliveries.pdf', 310000)
    ]
  },
  {
    id: 'cand-2',
    applicationId: null,
    jobId: 'job-1',
    name: 'Gede Bagus Teguh Saka Phalguna',
    email: 'gede.saka@gmail.com',
    phone: '+62 813-9988-7766',
    city: 'Bekasi Barat',
    bankAccount: 'Mandiri - 1370009912345 (Gede Bagus Teguh)',
    roleTarget: 'Warehouse Packer (Night Shift)',
    exp: 89,
    avail: 90,
    dist: 86,
    doc: 95,
    status: 'Diterima',
    appliedAt: 'Kemarin, 19:10 WIB',
    notes: 'Dokumen KTP & CV lengkap, fisik prima dan siap shift malam.',
    documents: [
      createSeedDoc('seed-c2-cv', 'CV', 'CV_Gede_Bagus_Teguh.pdf', 276000),
      createSeedDoc('seed-c2-ktp', 'KTP', 'KTP_Gede_Bagus.pdf', 164000)
    ]
  },
  {
    id: 'cand-5',
    applicationId: null,
    jobId: 'job-1',
    name: 'Raka Pratama Wijaya',
    email: 'raka.pratama@gmail.com',
    phone: '+62 812-5544-3322',
    city: 'Bekasi Timur',
    bankAccount: '',
    roleTarget: 'Warehouse Packer (Night Shift)',
    exp: 87,
    avail: 94,
    dist: 92,
    doc: 95,
    status: 'Diterima',
    appliedAt: 'Kemarin, 17:45 WIB',
    notes: 'Berpengalaman scanner barcode gudang e-commerce (rekening pencairan belum dilengkapi).',
    documents: [
      createSeedDoc('seed-c5-cv', 'CV', 'CV_Raka_Pratama_Logistik.pdf', 231000),
      createSeedDoc('seed-c5-ktp', 'KTP', 'KTP_Raka_Pratama.jpg', 175000, 'image/jpeg')
    ]
  },
  {
    id: 'cand-6',
    applicationId: null,
    jobId: 'job-1',
    name: 'Siti Rahmawati',
    email: 'siti.rahmawati@gmail.com',
    phone: '+62 856-9123-4411',
    city: 'Tambun, Bekasi',
    bankAccount: 'BRI - 0341010445566 (Siti Rahmawati)',
    roleTarget: 'Warehouse Packer (Night Shift)',
    exp: 91,
    avail: 88,
    dist: 89,
    doc: 100,
    status: 'Diterima',
    appliedAt: '2 Hari Lalu',
    notes: 'Kelengkapan dokumen sangat baik dan siap jadwal malam.',
    documents: [
      createSeedDoc('seed-c6-cv', 'CV', 'CV_Siti_Rahmawati.pdf', 214000),
      createSeedDoc('seed-c6-ktp', 'KTP', 'KTP_Siti_Rahmawati.jpg', 168000, 'image/jpeg'),
      createSeedDoc('seed-c6-sk', 'Surat Pendukung', 'Surat_Sehat_Siti.pdf', 142000)
    ]
  },
  {
    id: 'cand-3',
    applicationId: null,
    jobId: 'job-2',
    name: 'Ida Bagus Ngurah Sanjaya',
    email: 'ngurah.sanjaya@gmail.com',
    phone: '+62 817-6655-4433',
    city: 'BSD, Tangerang Selatan',
    bankAccount: 'BNI - 0882314455 (Ida Bagus Ngurah)',
    roleTarget: 'SPG Event Pameran',
    exp: 84,
    avail: 86,
    dist: 82,
    doc: 90,
    status: 'Pending',
    appliedAt: 'Kemarin, 11:05 WIB',
    notes: 'Komunikatif, pernah bertugas di pameran ICE BSD.',
    documents: [
      createSeedDoc('seed-c3-cv', 'CV', 'CV_Ngurah_Sanjaya_Event.pdf', 312000),
      createSeedDoc('seed-c3-ktp', 'KTP', 'KTP_Ngurah_Sanjaya.jpg', 205000, 'image/jpeg')
    ]
  },
  {
    id: 'cand-7',
    applicationId: null,
    jobId: 'job-2',
    name: 'Nadia Putri Kusuma',
    email: 'nadia.kusuma@gmail.com',
    phone: '+62 811-7890-2211',
    city: 'Serpong, Tangerang',
    bankAccount: 'BCA - 5271098876 (Nadia Putri Kusuma)',
    roleTarget: 'SPG Event Pameran',
    exp: 93,
    avail: 95,
    dist: 96,
    doc: 100,
    status: 'Diterima',
    appliedAt: 'Kemarin, 09:30 WIB',
    notes: 'Berpengalaman sebagai SPG pameran teknologi & fasih presentasi produk.',
    documents: [
      createSeedDoc('seed-c7-cv', 'CV', 'CV_Nadia_Putri_SPG.pdf', 298000),
      createSeedDoc('seed-c7-ktp', 'KTP', 'KTP_Nadia_Putri.jpg', 182000, 'image/jpeg'),
      createSeedDoc('seed-c7-sk', 'Surat Pendukung', 'Portofolio_Event_Nadia.pdf', 415000)
    ]
  },
  {
    id: 'cand-8',
    applicationId: null,
    jobId: 'job-2',
    name: 'Aulia Azzahra',
    email: 'aulia.azzahra@gmail.com',
    phone: '+62 818-4411-9090',
    city: 'Bintaro, Tangerang Selatan',
    bankAccount: 'GoPay - 081844119090 (Aulia Azzahra)',
    roleTarget: 'SPG Event Pameran',
    exp: 88,
    avail: 91,
    dist: 90,
    doc: 95,
    status: 'Diterima',
    appliedAt: 'Kemarin, 13:20 WIB',
    notes: 'Ramah, rapi, dan siap bertugas penuh di booth ICE BSD.',
    documents: [
      createSeedDoc('seed-c8-cv', 'CV', 'CV_Aulia_Azzahra.pdf', 260000),
      createSeedDoc('seed-c8-ktp', 'KTP', 'KTP_Aulia_Azzahra.pdf', 171000)
    ]
  },
  {
    id: 'cand-9',
    applicationId: null,
    jobId: 'job-2',
    name: 'Fajar Nugroho',
    email: 'fajar.nugroho@gmail.com',
    phone: '+62 852-3311-7788',
    city: 'Depok, Jawa Barat',
    bankAccount: 'DANA - 085233117788 (Fajar Nugroho)',
    roleTarget: 'SPG Event Pameran',
    exp: 68,
    avail: 70,
    dist: 65,
    doc: 80,
    status: 'Ditolak',
    appliedAt: '2 Hari Lalu',
    notes: 'Jadwal tidak sesuai shift penuh pameran.',
    documents: [
      createSeedDoc('seed-c9-cv', 'CV', 'CV_Fajar_Nugroho.pdf', 198000)
    ]
  },
  {
    id: 'cand-4',
    applicationId: null,
    jobId: 'job-3',
    name: 'Dwito Fajar Septianto',
    email: 'dwito.fajar@gmail.com',
    phone: '+62 857-2211-3399',
    city: 'Jakarta Pusat',
    bankAccount: 'Mandiri - 122000881234 (Dwito Fajar)',
    roleTarget: 'Banquet Waiter / Waitress',
    exp: 78,
    avail: 82,
    dist: 79,
    doc: 88,
    status: 'Pending',
    appliedAt: '2 Hari Lalu',
    notes: 'Memiliki pengalaman table service perhotelan.',
    documents: [
      createSeedDoc('seed-c4-cv', 'CV', 'CV_Dwito_Fajar_Hospitality.pdf', 229000),
      createSeedDoc('seed-c4-ktp', 'KTP', 'KTP_Dwito_Fajar.pdf', 178000)
    ]
  },
  {
    id: 'cand-10',
    applicationId: null,
    jobId: 'job-3',
    name: 'Dimas Arya Saputra',
    email: 'dimas.arya@gmail.com',
    phone: '+62 813-4567-8899',
    city: 'Jakarta Selatan',
    bankAccount: 'BCA - 6080112233 (Dimas Arya Saputra)',
    roleTarget: 'Banquet Waiter / Waitress',
    exp: 90,
    avail: 89,
    dist: 93,
    doc: 95,
    status: 'Diterima',
    appliedAt: 'Kemarin, 15:40 WIB',
    notes: 'Lulusan perhotelan, menguasai standar fine dining & banquet.',
    documents: [
      createSeedDoc('seed-c10-cv', 'CV', 'CV_Dimas_Arya_Banquet.pdf', 284000),
      createSeedDoc('seed-c10-ktp', 'KTP', 'KTP_Dimas_Arya.jpg', 190000, 'image/jpeg')
    ]
  },
  {
    id: 'cand-11',
    applicationId: 'app-3',
    jobId: 'job-6',
    name: 'Budi Santoso',
    email: 'budisantoso@gmail.com',
    phone: '+62 812-3456-7890',
    city: 'Bekasi, Jawa Barat',
    bankAccount: 'BCA - 7410889210 (Budi Santoso)',
    roleTarget: 'Usher & Registrasi Seminar Nasional',
    exp: 90,
    avail: 94,
    dist: 88,
    doc: 100,
    status: 'Diterima',
    appliedAt: 'Kemarin, 16:05 WIB',
    notes: 'Kandidat diterima untuk posisi usher registrasi seminar nasional.',
    documents: [
      createSeedDoc('seed-c11-cv', 'CV', 'CV_Budi_Santoso_2026.pdf', 248000),
      createSeedDoc('seed-c11-ktp', 'KTP', 'KTP_Budi_Santoso_Verified.jpg', 192000, 'image/jpeg'),
      createSeedDoc('seed-c11-sk', 'Surat Pendukung', 'Sertifikat_Event_Budi.pdf', 184000)
    ]
  },
  {
    id: 'cand-12',
    applicationId: 'app-2',
    jobId: 'job-4',
    name: 'Budi Santoso',
    email: 'budisantoso@gmail.com',
    phone: '+62 812-3456-7890',
    city: 'Bekasi, Jawa Barat',
    bankAccount: 'BCA - 7410889210 (Budi Santoso)',
    roleTarget: 'Kitchen Helper Harian',
    exp: 90,
    avail: 80,
    dist: 75,
    doc: 95,
    status: 'Ditolak',
    appliedAt: '2 Hari Lalu',
    notes: 'Kuota shift dapur pada jadwal tersebut sudah terisi kandidat lain.',
    documents: [
      createSeedDoc('seed-c12-cv', 'CV', 'CV_Budi_Santoso_2026.pdf', 248000),
      createSeedDoc('seed-c12-ktp', 'KTP', 'KTP_Budi_Santoso_Verified.jpg', 192000, 'image/jpeg')
    ]
  },
  {
    id: 'cand-13',
    applicationId: null,
    jobId: 'job-4',
    name: 'Rina Marlina',
    email: 'rina.marlina@gmail.com',
    phone: '+62 813-2211-7788',
    city: 'Jakarta Selatan',
    bankAccount: 'Mandiri - 1270011223344 (Rina Marlina)',
    roleTarget: 'Kitchen Helper Harian',
    exp: 88,
    avail: 92,
    dist: 95,
    doc: 100,
    status: 'Pending',
    appliedAt: 'Hari ini, 08:40 WIB',
    notes: 'Berpengalaman sebagai helper dapur katering dan restoran cepat saji.',
    documents: [
      createSeedDoc('seed-c13-cv', 'CV', 'CV_Rina_Marlina_Dapur.pdf', 231000),
      createSeedDoc('seed-c13-ktp', 'KTP', 'KTP_Rina_Marlina.jpg', 186000, 'image/jpeg'),
      createSeedDoc('seed-c13-sk', 'Surat Pendukung', 'Sertifikat_Food_Handler_Rina.pdf', 172000)
    ]
  },
  {
    id: 'cand-14',
    applicationId: null,
    jobId: 'job-4',
    name: 'Agus Salim',
    email: 'agus.salim@gmail.com',
    phone: '+62 857-6600-1122',
    city: 'Jakarta Pusat',
    bankAccount: 'BRI - 002101000123456 (Agus Salim)',
    roleTarget: 'Kitchen Helper Harian',
    exp: 76,
    avail: 85,
    dist: 90,
    doc: 95,
    status: 'Pending',
    appliedAt: 'Hari ini, 09:15 WIB',
    notes: 'Pernah bekerja sebagai steward dan pencuci piring di restoran hotel.',
    documents: [
      createSeedDoc('seed-c14-cv', 'CV', 'CV_Agus_Salim.pdf', 205000),
      createSeedDoc('seed-c14-ktp', 'KTP', 'KTP_Agus_Salim.jpg', 179000, 'image/jpeg')
    ]
  },
  {
    id: 'cand-15',
    applicationId: null,
    jobId: 'job-3',
    name: 'Putri Ayu Lestari',
    email: 'putri.ayu@gmail.com',
    phone: '+62 812-7788-9900',
    city: 'Jakarta Selatan',
    bankAccount: 'BNI - 0987654321 (Putri Ayu Lestari)',
    roleTarget: 'Banquet Waiter / Waitress',
    exp: 92,
    avail: 90,
    dist: 92,
    doc: 100,
    status: 'Diterima',
    appliedAt: 'Kemarin, 11:30 WIB',
    notes: 'Pengalaman banquet di dua hotel bintang lima, siap shift penuh.',
    documents: [
      createSeedDoc('seed-c15-cv', 'CV', 'CV_Putri_Ayu_Banquet.pdf', 262000),
      createSeedDoc('seed-c15-ktp', 'KTP', 'KTP_Putri_Ayu.jpg', 188000, 'image/jpeg'),
      createSeedDoc('seed-c15-sk', 'Surat Pendukung', 'Sertifikat_Banquet_Putri.pdf', 191000)
    ]
  },
  {
    id: 'cand-16',
    applicationId: null,
    jobId: 'job-5',
    name: 'Hendra Kurniawan',
    email: 'hendra.kurniawan@gmail.com',
    phone: '+62 813-4455-6677',
    city: 'Bekasi, Jawa Barat',
    bankAccount: 'BCA - 5512340987 (Hendra Kurniawan)',
    roleTarget: 'Crew Bongkar Muat Logistik',
    exp: 86,
    avail: 88,
    dist: 94,
    doc: 95,
    status: 'Pending',
    appliedAt: 'Hari ini, 07:50 WIB',
    notes: 'Pengalaman bongkar muat di gudang ekspedisi selama 2 tahun.',
    documents: [
      createSeedDoc('seed-c16-cv', 'CV', 'CV_Hendra_Kurniawan.pdf', 248000),
      createSeedDoc('seed-c16-ktp', 'KTP', 'KTP_Hendra_Kurniawan.jpg', 202000, 'image/jpeg')
    ]
  },
  {
    id: 'cand-17',
    applicationId: null,
    jobId: 'job-5',
    name: 'Yusuf Maulana',
    email: 'yusuf.maulana@gmail.com',
    phone: '+62 821-9988-1122',
    city: 'Cikarang, Bekasi',
    bankAccount: 'BRI - 004501002233445 (Yusuf Maulana)',
    roleTarget: 'Crew Bongkar Muat Logistik',
    exp: 90,
    avail: 92,
    dist: 90,
    doc: 100,
    status: 'Diterima',
    appliedAt: 'Kemarin, 08:20 WIB',
    notes: 'Terbiasa operasional hand pallet dan penataan rak gudang.',
    documents: [
      createSeedDoc('seed-c17-cv', 'CV', 'CV_Yusuf_Maulana.pdf', 251000),
      createSeedDoc('seed-c17-ktp', 'KTP', 'KTP_Yusuf_Maulana.jpg', 204000, 'image/jpeg')
    ]
  },
  {
    id: 'cand-18',
    applicationId: null,
    jobId: 'job-5',
    name: 'Bayu Setiawan',
    email: 'bayu.setiawan@gmail.com',
    phone: '+62 838-1122-3344',
    city: 'Bekasi Timur',
    bankAccount: '',
    roleTarget: 'Crew Bongkar Muat Logistik',
    exp: 72,
    avail: 80,
    dist: 92,
    doc: 90,
    status: 'Pending',
    appliedAt: 'Hari ini, 10:05 WIB',
    notes: 'Fresh graduate SMK logistik, fisik prima dan siap shift pagi.',
    documents: [
      createSeedDoc('seed-c18-cv', 'CV', 'CV_Bayu_Setiawan.pdf', 254000),
      createSeedDoc('seed-c18-ktp', 'KTP', 'KTP_Bayu_Setiawan.jpg', 206000, 'image/jpeg')
    ]
  },
  {
    id: 'cand-19',
    applicationId: null,
    jobId: 'job-8',
    name: 'Melati Anggraini',
    email: 'melati.anggraini@gmail.com',
    phone: '+62 812-6677-8899',
    city: 'BSD, Tangerang Selatan',
    bankAccount: 'Mandiri - 1560099887766 (Melati Anggraini)',
    roleTarget: 'Crew Booth Pameran Otomotif',
    exp: 88,
    avail: 86,
    dist: 95,
    doc: 100,
    status: 'Pending',
    appliedAt: 'Hari ini, 11:10 WIB',
    notes: 'Pernah menjadi brand ambassador di pameran otomotif GIIAS.',
    documents: [
      createSeedDoc('seed-c19-cv', 'CV', 'CV_Melati_Anggraini.pdf', 257000),
      createSeedDoc('seed-c19-ktp', 'KTP', 'KTP_Melati_Anggraini.jpg', 208000, 'image/jpeg')
    ]
  },
  {
    id: 'cand-20',
    applicationId: null,
    jobId: 'job-8',
    name: 'Kevin Wijaya',
    email: 'kevin.wijaya@gmail.com',
    phone: '+62 878-3344-5566',
    city: 'Serpong, Tangerang',
    bankAccount: 'BCA - 6011223344 (Kevin Wijaya)',
    roleTarget: 'Crew Booth Pameran Otomotif',
    exp: 84,
    avail: 90,
    dist: 92,
    doc: 95,
    status: 'Diterima',
    appliedAt: 'Kemarin, 13:45 WIB',
    notes: 'Fasih bahasa Inggris, berpengalaman demo produk di booth.',
    documents: [
      createSeedDoc('seed-c20-cv', 'CV', 'CV_Kevin_Wijaya.pdf', 260000),
      createSeedDoc('seed-c20-ktp', 'KTP', 'KTP_Kevin_Wijaya.jpg', 210000, 'image/jpeg')
    ]
  },
  {
    id: 'cand-21',
    applicationId: null,
    jobId: 'job-9',
    name: 'Sinta Dewi Lestari',
    email: 'sinta.dewi@gmail.com',
    phone: '+62 813-7788-2211',
    city: 'Jakarta Timur',
    bankAccount: 'BNI - 0765432198 (Sinta Dewi Lestari)',
    roleTarget: 'Petugas Ticketing & Gate Konser',
    exp: 80,
    avail: 88,
    dist: 86,
    doc: 95,
    status: 'Pending',
    appliedAt: 'Hari ini, 12:30 WIB',
    notes: 'Berpengalaman ticketing di beberapa konser musik di GBK.',
    documents: [
      createSeedDoc('seed-c21-cv', 'CV', 'CV_Sinta_Dewi_Lestari.pdf', 263000),
      createSeedDoc('seed-c21-ktp', 'KTP', 'KTP_Sinta_Dewi_Lestari.jpg', 212000, 'image/jpeg')
    ]
  },
  {
    id: 'cand-22',
    applicationId: null,
    jobId: 'job-9',
    name: 'Rizky Ramadhan',
    email: 'rizky.ramadhan@gmail.com',
    phone: '+62 857-2233-6644',
    city: 'Depok, Jawa Barat',
    bankAccount: 'BCA - 7023344556 (Rizky Ramadhan)',
    roleTarget: 'Petugas Ticketing & Gate Konser',
    exp: 74,
    avail: 90,
    dist: 80,
    doc: 90,
    status: 'Pending',
    appliedAt: 'Hari ini, 13:05 WIB',
    notes: 'Pernah menjadi crowd control di festival musik tahunan.',
    documents: [
      createSeedDoc('seed-c22-cv', 'CV', 'CV_Rizky_Ramadhan.pdf', 266000),
      createSeedDoc('seed-c22-ktp', 'KTP', 'KTP_Rizky_Ramadhan.jpg', 214000, 'image/jpeg')
    ]
  },
  {
    id: 'cand-23',
    applicationId: null,
    jobId: 'job-10',
    name: 'Taufik Hidayat',
    email: 'taufik.hidayat@gmail.com',
    phone: '+62 819-4455-7788',
    city: 'Bekasi Barat',
    bankAccount: 'BRI - 003301004455667 (Taufik Hidayat)',
    roleTarget: 'Helper Gudang Merchandise Event',
    exp: 82,
    avail: 86,
    dist: 94,
    doc: 95,
    status: 'Pending',
    appliedAt: 'Kemarin, 15:20 WIB',
    notes: 'Terbiasa stock opname dan packing paket e-commerce.',
    documents: [
      createSeedDoc('seed-c23-cv', 'CV', 'CV_Taufik_Hidayat.pdf', 269000),
      createSeedDoc('seed-c23-ktp', 'KTP', 'KTP_Taufik_Hidayat.jpg', 216000, 'image/jpeg')
    ]
  },
  {
    id: 'cand-24',
    applicationId: null,
    jobId: 'job-11',
    name: 'Larasati Putri',
    email: 'larasati.putri@gmail.com',
    phone: '+62 812-9900-1133',
    city: 'Jakarta Selatan',
    bankAccount: 'BCA - 8123456789 (Larasati Putri)',
    roleTarget: 'Crew Setup Dekorasi Gala Dinner (Selesai)',
    exp: 88,
    avail: 90,
    dist: 92,
    doc: 100,
    status: 'Gaji Cair H+2',
    appliedAt: '20 Nov 2026, 09:10 WIB',
    notes: 'Rapi dan teliti dalam menata dekorasi meja gala dinner.',
    payoutStatus: 'DISBURSED_H2',
    payoutReleasedAt: '22 Nov 2026, 19:00 WIB',
    payoutEstimatedDate: '24 Nov 2026',
    payoutBankAccount: 'BCA - 8123456789 (Larasati Putri)',
    payoutGrossAmount: 200000,
    payoutFeeAmount: 20000,
    payoutNetAmount: 180000,
    payoutFailureReason: '',
    documents: [
      createSeedDoc('seed-c24-cv', 'CV', 'CV_Larasati_Putri.pdf', 272000),
      createSeedDoc('seed-c24-ktp', 'KTP', 'KTP_Larasati_Putri.jpg', 218000, 'image/jpeg')
    ]
  },
  {
    id: 'cand-25',
    applicationId: null,
    jobId: 'job-11',
    name: 'Andre Gunawan',
    email: 'andre.gunawan@gmail.com',
    phone: '+62 821-6655-4433',
    city: 'Jakarta Pusat',
    bankAccount: 'Mandiri - 1270099001122 (Andre Gunawan)',
    roleTarget: 'Crew Setup Dekorasi Gala Dinner (Selesai)',
    exp: 85,
    avail: 88,
    dist: 90,
    doc: 95,
    status: 'Gaji Cair H+2',
    appliedAt: '20 Nov 2026, 10:25 WIB',
    notes: 'Cekatan memasang rigging dekorasi dan backdrop panggung.',
    payoutStatus: 'DISBURSED_H2',
    payoutReleasedAt: '22 Nov 2026, 19:00 WIB',
    payoutEstimatedDate: '24 Nov 2026',
    payoutBankAccount: 'Mandiri - 1270099001122 (Andre Gunawan)',
    payoutGrossAmount: 200000,
    payoutFeeAmount: 20000,
    payoutNetAmount: 180000,
    payoutFailureReason: '',
    documents: [
      createSeedDoc('seed-c25-cv', 'CV', 'CV_Andre_Gunawan.pdf', 275000),
      createSeedDoc('seed-c25-ktp', 'KTP', 'KTP_Andre_Gunawan.jpg', 220000, 'image/jpeg')
    ]
  }
];

// Fictional values for the HRD demo; edit this map to change the displayed ratings.
export const DEMO_WORKER_RATINGS = {
  'worker-demo-budi': {
    punctuality: 4.8,
    completion: 4.9,
    communication: 4.6,
    professionalism: 4.8,
    reviewCount: 5
  },
  'worker-cand-2': {
    punctuality: 4.5,
    completion: 4.7,
    communication: 4.6,
    professionalism: 4.8,
    reviewCount: 4
  },
  'worker-cand-5': {
    punctuality: 4.3,
    completion: 4.6,
    communication: 4.2,
    professionalism: 4.5,
    reviewCount: 3
  },
  'worker-cand-6': {
    punctuality: 4.9,
    completion: 5,
    communication: 4.8,
    professionalism: 4.9,
    reviewCount: 6
  },
  'worker-cand-3': {
    punctuality: 4.2,
    completion: 4.3,
    communication: 4.5,
    professionalism: 4.4,
    reviewCount: 2
  },
  'worker-cand-7': {
    punctuality: 4.8,
    completion: 4.9,
    communication: 4.9,
    professionalism: 5,
    reviewCount: 5
  },
  'worker-cand-8': {
    punctuality: 4.6,
    completion: 4.8,
    communication: 4.9,
    professionalism: 4.7,
    reviewCount: 4
  },
  'worker-cand-9': {
    punctuality: 4,
    completion: 4.2,
    communication: 4.1,
    professionalism: 4.3,
    reviewCount: 2
  },
  'worker-cand-4': {
    punctuality: 4.4,
    completion: 4.5,
    communication: 4.3,
    professionalism: 4.6,
    reviewCount: 3
  },
  'worker-cand-10': {
    punctuality: 4.1,
    completion: 4,
    communication: 4.4,
    professionalism: 4.2,
    reviewCount: 2
  }
};

Object.assign(DEMO_WORKER_RATINGS, {
  'worker-cand-13': {
    punctuality: 4.7,
    completion: 4.6,
    communication: 4.5,
    professionalism: 4.6,
    reviewCount: 4
  },
  'worker-cand-14': {
    punctuality: 4.1,
    completion: 4.3,
    communication: 4,
    professionalism: 4.2,
    reviewCount: 2
  },
  'worker-cand-15': {
    punctuality: 4.9,
    completion: 4.8,
    communication: 4.9,
    professionalism: 4.9,
    reviewCount: 7
  },
  'worker-cand-16': {
    punctuality: 4.5,
    completion: 4.6,
    communication: 4.3,
    professionalism: 4.4,
    reviewCount: 3
  },
  'worker-cand-17': {
    punctuality: 4.8,
    completion: 4.7,
    communication: 4.6,
    professionalism: 4.8,
    reviewCount: 6
  },
  'worker-cand-18': {
    punctuality: 4.0,
    completion: 4.2,
    communication: 4.1,
    professionalism: 4.0,
    reviewCount: 1
  },
  'worker-cand-19': {
    punctuality: 4.6,
    completion: 4.5,
    communication: 4.9,
    professionalism: 4.7,
    reviewCount: 5
  },
  'worker-cand-20': {
    punctuality: 4.5,
    completion: 4.6,
    communication: 4.8,
    professionalism: 4.6,
    reviewCount: 4
  },
  'worker-cand-21': {
    punctuality: 4.4,
    completion: 4.5,
    communication: 4.6,
    professionalism: 4.5,
    reviewCount: 3
  },
  'worker-cand-22': {
    punctuality: 4.2,
    completion: 4.1,
    communication: 4.3,
    professionalism: 4.2,
    reviewCount: 2
  },
  'worker-cand-23': {
    punctuality: 4.3,
    completion: 4.5,
    communication: 4.2,
    professionalism: 4.4,
    reviewCount: 2
  },
  'worker-cand-24': {
    punctuality: 4.6,
    completion: 4.7,
    communication: 4.5,
    professionalism: 4.7,
    reviewCount: 4
  },
  'worker-cand-25': {
    punctuality: 4.4,
    completion: 4.5,
    communication: 4.4,
    professionalism: 4.6,
    reviewCount: 3
  }
});

export const INITIAL_TRANSACTIONS = [
  {
    id: 'tx-1',
    invoiceId: 'INV-HPY-2026-0891',
    type: 'TOP_UP',
    title: 'Top-Up Saldo Escrow Korporat Awal',
    method: 'Virtual Account BCA (Escrow HarianPay)',
    amount: 35000000,
    status: 'Lunas',
    createdAt: '19 Nov 2026, 09:00 WIB',
    ownerId: 'hrd-demo-karyamaju'
  },
  {
    id: 'tx-2',
    invoiceId: 'INV-HPY-2026-0914',
    type: 'ESCROW_LOCK',
    title: 'Tagihan Lowongan Lunas: SPG Event Pameran (10 Kuota)',
    method: 'Saldo HarianPay Korporat',
    amount: 2500000,
    status: 'Lunas',
    createdAt: '20 Nov 2026, 10:15 WIB',
    ownerId: 'hrd-demo-karyamaju'
  },
  {
    id: 'tx-4',
    invoiceId: 'INV-HPY-2026-0928',
    type: 'ESCROW_LOCK',
    title: 'Tagihan Lowongan Lunas: Crew Bongkar Muat Logistik (12 Kuota)',
    method: 'QRIS Korporat Instan',
    amount: 2280000,
    status: 'Lunas',
    createdAt: '21 Nov 2026, 13:45 WIB',
    ownerId: 'hrd-demo-karyamaju'
  },
  {
    id: 'tx-6',
    invoiceId: 'INV-HPY-2026-0941',
    type: 'ESCROW_LOCK',
    title: 'Tagihan Lowongan Lunas: Usher & Registrasi Seminar Nasional (8 Kuota)',
    method: 'Saldo HarianPay Korporat',
    amount: 1760000,
    status: 'Lunas',
    createdAt: '22 Nov 2026, 09:20 WIB',
    ownerId: 'hrd-demo-karyamaju'
  },
  {
    id: 'tx-7',
    invoiceId: 'INV-HPY-2026-0897',
    type: 'ESCROW_LOCK',
    title: 'Tagihan Lowongan Lunas: Crew Setup Dekorasi Gala Dinner (2 Kuota)',
    method: 'Saldo HarianPay Korporat',
    amount: 400000,
    status: 'Lunas',
    createdAt: '19 Nov 2026, 15:00 WIB',
    ownerId: 'hrd-demo-karyamaju'
  },
  {
    id: 'tx-8',
    invoiceId: 'INV-HPY-2026-0931',
    type: 'PAYOUT_H2',
    title: 'Transfer Gaji Otomatis H+2: Larasati Putri (Crew Setup Dekorasi Gala Dinner (Selesai))',
    method: 'BCA - 8123456789 (Larasati Putri)',
    amount: 180000,
    status: 'Diproses Cair H+2',
    createdAt: '22 Nov 2026, 19:00 WIB',
    ownerId: 'hrd-demo-karyamaju'
  },
  {
    id: 'tx-9',
    invoiceId: 'INV-HPY-2026-0932',
    type: 'PAYOUT_H2',
    title: 'Transfer Gaji Otomatis H+2: Andre Gunawan (Crew Setup Dekorasi Gala Dinner (Selesai))',
    method: 'Mandiri - 1270099001122 (Andre Gunawan)',
    amount: 180000,
    status: 'Diproses Cair H+2',
    createdAt: '22 Nov 2026, 19:00 WIB',
    ownerId: 'hrd-demo-karyamaju'
  },
  {
    id: 'tx-10',
    invoiceId: 'INV-HPY-2026-0955',
    type: 'ESCROW_LOCK',
    title: 'Tagihan Lowongan Lunas: Crew Booth Pameran Otomotif (6 Kuota)',
    method: 'Saldo HarianPay Korporat',
    amount: 1380000,
    status: 'Lunas',
    createdAt: '23 Nov 2026, 10:45 WIB',
    ownerId: 'hrd-demo-karyamaju'
  },
  {
    id: 'tx-11',
    invoiceId: 'INV-HPY-2026-0958',
    type: 'ESCROW_LOCK',
    title: 'Tagihan Lowongan Lunas: Helper Gudang Merchandise Event (5 Kuota)',
    method: 'Saldo HarianPay Korporat',
    amount: 900000,
    status: 'Lunas',
    createdAt: '23 Nov 2026, 11:30 WIB',
    ownerId: 'hrd-demo-karyamaju'
  },
  {
    id: 'tx-5',
    invoiceId: 'INV-HPY-2026-0935',
    type: 'ESCROW_REFUND',
    title: 'Pengembalian Dana Escrow (Lowongan Ditutup): Kurir Sortir Promo Flash Sale',
    method: 'Saldo HarianPay Korporat',
    amount: 990000,
    status: 'Dikembalikan',
    createdAt: '21 Nov 2026, 19:10 WIB',
    ownerId: 'hrd-demo-fastlogistics'
  },
  {
    id: 'tx-fl-1',
    invoiceId: 'INV-HPY-2026-0870',
    type: 'TOP_UP',
    title: 'Top-Up Saldo Escrow Korporat Awal',
    method: 'Virtual Account Mandiri (Escrow HarianPay)',
    amount: 15000000,
    status: 'Lunas',
    createdAt: '18 Nov 2026, 08:30 WIB',
    ownerId: 'hrd-demo-fastlogistics'
  },
  {
    id: 'tx-fl-2',
    invoiceId: 'INV-HPY-2026-0902',
    type: 'ESCROW_LOCK',
    title: 'Tagihan Lowongan Lunas: Warehouse Packer (Night Shift) (15 Kuota)',
    method: 'Saldo HarianPay Korporat',
    amount: 2625000,
    status: 'Lunas',
    createdAt: '20 Nov 2026, 08:05 WIB',
    ownerId: 'hrd-demo-fastlogistics'
  },
  {
    id: 'tx-hm-1',
    invoiceId: 'INV-HPY-2026-0877',
    type: 'TOP_UP',
    title: 'Top-Up Saldo Escrow Korporat Awal',
    method: 'Virtual Account BCA (Escrow HarianPay)',
    amount: 10000000,
    status: 'Lunas',
    createdAt: '18 Nov 2026, 14:00 WIB',
    ownerId: 'hrd-demo-hotelmulia'
  },
  {
    id: 'tx-hm-2',
    invoiceId: 'INV-HPY-2026-0919',
    type: 'ESCROW_LOCK',
    title: 'Tagihan Lowongan Lunas: Banquet Waiter / Waitress (20 Kuota)',
    method: 'Saldo HarianPay Korporat',
    amount: 3700000,
    status: 'Lunas',
    createdAt: '20 Nov 2026, 16:40 WIB',
    ownerId: 'hrd-demo-hotelmulia'
  },
  {
    id: 'tx-rf-1',
    invoiceId: 'INV-HPY-2026-0950',
    type: 'TOP_UP',
    title: 'Top-Up Saldo Escrow Korporat Awal',
    method: 'QRIS Korporat Instan',
    amount: 5000000,
    status: 'Lunas',
    createdAt: '23 Nov 2026, 10:10 WIB',
    ownerId: 'hrd-demo-restoranfgh'
  }
];

// Starter notifications so every demo account has something to look at.
export const INITIAL_HRD_NOTIFICATIONS = [
  {
    id: 'hrd-notif-seed-5',
    ownerId: 'hrd-demo-karyamaju',
    jobId: 'job-8',
    jobTitle: 'Crew Booth Pameran Otomotif',
    applicantName: 'Melati Anggraini',
    createdAt: 'Hari ini, 11:10 WIB',
    message:
      'Pelamar baru "Melati Anggraini" mengajukan lamaran untuk lowongan "Crew Booth Pameran Otomotif" dengan 2 berkas persyaratan.'
  },
  {
    id: 'hrd-notif-seed-1',
    ownerId: 'hrd-demo-karyamaju',
    jobId: 'job-2',
    jobTitle: 'SPG Event Pameran',
    applicantName: 'Nadia Putri Kusuma',
    createdAt: 'Kemarin, 09:30 WIB',
    message:
      'Pelamar baru "Nadia Putri Kusuma" mengajukan lamaran untuk lowongan "SPG Event Pameran" dengan 3 berkas persyaratan.'
  },
  {
    id: 'hrd-notif-seed-2',
    ownerId: 'hrd-demo-restoranfgh',
    jobId: 'job-4',
    jobTitle: 'Kitchen Helper Harian',
    applicantName: 'Rina Marlina',
    createdAt: 'Hari ini, 08:40 WIB',
    message:
      'Pelamar baru "Rina Marlina" mengajukan lamaran untuk lowongan "Kitchen Helper Harian" dengan 3 berkas persyaratan.'
  },
  {
    id: 'hrd-notif-seed-3',
    ownerId: 'hrd-demo-restoranfgh',
    jobId: 'job-4',
    jobTitle: 'Kitchen Helper Harian',
    applicantName: 'Agus Salim',
    createdAt: 'Hari ini, 09:15 WIB',
    message:
      'Pelamar baru "Agus Salim" mengajukan lamaran untuk lowongan "Kitchen Helper Harian" dengan 2 berkas persyaratan.'
  },
  {
    id: 'hrd-notif-seed-4',
    ownerId: 'hrd-demo-hotelmulia',
    jobId: 'job-3',
    jobTitle: 'Banquet Waiter / Waitress',
    applicantName: 'Putri Ayu Lestari',
    createdAt: 'Kemarin, 11:30 WIB',
    message:
      'Pelamar baru "Putri Ayu Lestari" mengajukan lamaran untuk lowongan "Banquet Waiter / Waitress" dengan 3 berkas persyaratan.'
  }
];

export const INITIAL_WORKER_NOTIFICATIONS = [
  {
    id: 'notif-seed-accepted',
    type: 'DECISION',
    decision: 'Diterima',
    title: 'Selamat! Lamaran Anda Diterima',
    workerId: 'worker-demo-budi',
    workerName: 'Budi Santoso',
    jobId: 'job-6',
    jobTitle: 'Usher & Registrasi Seminar Nasional',
    createdAt: 'Kemarin, 16:30 WIB',
    message:
      'HRD telah menyetujui lamaran Anda pada posisi "Usher & Registrasi Seminar Nasional". Silakan pantau jadwal kerja dan status pembayaran di portal Anda.'
  },
  {
    id: 'notif-seed-rejected',
    type: 'DECISION',
    decision: 'Ditolak',
    title: 'Pembaruan Status Lamaran',
    workerId: 'worker-demo-budi',
    workerName: 'Budi Santoso',
    jobId: 'job-4',
    jobTitle: 'Kitchen Helper Harian',
    createdAt: '2 Hari Lalu',
    message:
      'Status lamaran Anda pada posisi "Kitchen Helper Harian" telah diperbarui menjadi "Ditolak". Anda dapat melamar lowongan harian lainnya yang tersedia.'
  }
];

export const normalizeWorkerCandidates = (candidates, workerProfileId) => {
  const workerIdsByEmail = new Map();
  return candidates.map((candidate) => {
    const email = String(candidate.email || '').trim().toLowerCase();
    const workerId =
      candidate.workerId ||
      (email === 'budisantoso@gmail.com'
        ? workerProfileId
        : email && email !== 'kandidat@harian.id'
          ? workerIdsByEmail.get(email) || `worker-${candidate.id}`
          : `worker-${candidate.id}`);

    if (email && email !== 'kandidat@harian.id') {
      workerIdsByEmail.set(email, workerId);
    }

    return {
      email: 'kandidat@harian.id',
      phone: '+62 812-0000-0000',
      city: 'Jabodetabek',
      locationData:
        candidate.locationData || structuredLocationFromLegacy(candidate.city),
      bankAccount: '',
      notes: '',
      documents: [],
      ...candidate,
      workerId
    };
  });
};

export const DEMO_PASSWORD = 'harian123';
export const DEMO_ACCOUNT_IDS = new Set(DEMO_ACCOUNTS.map((acc) => acc.id));

// Full seed in the shape the database stores: every shared record carries the
// account that owns it (jobs.ownerId, applications.workerId, ...).
export const buildSeedData = () => {
  const ownerByCompany = new Map([
    [DEMO_HRD_COMPANY, DEMO_HRD_ACCOUNT_ID],
    ...DEMO_COMPANY_ACCOUNTS.map((c) => [c.companyName, c.accountId])
  ]);
  const jobs = INITIAL_JOBS.map((job) => ({
    status: 'OPEN',
    escrowDisbursed: 0,
    ...job,
    locationData:
      job.locationData || structuredLocationFromLegacy(job.location),
    workStartDate: job.workStartDate || job.workDate,
    workEndDate: job.workEndDate || job.workStartDate || job.workDate,
    ownerId: job.ownerId ?? ownerByCompany.get(job.company) ?? null
  }));
  const ownerByJobId = new Map(jobs.map((job) => [job.id, job.ownerId]));

  const profiles = {
    [DEMO_WORKER_ACCOUNT_ID]: {
      profile: { ...INITIAL_WORKER_PROFILE, id: DEMO_WORKER_ACCOUNT_ID }
    },
    [DEMO_HRD_ACCOUNT_ID]: {
      profile: { ...INITIAL_HRD_PROFILE },
      walletBalance: 25000000
    }
  };
  DEMO_COMPANY_ACCOUNTS.forEach(({ accountId, walletBalance, ...profile }) => {
    profiles[accountId] = {
      profile: {
        ...createBlankHrdProfile(),
        ...profile,
        locationData:
          profile.locationData || structuredLocationFromLegacy(profile.location),
        description: `Akun demo ${profile.companyName} di platform HARIAN.`
      },
      walletBalance
    };
  });

  return {
    accounts: DEMO_ACCOUNTS,
    profiles,
    jobs,
    applications: INITIAL_APPLICATIONS.map((app) => ({
      documents: [],
      workerId: DEMO_WORKER_ACCOUNT_ID,
      ...app
    })),
    candidates: normalizeWorkerCandidates(
      INITIAL_CANDIDATES,
      DEMO_WORKER_ACCOUNT_ID
    ),
    transactions: INITIAL_TRANSACTIONS.map((tx) => ({
      ...tx,
      ownerId: tx.ownerId || DEMO_HRD_ACCOUNT_ID
    })),
    workerNotifications: INITIAL_WORKER_NOTIFICATIONS,
    hrdNotifications: INITIAL_HRD_NOTIFICATIONS.map((n) => ({
      ...n,
      ownerId: n.ownerId || ownerByJobId.get(n.jobId) || DEMO_HRD_ACCOUNT_ID
    })),
    ratings: { ...DEMO_WORKER_RATINGS }
  };
};
