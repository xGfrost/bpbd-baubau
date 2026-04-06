export interface NewsItem {
  slug: string;
  title: string;
  excerpt: string;
  category: "edukasi" | "siaran-pers" | "berita-utama";
  date: string;
  image: string;
  content: string;
}

export interface DocumentItem {
  id: string;
  name: string;
  description: string;
  category: "sop" | "regulasi" | "pedoman";
  date: string;
  fileSize: string;
  downloadUrl: string;
}

export interface AspirasiItem {
  id: string;
  nama: string;
  deskripsi: string;
  tanggal: string;
  status: "menunggu" | "diproses" | "selesai" | "ditolak";
}

export interface DisasterRecord {
  id: string;
  type: string;
  location: string;
  kecamatan: string;
  date: string;
  casualties: number;
  displaced: number;
  description: string;
  image: string;
  lat: number;
  lng: number;
}

export interface ArsipDocument {
  id: string;
  name: string;
  description: string;
  date: string;
  fileSize: string;
  tahun: string;
}

export interface EmergencyContact {
  name: string;
  number: string;
}

export const emergencyContacts: EmergencyContact[] = [
  { name: "Posko BPBD Baubau", number: "0402-2821110" },
  { name: "Damkar", number: "113" },
  { name: "SAR / Basarnas", number: "115" },
  { name: "PLN", number: "123" },
  { name: "PDAM", number: "0402-2821234" },
];

export const newsItems: NewsItem[] = [
  {
    slug: "pelatihan-tanggap-darurat-kecamatan-wolio-2026",
    title: "Pelatihan Tanggap Darurat di Kecamatan Wolio Diikuti 200 Warga",
    excerpt:
      "BPBD Kota Baubau menggelar pelatihan simulasi gempa bumi dan evakuasi bagi warga Kecamatan Wolio sebagai bagian dari program kesiapsiagaan masyarakat.",
    category: "edukasi",
    date: "4 April 2026",
    image: "https://picsum.photos/seed/bpbd-wolio/800/450",
    content: `<p>Badan Penanggulangan Bencana Daerah (BPBD) Kota Baubau berhasil menggelar pelatihan tanggap darurat bencana di Kecamatan Wolio pada Sabtu (4/4/2026). Kegiatan yang diikuti oleh sekitar 200 warga ini merupakan bagian dari program rutin kesiapsiagaan masyarakat dalam menghadapi potensi bencana alam.</p>
    <p>Kepala BPBD Kota Baubau, Drs. H. Ahmad Fauzi, M.Si, menyampaikan bahwa pelatihan ini bertujuan untuk meningkatkan kapasitas warga dalam merespons situasi darurat, khususnya gempa bumi dan banjir yang menjadi ancaman utama di wilayah Kota Baubau.</p>
    <p>"Kesiapsiagaan adalah kunci utama dalam mengurangi risiko korban jiwa. Kami berharap dengan pelatihan ini, warga bisa lebih sigap dan terlatih ketika situasi darurat terjadi," ujar Ahmad Fauzi.</p>
    <p>Pelatihan meliputi simulasi evakuasi, pertolongan pertama, teknik pemadaman api, serta edukasi mengenai jalur evakuasi dan titik kumpul yang telah ditetapkan di setiap kelurahan.</p>`,
  },
  {
    slug: "distribusi-logistik-korban-banjir-betoambari",
    title: "BPBD Distribusikan Logistik untuk Korban Banjir di Betoambari",
    excerpt:
      "Sebanyak 150 paket bantuan logistik telah disalurkan kepada warga terdampak banjir di Kecamatan Betoambari yang terjadi pada awal April 2026.",
    category: "berita-utama",
    date: "3 April 2026",
    image: "https://picsum.photos/seed/bpbd-logistik/800/450",
    content: `<p>BPBD Kota Baubau menyalurkan 150 paket bantuan logistik kepada warga yang terdampak banjir di Kecamatan Betoambari. Banjir yang terjadi akibat hujan deras pada 1 April 2026 telah merendam puluhan rumah warga.</p>
    <p>Paket bantuan terdiri dari beras, mie instan, air mineral, selimut, dan peralatan kebersihan. Distribusi dilakukan secara langsung ke posko-posko pengungsian dan rumah warga yang terdampak.</p>`,
  },
  {
    slug: "sosialisasi-mitigasi-bencana-di-sekolah",
    title: "Sosialisasi Mitigasi Bencana di 15 Sekolah Kota Baubau",
    excerpt:
      "Program edukasi mitigasi bencana menyasar siswa SD dan SMP di 15 sekolah untuk membangun budaya sadar bencana sejak dini.",
    category: "edukasi",
    date: "1 April 2026",
    image: "https://picsum.photos/seed/bpbd-sekolah/800/450",
    content: `<p>BPBD Kota Baubau melaksanakan program sosialisasi mitigasi bencana di 15 sekolah dasar dan menengah pertama di seluruh Kota Baubau. Program ini merupakan kolaborasi antara BPBD dengan Dinas Pendidikan Kota Baubau.</p>
    <p>Materi yang disampaikan meliputi pengenalan jenis-jenis bencana, cara merespons ketika bencana terjadi, serta pentingnya memiliki tas siaga bencana di rumah.</p>`,
  },
  {
    slug: "siaran-pers-status-cuaca-april-2026",
    title: "Siaran Pers: Peringatan Dini Cuaca Ekstrem April 2026",
    excerpt:
      "BPBD mengeluarkan siaran pers resmi terkait potensi cuaca ekstrem yang diprediksi BMKG untuk wilayah Sulawesi Tenggara pada bulan April.",
    category: "siaran-pers",
    date: "31 Maret 2026",
    image: "https://picsum.photos/seed/bpbd-cuaca/800/450",
    content: `<p>Berdasarkan informasi dari Badan Meteorologi, Klimatologi, dan Geofisika (BMKG), wilayah Sulawesi Tenggara termasuk Kota Baubau diprediksi akan mengalami curah hujan di atas normal pada bulan April 2026.</p>
    <p>BPBD Kota Baubau menghimbau seluruh warga untuk meningkatkan kewaspadaan dan melaporkan kondisi di lingkungan masing-masing melalui kanal komunikasi yang telah disediakan.</p>`,
  },
  {
    slug: "perbaikan-tanggul-sungai-baubau",
    title: "Perbaikan Tanggul Sungai Baubau Rampung 80 Persen",
    excerpt:
      "Proyek perbaikan tanggul Sungai Baubau di Kelurahan Wameo telah mencapai progres 80% dan diharapkan selesai sebelum puncak musim hujan.",
    category: "berita-utama",
    date: "28 Maret 2026",
    image: "https://picsum.photos/seed/bpbd-tanggul/800/450",
    content: `<p>Proyek perbaikan tanggul Sungai Baubau yang berlokasi di Kelurahan Wameo, Kecamatan Batupoaro telah mencapai progres 80 persen. Pekerjaan ini diharapkan selesai sebelum memasuki puncak musim hujan pada bulan April-Mei 2026.</p>`,
  },
  {
    slug: "rapat-koordinasi-penanggulangan-bencana",
    title: "Rapat Koordinasi Penanggulangan Bencana Tingkat Kota",
    excerpt:
      "Walikota Baubau memimpin rapat koordinasi lintas OPD untuk membahas kesiapan daerah dalam menghadapi potensi bencana musim hujan.",
    category: "siaran-pers",
    date: "25 Maret 2026",
    image: "https://picsum.photos/seed/bpbd-rakor/800/450",
    content: `<p>Walikota Baubau memimpin rapat koordinasi penanggulangan bencana tingkat kota yang dihadiri oleh seluruh Organisasi Perangkat Daerah (OPD) terkait. Rapat ini membahas kesiapan logistik, personel, dan infrastruktur evakuasi.</p>`,
  },
];

export const documents: DocumentItem[] = [
  {
    id: "1",
    name: "SOP Tanggap Darurat Bencana Banjir",
    description: "Prosedur standar penanganan darurat bencana banjir meliputi evakuasi, penyelamatan, dan penanganan korban di wilayah Kota Baubau.",
    category: "sop",
    date: "15 Januari 2026",
    fileSize: "2.4 MB",
    downloadUrl: "#",
  },
  {
    id: "2",
    name: "SOP Evakuasi Gempa Bumi",
    description: "Panduan evakuasi warga saat terjadi gempa bumi termasuk jalur evakuasi, titik kumpul, dan prosedur pertolongan pertama.",
    category: "sop",
    date: "10 Januari 2026",
    fileSize: "1.8 MB",
    downloadUrl: "#",
  },
  {
    id: "3",
    name: "Peraturan Walikota No. 12 Tahun 2025 tentang Penanggulangan Bencana",
    description: "Regulasi yang mengatur mekanisme koordinasi, pendanaan, dan tanggung jawab instansi dalam penanggulangan bencana daerah.",
    category: "regulasi",
    date: "20 Desember 2025",
    fileSize: "5.1 MB",
    downloadUrl: "#",
  },
  {
    id: "4",
    name: "Pedoman Pembentukan Desa Tangguh Bencana",
    description: "Panduan teknis pembentukan dan pembinaan desa/kelurahan tangguh bencana di Kota Baubau.",
    category: "pedoman",
    date: "5 November 2025",
    fileSize: "3.2 MB",
    downloadUrl: "#",
  },
  {
    id: "5",
    name: "SOP Penanganan Kebakaran Hutan dan Lahan",
    description: "Prosedur operasional penanganan kebakaran hutan dan lahan termasuk koordinasi dengan Damkar dan instansi terkait.",
    category: "sop",
    date: "1 Oktober 2025",
    fileSize: "2.0 MB",
    downloadUrl: "#",
  },
  {
    id: "6",
    name: "Regulasi Penggunaan Dana Siap Pakai Penanggulangan Bencana",
    description: "Ketentuan mekanisme pencairan, penggunaan, dan pertanggungjawaban dana siap pakai untuk keadaan darurat bencana.",
    category: "regulasi",
    date: "15 September 2025",
    fileSize: "1.5 MB",
    downloadUrl: "#",
  },
  {
    id: "7",
    name: "Pedoman Teknis Penilaian Kerusakan dan Kerugian Pasca Bencana",
    description: "Panduan metodologi penilaian kerusakan fisik dan kerugian ekonomi akibat bencana untuk dasar rehabilitasi dan rekonstruksi.",
    category: "pedoman",
    date: "20 Agustus 2025",
    fileSize: "4.7 MB",
    downloadUrl: "#",
  },
  {
    id: "8",
    name: "SOP Pengelolaan Posko Pengungsian",
    description: "Prosedur pendirian, pengelolaan, dan penutupan posko pengungsian termasuk standar layanan minimum bagi pengungsi.",
    category: "sop",
    date: "10 Juli 2025",
    fileSize: "1.9 MB",
    downloadUrl: "#",
  },
];

export const disasterRecords: DisasterRecord[] = [
  {
    id: "1",
    type: "Banjir",
    location: "Kelurahan Wameo, Kec. Batupoaro",
    kecamatan: "Batupoaro",
    date: "1 April 2026",
    casualties: 0,
    displaced: 85,
    description: "Banjir akibat luapan Sungai Baubau merendam 32 rumah warga dengan ketinggian air mencapai 60 cm.",
    image: "https://picsum.photos/seed/banjir-wameo/400/200",
    lat: -5.4685,
    lng: 122.6050,
  },
  {
    id: "2",
    type: "Tanah Longsor",
    location: "Kelurahan Kadolomoko, Kec. Kokalukuna",
    kecamatan: "Kokalukuna",
    date: "15 Maret 2026",
    casualties: 0,
    displaced: 12,
    description: "Longsor terjadi akibat hujan deras menimpa 3 rumah warga. Tidak ada korban jiwa.",
    image: "https://picsum.photos/seed/longsor-kadolomoko/400/200",
    lat: -5.4920,
    lng: 122.5780,
  },
  {
    id: "3",
    type: "Banjir",
    location: "Kelurahan Sulaa, Kec. Betoambari",
    kecamatan: "Betoambari",
    date: "28 Februari 2026",
    casualties: 0,
    displaced: 45,
    description: "Banjir merendam 15 rumah warga akibat drainase yang tidak memadai dan curah hujan tinggi.",
    image: "https://picsum.photos/seed/banjir-sulaa/400/200",
    lat: -5.5010,
    lng: 122.6120,
  },
  {
    id: "4",
    type: "Angin Puting Beliung",
    location: "Kelurahan Bataraguru, Kec. Wolio",
    kecamatan: "Wolio",
    date: "10 Februari 2026",
    casualties: 0,
    displaced: 0,
    description: "Angin kencang merusak atap 8 rumah warga dan menumbangkan 5 pohon besar.",
    image: "https://picsum.photos/seed/angin-bataraguru/400/200",
    lat: -5.4730,
    lng: 122.6190,
  },
  {
    id: "5",
    type: "Banjir",
    location: "Kelurahan Tomba, Kec. Wolio",
    kecamatan: "Wolio",
    date: "5 Januari 2026",
    casualties: 0,
    displaced: 60,
    description: "Banjir kiriman dari hulu sungai merendam pemukiman warga selama 8 jam.",
    image: "https://picsum.photos/seed/banjir-tomba/400/200",
    lat: -5.4650,
    lng: 122.6250,
  },
  {
    id: "6",
    type: "Kebakaran",
    location: "Kelurahan Wajo, Kec. Murhum",
    kecamatan: "Murhum",
    date: "20 Desember 2025",
    casualties: 0,
    displaced: 25,
    description: "Kebakaran menghanguskan 4 unit rumah semi permanen. Penyebab diduga korsleting listrik.",
    image: "https://picsum.photos/seed/kebakaran-wajo/400/200",
    lat: -5.4760,
    lng: 122.5950,
  },
  {
    id: "7",
    type: "Tanah Longsor",
    location: "Kelurahan Waruruma, Kec. Kokalukuna",
    kecamatan: "Kokalukuna",
    date: "15 November 2025",
    casualties: 0,
    displaced: 8,
    description: "Longsor kecil menimpa halaman belakang 2 rumah warga setelah hujan lebat selama 3 hari berturut-turut.",
    image: "https://picsum.photos/seed/longsor-waruruma/400/200",
    lat: -5.4880,
    lng: 122.5830,
  },
  {
    id: "8",
    type: "Gelombang Tinggi",
    location: "Kelurahan Lakologou, Kec. Kokalukuna",
    kecamatan: "Kokalukuna",
    date: "1 Oktober 2025",
    casualties: 0,
    displaced: 0,
    description: "Gelombang tinggi mencapai 3 meter merusak 6 perahu nelayan dan 2 dermaga kecil.",
    image: "https://picsum.photos/seed/gelombang-lakologou/400/200",
    lat: -5.4950,
    lng: 122.5700,
  },
];

export const aspirasiHistory: AspirasiItem[] = [
  {
    id: "ASP-2026-001",
    nama: "Ahmad Rizal",
    deskripsi: "Drainase di Jl. Sultan Hasanuddin tersumbat sampah dan menyebabkan genangan saat hujan deras.",
    tanggal: "3 April 2026",
    status: "diproses",
  },
  {
    id: "ASP-2026-002",
    nama: "Siti Nurhaliza",
    deskripsi: "Permintaan pelatihan tanggap darurat di RT 05 Kelurahan Bataraguru yang belum pernah mendapat sosialisasi.",
    tanggal: "1 April 2026",
    status: "selesai",
  },
  {
    id: "ASP-2026-003",
    nama: "Muh. Faisal",
    deskripsi: "Laporan retakan tanah di area belakang rumah warga Kelurahan Kadolomoko yang berpotensi longsor.",
    tanggal: "28 Maret 2026",
    status: "selesai",
  },
  {
    id: "ASP-2026-004",
    nama: "Wa Ode Fatimah",
    deskripsi: "Saran pemasangan rambu evakuasi di sepanjang Jl. Betoambari yang belum memiliki penanda jalur aman.",
    tanggal: "25 Maret 2026",
    status: "menunggu",
  },
  {
    id: "ASP-2026-005",
    nama: "La Ode Burhan",
    deskripsi: "Tanggul sungai di belakang kompleks perumahan retak dan perlu diperbaiki sebelum musim hujan.",
    tanggal: "20 Maret 2026",
    status: "ditolak",
  },
];

export const arsipDocuments: ArsipDocument[] = [
  {
    id: "ARS-001",
    name: "Laporan Kejadian Banjir Batupoaro - April 2026",
    description: "Kronologis lengkap, data korban, kerusakan, dan penanganan banjir di Kecamatan Batupoaro.",
    date: "2 April 2026",
    fileSize: "3.8 MB",
    tahun: "2026",
  },
  {
    id: "ARS-002",
    name: "Laporan Longsor Kokalukuna - Maret 2026",
    description: "Hasil investigasi penyebab longsor dan rekomendasi mitigasi di Kelurahan Kadolomoko.",
    date: "18 Maret 2026",
    fileSize: "2.5 MB",
    tahun: "2026",
  },
  {
    id: "ARS-003",
    name: "Laporan Banjir Betoambari - Februari 2026",
    description: "Data banjir Kelurahan Sulaa meliputi jumlah rumah terdampak dan bantuan yang disalurkan.",
    date: "3 Maret 2026",
    fileSize: "2.1 MB",
    tahun: "2026",
  },
  {
    id: "ARS-004",
    name: "Laporan Angin Puting Beliung Wolio - Februari 2026",
    description: "Dokumentasi kerusakan dan penanganan pasca angin kencang di Kelurahan Bataraguru.",
    date: "15 Februari 2026",
    fileSize: "1.9 MB",
    tahun: "2026",
  },
  {
    id: "ARS-005",
    name: "Laporan Tahunan Kebencanaan Kota Baubau 2025",
    description: "Rekapitulasi seluruh kejadian bencana sepanjang tahun 2025 beserta evaluasi penanganan.",
    date: "10 Januari 2026",
    fileSize: "8.2 MB",
    tahun: "2025",
  },
  {
    id: "ARS-006",
    name: "Laporan Kebakaran Murhum - Desember 2025",
    description: "Investigasi penyebab dan dampak kebakaran di Kelurahan Wajo serta rekomendasi pencegahan.",
    date: "25 Desember 2025",
    fileSize: "2.7 MB",
    tahun: "2025",
  },
];

export const kecamatanList = [
  "Semua Kecamatan",
  "Batupoaro",
  "Betoambari",
  "Kokalukuna",
  "Lea-Lea",
  "Murhum",
  "Sorawolio",
  "Wolio",
  "Bungi",
];

export const categoryLabels: Record<string, string> = {
  edukasi: "Edukasi",
  "siaran-pers": "Siaran Pers",
  "berita-utama": "Berita Utama",
  sop: "SOP",
  regulasi: "Regulasi",
  pedoman: "Pedoman",
};

export const categoryColors: Record<string, string> = {
  edukasi: "bg-blue-100 text-blue-800",
  "siaran-pers": "bg-purple-100 text-purple-800",
  "berita-utama": "bg-orange-100 text-orange-800",
  sop: "bg-green-100 text-green-800",
  regulasi: "bg-red-100 text-red-800",
  pedoman: "bg-yellow-100 text-yellow-800",
};
