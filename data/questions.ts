
import { Question } from "../types";

export const STATIC_QUESTIONS: Question[] = [
  // ==========================================
  // MANDATORY / TRICKY QUESTIONS (CORE STRUCTURE)
  // ==========================================
  
  // VARIATION 1: Missing Item from List
  {
    id: "pdrm-trick-1",
    questionText: "Senarai berikut menunjukkan 9 daripada 10 Jabatan Utama PDRM: [Pengurusan, JSJ, JSJN, JSJK, KDNKA, Cwgn Khas, JSPT, JIPS, Logistik]. Jabatan manakah yang HILANG?",
    options: ["JPJKK (Pencegahan Jenayah & Keselamatan Komuniti)", "Jabatan Siasatan Rasuah (JSR)", "Jabatan Penjara", "Jabatan Imigresen"],
    correctOptionIndex: 0,
    explanation: "Jabatan Pencegahan Jenayah & Keselamatan Komuniti (JPJKK) adalah jabatan ke-10 yang melengkapkan senarai Jabatan Utama PDRM."
  },
  {
    id: "pdrm-trick-2",
    questionText: "Senarai berikut tidak lengkap: [JSJ, JSJN, JSJK, KDNKA, Cwgn Khas, JSPT, JIPS, JPJKK, Logistik]. Jabatan manakah yang tiada?",
    options: ["Jabatan Pengurusan", "Jabatan Pentadbiran Awam", "Jabatan Sumber Manusia", "Jabatan Perkhidmatan Awam"],
    correctOptionIndex: 0,
    explanation: "Jabatan Pengurusan bertanggungjawab dalam hal ehwal pentadbiran, perjawatan dan latihan PDRM."
  },

  // VARIATION 2: Odd One Out / "Which is NOT"
  {
    id: "pdrm-trick-3",
    questionText: "Antara berikut, yang manakah BUKAN salah satu daripada 10 Jabatan Utama PDRM di Bukit Aman?",
    options: ["Pasukan Gerakan Am (PGA)", "Jabatan Siasatan Jenayah (JSJ)", "Jabatan Pengurusan", "Cawangan Khas"],
    correctOptionIndex: 0,
    explanation: "PGA adalah unit/elemen di bawah Jabatan KDNKA, bukannya satu Jabatan Utama yang berdiri sendiri di peringkat Pengarah Bukit Aman."
  },
  {
    id: "pdrm-trick-4",
    questionText: "Kenal pasti entiti yang BUKAN bertaraf Jabatan Utama dalam struktur PDRM:",
    options: ["Unit Tindakan Khas (UTK)", "Jabatan Siasatan Jenayah Narkotik (JSJN)", "Jabatan Integriti (JIPS)", "Jabatan Logistik & Teknologi"],
    correctOptionIndex: 0,
    explanation: "UTK adalah unit elit di bawah seliaan Jabatan KDNKA. Ia bukan Jabatan Utama."
  },

  // VARIATION 3: Acronym & Full Name Challenge (GENERAL)
  {
    id: "pdrm-trick-6",
    questionText: "Apakah nama penuh bagi jabatan JPJKK?",
    options: ["Jabatan Pencegahan Jenayah dan Keselamatan Komuniti", "Jabatan Pengurusan Jenayah dan Kawalan Komuniti", "Jabatan Polis Jaga Kawasan Komuniti", "Jabatan Peronda Jenayah dan Keselamatan Kampung"],
    correctOptionIndex: 0,
    explanation: "JPJKK: Jabatan Pencegahan Jenayah dan Keselamatan Komuniti."
  },
  {
    id: "pdrm-trick-7",
    questionText: "Apakah singkatan rasmi bagi Jabatan Keselamatan Dalam Negeri dan Ketenteraman Awam?",
    options: ["KDNKA", "KDN", "JDKA", "KDKA"],
    correctOptionIndex: 0,
    explanation: "KDNKA adalah singkatan rasmi. KDN adalah Kementerian Dalam Negeri."
  },

  // VARIATION 4: Function-Based Identification
  {
    id: "pdrm-trick-8",
    questionText: "Anda ingin melaporkan salah laku dan rasuah yang dilakukan oleh seorang anggota polis. Jabatan manakah yang bertanggungjawab menyiasat perkara ini?",
    options: ["Jabatan Integriti dan Pematuhan Standard (JIPS)", "Jabatan Siasatan Jenayah (JSJ)", "Suruhanjaya Pencegahan Rasuah (SPRM)", "Jabatan Pengurusan"],
    correctOptionIndex: 0,
    explanation: "Walaupun SPRM menyiasat rasuah awam, JIPS adalah jabatan dalaman PDRM ('Polis kepada Polis') yang khusus menyiasat salah laku anggota."
  },
  {
    id: "pdrm-trick-9",
    questionText: "Jabatan ini digelar 'Jabatan Operasi' kerana menaungi PGA, Polis Marin, dan Unit Udara. Apakah jabatan ini?",
    options: ["KDNKA", "Logistik", "JSJ", "Cawangan Khas"],
    correctOptionIndex: 0,
    explanation: "KDNKA (Keselamatan Dalam Negeri & Ketenteraman Awam) menguruskan operasi 'hard power' seperti PGA dan Marin."
  },
  {
    id: "pdrm-trick-10",
    questionText: "Kes jenayah siber seperti 'Love Scam' dan 'Macau Scam' disiasat oleh jabatan mana?",
    options: ["Jabatan Siasatan Jenayah Komersial (JSJK)", "Jabatan Siasatan Jenayah (JSJ)", "Jabatan Teknologi & Logistik", "Cawangan Khas"],
    correctOptionIndex: 0,
    explanation: "JSJK (Komersial) bertanggungjawab ke atas jenayah kolar putih dan penipuan siber."
  },

  // VARIATION 5: Completion Logic
  {
    id: "pdrm-trick-11",
    questionText: "Lengkapkan pasangan ini: JSJ (Jenayah), JSJN (Narkotik), JSJK (Komersial), JSPT (_______).",
    options: ["Trafik", "Teknologi", "Taktikal", "Tatacara"],
    correctOptionIndex: 0,
    explanation: "JSPT ialah Jabatan Siasatan dan Penguatkuasaan Trafik."
  },

  // ==========================================
  // 1. PDRM GENERAL (Directors, Leadership, History)
  // ==========================================
  
  // Leadership & Directors (Updated Jan 2026)
  {
    id: "pdrm-1",
    questionText: "Siapakah Ketua Polis Negara (IGP) sekarang (Januari 2026)?",
    options: ["Tan Sri Mohd Khalid Ismail", "Tan Sri Razarudin Husain", "Dato' Seri Ayob Khan", "Tan Sri Fuzi Harun"],
    correctOptionIndex: 0,
    explanation: "Tan Sri Mohd Khalid Ismail adalah Ketua Polis Negara yang terkini."
  },
  {
    id: "pdrm-2",
    questionText: "Siapakah Timbalan Ketua Polis Negara (DIGP)?",
    options: ["Dato' Seri Ayob Khan Mydin Pitchay", "Datuk Seri Mazlan Lazim", "Dato' Sri Azmi Abu Kassim", "Datuk M Kumar"],
    correctOptionIndex: 0,
    explanation: "Dato' Seri Ayob Khan Mydin Pitchay memegang jawatan Timbalan Ketua Polis Negara."
  },
  {
    id: "pdrm-3",
    questionText: "Siapakah Pengarah Jabatan Pengurusan?",
    options: ["Datuk Seri Azmi Abu Kassim", "Dato' Sri Abdul Aziz Abdul Majid", "Datuk Wan Hassan", "Tuan Gilberd Philip"],
    correctOptionIndex: 0,
    explanation: "Datuk Seri Azmi Abu Kassim adalah Pengarah Jabatan Pengurusan."
  },
  {
    id: "pdrm-4",
    questionText: "Siapakah Pengarah Jabatan Siasatan Jenayah (JSJ/CID)?",
    options: ["Datuk M. Kumar", "Datuk Seri Mohd Shuhaily Mohd Zain", "Dato' Hussein Omar Khan", "Datuk Seri Ayob Khan"],
    correctOptionIndex: 0,
    explanation: "Datuk M. Kumar adalah Pengarah JSJ semasa."
  },
  {
    id: "pdrm-5",
    questionText: "Siapakah Pengarah Jabatan Siasatan Jenayah Narkotik (JSJN)?",
    options: ["Datuk Seri Khaw Kok Chin", "Dato' Hussein Omar Khan", "Datuk Ibrahim Darus", "Dato' Hamzah Ahmad"],
    correctOptionIndex: 0,
    explanation: "Datuk Seri Khaw Kok Chin mengetuai JSJN."
  },
  {
    id: "pdrm-6",
    questionText: "Siapakah Pengarah Jabatan Siasatan Jenayah Komersial (JSJK/CCID)?",
    options: ["Datuk Rusdi Mohd Isa", "Datuk Seri Ramli Mohamed Yoosuf", "Datuk M Kumar", "Tuan Gilberd Philip"],
    correctOptionIndex: 0,
    explanation: "Datuk Rusdi Mohd Isa mengetuai JSJK."
  },
  {
    id: "pdrm-7",
    questionText: "Siapakah Pengarah Jabatan KDNKA?",
    options: ["Datuk Seri Mohd Kamarudin Md Din", "Dato' Sri Azmi Abu Kassim", "Datuk Wan Hassan", "Datuk Ibrahim Darus"],
    correctOptionIndex: 0,
    explanation: "Datuk Seri Mohd Kamarudin Md Din adalah Pengarah KDNKA."
  },
  {
    id: "pdrm-8",
    questionText: "Siapakah Pengarah Cawangan Khas (Special Branch)?",
    options: ["Datuk Ahmad Ramdzan Daud", "Tan Sri Mohd Khalid Ismail", "Dato' Rusdi Mohd Isa", "Dato' Hamzah Ahmad"],
    correctOptionIndex: 0,
    explanation: "Datuk Ahmad Ramdzan Daud adalah Pengarah Cawangan Khas (Tan Sri Mohd Khalid Ismail telah dilantik sebagai IGP)."
  },
  {
    id: "pdrm-9",
    questionText: "Siapakah Pengarah Jabatan Siasatan & Penguatkuasaan Trafik (JSPT)?",
    options: ["Datuk Seri Muhammed Hasbullah Ali", "Datuk Seri Mohd Yusri Hassan Basri", "Datuk M Kumar", "Dato' Hussein Omar Khan"],
    correctOptionIndex: 0,
    explanation: "Datuk Seri Muhammed Hasbullah Ali mengetuai JSPT."
  },
  {
    id: "pdrm-10",
    questionText: "Siapakah Pengarah Jabatan Integriti & Pematuhan Standard (JIPS)?",
    options: ["Datuk Hamzah Ahmad", "Datuk Seri Azri Ahmad", "Datuk Wan Hassan", "Datuk Ibrahim Darus"],
    correctOptionIndex: 0,
    explanation: "Datuk Hamzah Ahmad adalah Pengarah JIPS."
  },
  {
    id: "pdrm-11",
    questionText: "Siapakah Pengarah Jabatan Pencegahan Jenayah & Keselamatan Komuniti (JPJKK)?",
    options: ["Datuk Seri Mohd Yusri Hassan Basri", "Datuk Wan Hassan Wan Ahmad", "Dato' Sri Abdul Aziz", "Tuan Gilberd Philip"],
    correctOptionIndex: 0,
    explanation: "Datuk Seri Mohd Yusri Hassan Basri adalah Pengarah JPJKK (Bertukar dari JSPT)."
  },
  {
    id: "pdrm-12",
    questionText: "Siapakah Pengarah Jabatan Logistik & Teknologi?",
    options: ["DCP Gilberd Philip Layang", "Datuk Seri Sahabudin Abd Manan", "Datuk M Kumar", "Dato' Hussein Omar Khan"],
    correctOptionIndex: 0,
    explanation: "DCP Gilberd Philip Layang mengetuai Jabatan Logistik (Bertindak)."
  },

  // Functions & Specific Units
  {
    id: "pdrm-13",
    questionText: "Unit 69 Komando berada di bawah jabatan mana?",
    options: ["KDNKA", "JSJ", "Cawangan Khas", "Logistik"],
    correctOptionIndex: 0,
    explanation: "69 Komando (VAT69) adalah unit elit di bawah KDNKA."
  },
  {
    id: "pdrm-14",
    questionText: "Unit Tindakan Khas (UTK) berada di bawah jabatan mana?",
    options: ["KDNKA", "JSJ", "JSJN", "Pengurusan"],
    correctOptionIndex: 0,
    explanation: "UTK bernaung di bawah KDNKA."
  },
  {
    id: "pdrm-15",
    questionText: "Jabatan manakah yang menyiasat kes bunuh (Seksyen 302)?",
    options: ["JSJ (Jenayah)", "JSJK", "JSPT", "KDNKA"],
    correctOptionIndex: 0,
    explanation: "Jabatan Siasatan Jenayah (JSJ) menyiasat jenayah berat seperti bunuh."
  },
  {
    id: "pdrm-21",
    questionText: "Unit Udara PDRM (PGU) di bawah jabatan?",
    options: ["KDNKA", "Logistik", "Pengurusan", "JSPT"],
    correctOptionIndex: 0,
    explanation: "Unit Udara PDRM adalah unit sokongan operasi di bawah KDNKA."
  },
  {
    id: "pdrm-27",
    questionText: "Apakah motto PDRM?",
    options: ["Polis dan Masyarakat Berpisah Tiada", "Sedia Berkhidmat", "Cepat dan Betul", "Integriti Amalan Kita"],
    correctOptionIndex: 0,
    explanation: "Motto: 'Polis dan Masyarakat Berpisah Tiada'."
  },
  {
    id: "pdrm-28",
    questionText: "Bilakah Hari Polis disambut?",
    options: ["20 Mac", "31 Ogos", "16 September", "1 Januari"],
    correctOptionIndex: 0,
    explanation: "Hari Polis disambut pada 20 Mac setiap tahun."
  },
  {
    id: "pdrm-29",
    questionText: "Bendera PDRM dikenali sebagai?",
    options: ["Sang Saka Biru", "Jalur Gemilang", "Panji Biru", "Sang Saka Merah"],
    correctOptionIndex: 0,
    explanation: "Bendera PDRM digelar Sang Saka Biru."
  },

  // ==========================================
  // ISU SEMASA (Madani, Integrity)
  // ==========================================
  {
    id: "issue-1",
    questionText: "Apakah perbezaan utama antara 'Hadiah' dan 'Suapan' (Rasuah)?",
    options: ["Suapan mengharapkan balasan, Hadiah tidak", "Hadiah mahal, Suapan murah", "Hadiah berbentuk wang, Suapan berbentuk barang", "Tiada beza"],
    correctOptionIndex: 0,
    explanation: "Suapan adalah pemberian yang dibuat dengan niat mengharapkan balasan atau layanan istimewa, manakala hadiah adalah pemberian ikhlas."
  },
  {
    id: "issue-2",
    questionText: "Dalam konsep Malaysia MADANI, apakah yang diwakili oleh huruf 'I'?",
    options: ["Ihsan", "Integriti", "Inovasi", "Ilmu"],
    correctOptionIndex: 0,
    explanation: "Huruf 'I' dalam MADANI mewakili 'Ihsan' (Compassion/Peduli)."
  },
  {
    id: "issue-3",
    questionText: "Berapakah bilangan tonggak utama dalam gagasan Malaysia MADANI?",
    options: ["6 Tonggak", "5 Tonggak", "8 Tonggak", "10 Tonggak"],
    correctOptionIndex: 0,
    explanation: "Terdapat 6 tonggak: keMampanan, kesejAhteraan, Daya cipta, HormAt, KeyakiNan, Ihsan."
  },
  
  // ==========================================
  // KDN & AGENCIES
  // ==========================================
  {
    id: "fed-4",
    questionText: "Siapakah Menteri Dalam Negeri (KDN) semasa (2026)?",
    options: ["Datuk Seri Saifuddin Nasution Ismail", "Hamzah Zainudin", "Hishammuddin Hussein", "Zahid Hamidi"],
    correctOptionIndex: 0,
    explanation: "Datuk Seri Saifuddin Nasution Ismail (Menteri KDN)."
  },
  {
    id: "fed-11",
    questionText: "Manakah antara berikut BUKAN agensi di bawah Kementerian Dalam Negeri (KDN)?",
    options: ["Jabatan Pengangkutan Jalan (JPJ)", "Jabatan Imigresen Malaysia (JIM)", "Agensi Antidadah Kebangsaan (AADK)", "Jabatan Penjara"],
    correctOptionIndex: 0,
    explanation: "JPJ berada di bawah Kementerian Pengangkutan (MOT), bukan KDN."
  },
  {
    id: "fed-12",
    questionText: "Agensi KDN yang bertanggungjawab mengawal keselamatan zon maritim negara ialah?",
    options: ["APMM (Maritim)", "Polis Marin", "Tentera Laut", "Kastam"],
    correctOptionIndex: 0,
    explanation: "Agensi Penguatkuasaan Maritim Malaysia (APMM) adalah agensi utama maritim di bawah KDN."
  },
  {
    id: "fed-13",
    questionText: "Jabatan Pendaftaran Pertubuhan Malaysia (ROS) berfungsi untuk?",
    options: ["Mendaftar NGO dan Parti Politik", "Mendaftar perniagaan", "Mendaftar kelahiran", "Mendaftar tanah"],
    correctOptionIndex: 0,
    explanation: "ROS (Registrar of Societies) menguruskan pendaftaran pertubuhan dan parti politik."
  },


  // ==========================================
  // 5. COURT / MAHKAMAH (Sample)
  // ==========================================
  {
    id: "court-1",
    questionText: "Mahkamah tertinggi di Malaysia ialah?",
    options: ["Mahkamah Persekutuan", "Mahkamah Rayuan", "Mahkamah Tinggi", "Mahkamah Agung"],
    correctOptionIndex: 0,
    explanation: "Mahkamah Persekutuan."
  },
  {
    id: "court-3",
    questionText: "Mahkamah manakah mempunyai kuasa menjatuhkan hukuman mati?",
    options: ["Mahkamah Tinggi", "Mahkamah Sesyen", "Mahkamah Majistret", "Mahkamah Penghulu"],
    correctOptionIndex: 0,
    explanation: "Hanya Mahkamah Tinggi ke atas (Bidang kuasa asal)."
  }
];
