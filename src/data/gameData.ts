import {
  FilterMaterial,
  LeaderboardEntry,
  LevelId,
  LevelMeta,
  MixtureSample,
  PlayerProgress,
  PollutionClue,
  SeparationChallenge,
  VillageScenario,
} from '../types/game';

export const YOUTUBE_VIDEO_URL = 'https://www.youtube.com/watch?v=cMFCGDXiBVs';
export const YOUTUBE_EMBED_URL = 'https://www.youtube.com/embed/cMFCGDXiBVs';

export const BACKDROP_IMAGES = {
  map: '/src/assets/images/tirta_harmoni_map_1797561988475.jpg',
  pollutedRiver: '/src/assets/images/river_polluted_scene_1797561987486.jpg',
  scienceLab: '/src/assets/images/science_lab_scene_1797561989252.jpg',
  cleanFinale: '/src/assets/images/village_clean_finale_1797561988598.jpg',
};

export const LEVEL_LIST: LevelMeta[] = [
  {
    id: 1,
    roleTitle: 'Detektif Air',
    missionTitle: 'Bulir & Sampah Sungai',
    shortDesc: 'Gerakkan Bulir melompat mengambil sampah & limbah cair di sungai sambil menjawab soal!',
    stemFocus: 'Sains & Aksi · Sampah & Limbah Cair',
    badgeName: 'Detektif Sungai',
    accentColor: '#1677B8',
    mapX: 16,
    mapY: 72,
    missionSteps: [
      'Gerakkan Bulir (klik sampah atau pakai tombol Kiri/Lompat/Kanan) untuk mengambil pencemar di sungai.',
      'Jawab pertanyaan tentang sampah Organik, Anorganik, atau contoh Limbah Cair.',
      'Hati-hati! Jawaban salah mengurangi 1 Nyawa ❤️. Jawaban benar memberi Koin Desa!',
    ],
  },
  {
    id: 2,
    roleTitle: 'Ilmuwan Cilik',
    missionTitle: 'Lab Campuran Air',
    shortDesc: 'Aduk bahan ke dalam air lalu pisahkan kotorannya bersama Bulir.',
    stemFocus: 'Sains & Matematika · Campuran Air',
    badgeName: 'Ilmuwan Cilik',
    accentColor: '#55CDBB',
    mapX: 35,
    mapY: 48,
    missionSteps: [
      'Pilih 1 bahan, lalu klik tombol "Campur & Aduk!".',
      'Tentukan apakah bahan itu Tercampur Rata atau Tidak Tercampur Rata.',
      'Setelah 4 bahan selesai, pilih cara memisahkan air kotor di Tahap 2.',
    ],
  },
  {
    id: 3,
    roleTitle: 'Pemburu Bahan',
    missionTitle: 'Cari Bahan Penyaring',
    shortDesc: 'Kumpulkan 5 bahan alam dan hitung uang belanja 100 koin.',
    stemFocus: 'Matematika & Sains · Bahan Alami',
    badgeName: 'Pemburu Bahan',
    accentColor: '#79C96B',
    mapX: 55,
    mapY: 64,
    missionSteps: [
      'Klik 5 bahan alam yang bisa menyaring air (jangan ambil sampah plastik).',
      'Masuk ke Toko Bahan setelah semua bahan terkumpul.',
      'Atur jumlah bahan sesuai resep agar pas 100 Koin Desa.',
    ],
  },
  {
    id: 4,
    roleTitle: 'Insinyur Cilik',
    missionTitle: 'Rakit Penyaring Air',
    shortDesc: 'Tarik bahan penyaring ke dalam botol dari atas ke bawah hingga air jernih.',
    stemFocus: 'Rekayasa & Teknologi · Alat Penyaring',
    badgeName: 'Insinyur Cilik',
    accentColor: '#FFB547',
    mapX: 73,
    mapY: 40,
    missionSteps: [
      'Tarik (geser) bahan dari kanan ke dalam lapisan botol penyaring dari atas ke bawah.',
      'Jika ragu, klik "Lihat Contoh Benar" untuk melihat susunan lapisan aslinya.',
      'Klik "Uji Penyaring!" untuk melihat air keruh disaring menjadi jernih.',
    ],
  },
  {
    id: 5,
    roleTitle: 'Penjaga Air',
    missionTitle: 'Selamatkan Desa Kita',
    shortDesc: 'Bantu Bulir melompat menangkap sampah di sungai dan bantu warga desa!',
    stemFocus: 'Aksi Lingkungan · Jaga Air Bersih',
    badgeName: 'Penjaga Air Sejati',
    accentColor: '#1677B8',
    mapX: 88,
    mapY: 62,
    missionSteps: [
      'Gerakkan & lompatkan Bulir untuk menangkap 8 sampah (Organik, Anorganik, B3) & jawab soal sikap!',
      'Jangan menabrak atau mengambil ikan yang berenang di sungai!',
      'Bantu 3 warga memilih cara terbaik menjaga kebersihan sungai.',
    ],
  },
];

export const DEFAULT_LEADERBOARD: LeaderboardEntry[] = [
  { id: 'c1', name: 'Rani (Kelas 5A)', score: 940, stars: 14 },
  { id: 'c2', name: 'Bagas (Kelas 5B)', score: 820, stars: 12 },
  { id: 'c3', name: 'Sinta (Kelas 5A)', score: 690, stars: 10 },
  { id: 'c4', name: 'Dito (Kelas 5C)', score: 510, stars: 8 },
];

export const INITIAL_PROGRESS: PlayerProgress = {
  playerName: 'Petualang Cilik',
  totalScore: 0,
  coins: 40,
  lives: 3,
  maxLives: 3,
  soundEnabled: true,
  mysterySolved: false,
  coopContributed: 40,
  bulirCrownUnlocked: false,
  levels: {
    1: { completed: false, stars: 0, bestScore: 0 },
    2: { completed: false, stars: 0, bestScore: 0 },
    3: { completed: false, stars: 0, bestScore: 0 },
    4: { completed: false, stars: 0, bestScore: 0 },
    5: { completed: false, stars: 0, bestScore: 0 },
  },
  unlockedKnowledge: [1],
  leaderboard: DEFAULT_LEADERBOARD,
};

export const LIQUID_WASTE_EXAMPLES = [
  {
    name: 'Air Bekas Sabun & Deterjen',
    impact: 'Membuat air berbusa, licin, dan mengurangi oksigen untuk ikan.',
  },
  {
    name: 'Limbah Pewarna & Pabrik',
    impact: 'Mengubah warna air menjadi gelap dan beracun bagi makhluk air.',
  },
  {
    name: 'Minyak Goreng Bekas (Jelantah)',
    impact: 'Mengapung di atas air dan menghalangi cahaya matahari masuk ke sungai.',
  },
];

export const POLLUTION_CLUES: PollutionClue[] = [
  {
    id: 'plastic',
    name: 'Botol & Sampah Plastik',
    category: 'Sampah Anorganik',
    x: 18,
    y: 66,
    dirtyPercent: 40,
    waterCondition: 'Aliran Terhambat',
    odor: 'Apek',
    scienceFact: 'Botol plastik adalah Sampah Anorganik karena sangat sulit membusuk dan menyumbat sungai.',
    bulirTip: 'Benda plastik tidak bisa terurai oleh tanah dan air. Itu termasuk Sampah Anorganik!',
    quizQuestion: 'Bulir mengambil Botol Plastik di sungai! Termasuk jenis sampah apakah benda ini?',
    quizOptions: ['Sampah Organik (mudah busuk)', 'Sampah Anorganik (sulit terurai)', 'Limbah Cair'],
    correctOptionIndex: 1,
  },
  {
    id: 'detergent',
    name: 'Busa Sabun Cucian',
    category: 'Limbah Cair',
    x: 37,
    y: 58,
    dirtyPercent: 68,
    waterCondition: 'Berbusa & Licin',
    odor: 'Wangi Sabun Tajam',
    scienceFact: 'Air sabun cucian adalah contoh Limbah Cair yang membuat ikan susah bernapas.',
    bulirTip: 'Sabun cair, air cucian, dan deterjen adalah contoh Limbah Cair rumah tangga!',
    quizQuestion: 'Bulir menemukan Busa Sabun Cucian! Manakah yang juga merupakan contoh Limbah Cair?',
    quizOptions: ['Minyak goreng bekas & limbah pewarna', 'Daun kering & ranting pohon', 'Botol kaca & kaleng bekas'],
    correctOptionIndex: 0,
  },
  {
    id: 'factory',
    name: 'Air Limbah Pewarna',
    category: 'Limbah Cair',
    x: 54,
    y: 44,
    dirtyPercent: 86,
    waterCondition: 'Berubah Warna Gelap',
    odor: 'Menyengat',
    scienceFact: 'Air limbah pewarna adalah contoh Limbah Cair berbahaya yang meracuni tumbuhan dan ikan.',
    bulirTip: 'Limbah cair berwarna berasal dari cairan sisa pewarnaan atau kegiatan pabrik.',
    quizQuestion: 'Bulir melihat Air Limbah Pewarna mengalir ke sungai! Apa akibat Limbah Cair ini?',
    quizOptions: ['Membuat air makin jernih', 'Air berubah warna, bau menyengat, dan beracun bagi ikan', 'Menjadi makanan ikan sungai'],
    correctOptionIndex: 1,
  },
  {
    id: 'mud',
    name: 'Lumpur Tanah Cokelat',
    category: 'Endapan Lumpur',
    x: 72,
    y: 66,
    dirtyPercent: 90,
    waterCondition: 'Sangat Keruh',
    odor: 'Bau Tanah Basah',
    scienceFact: 'Tanah yang hanyut saat hujan membuat air keruh kecokelatan (Endapan Lumpur).',
    bulirTip: 'Bagaimana sikap kita supaya tanah tidak longsor ke sungai saat hujan? Tanam pohon!',
    quizQuestion: 'Bulir menemukan Lumpur Tanah! Bagaimana sikap kita agar tepi sungai tidak mudah longsor?',
    quizOptions: ['Menebang semua pohon di tepi sungai', 'Menanam pohon & rumput di pinggir sungai', 'Membuang plastik ke lumpur'],
    correctOptionIndex: 1,
  },
  {
    id: 'organic',
    name: 'Sisa Makanan & Daun Busuk',
    category: 'Sampah Organik',
    x: 86,
    y: 55,
    dirtyPercent: 55,
    waterCondition: 'Banyak Kuman',
    odor: 'Bau Busuk',
    scienceFact: 'Sisa makanan dan daun adalah Sampah Organik yang mudah membusuk dan bisa dijadikan kompos.',
    bulirTip: 'Sisa buah, sayur, dan daun berasal dari alam sehingga disebut Sampah Organik.',
    quizQuestion: 'Bulir mengambil Sisa Makanan & Daun Busuk! Sebaiknya sampah organik ini diapakan?',
    quizOptions: ['Dibuang kembali ke sungai', 'Diolah menjadi pupuk kompos di darat', 'Dibakar di atas air'],
    correctOptionIndex: 1,
  },
];

export const MYSTERY_RIDDLE = {
  title: 'Teka-Teki Misteri Surat Desa',
  clue: 'Aku berbentuk cair, bukan benda padat. Aku berasal dari air bekas mencuci baju, minyak goreng bekas, atau pewarna pabrik yang dibuang ke sungai. Apakah aku?',
  options: [
    'Sampah Organik',
    'Limbah Cair',
    'Batu Kerikil',
  ],
  correctIndex: 1,
  rewardCoins: 40,
  rewardScore: 80,
  explanation: 'Benar! Limbah Cair seperti air sabun cucian, minyak jelantah, dan pewarna pabrik harus disaring dulu agar tidak merusak sungai.',
};

export const MIXTURE_SAMPLES: MixtureSample[] = [
  {
    id: 'salt',
    name: 'Garam Dapur',
    substance: '1 sendok Garam',
    color: 'rgba(105, 201, 240, 0.42)',
    particleColor: '#ffffff',
    behavior: 'dissolve',
    mixtureType: 'Tercampur Rata',
    clarityAfter: 96,
    observation: 'Garam hilang larut dalam air! Air tetap jernih dan tidak ada endapan.',
  },
  {
    id: 'sand',
    name: 'Pasir Sungai',
    substance: '1 sendok Pasir',
    color: 'rgba(196, 164, 120, 0.58)',
    particleColor: '#9c7342',
    behavior: 'sink',
    mixtureType: 'Tidak Tercampur Rata',
    clarityAfter: 48,
    observation: 'Pasir tidak mau larut dan jatuh mengendap di dasar gelas.',
  },
  {
    id: 'oil',
    name: 'Minyak Goreng',
    substance: '1 sendok Minyak',
    color: 'rgba(255, 208, 71, 0.5)',
    particleColor: '#f5b82e',
    behavior: 'float',
    mixtureType: 'Tidak Tercampur Rata',
    clarityAfter: 55,
    observation: 'Minyak tidak menyatu dengan air dan mengapung di bagian atas!',
  },
  {
    id: 'clay',
    name: 'Bubuk Tanah',
    substance: '1 sendok Tanah',
    color: 'rgba(143, 98, 63, 0.72)',
    particleColor: '#784e2d',
    behavior: 'cloudy',
    mixtureType: 'Tidak Tercampur Rata',
    clarityAfter: 25,
    observation: 'Air langsung keruh cokelat karena butiran tanah melayang di air.',
  },
];

export const SEPARATION_CHALLENGES: SeparationChallenge[] = [
  {
    id: 'sep1',
    title: 'Air Sungai + Daun & Kerikil',
    mixtureDesc: 'Di dalam air ada potongan daun dan kerikil yang cukup besar.',
    correctMethod: 'Disaring',
    beforeDirty: 78,
    afterDirty: 18,
    explanation: 'Dengan disaring, daun dan kerikil tertahan di saringan sehingga air lebih bersih.',
  },
  {
    id: 'sep2',
    title: 'Air Keruh + Lumpur Berat',
    mixtureDesc: 'Lumpur berat mengapung di dalam gelas kaca berisi air.',
    correctMethod: 'Diendapkan',
    beforeDirty: 88,
    afterDirty: 30,
    explanation: 'Jika didiamkan sebentar, lumpur yang berat akan turun mengendap ke dasar.',
  },
  {
    id: 'sep3',
    title: 'Air + Garam Larut',
    mixtureDesc: 'Garam sudah larut menyatu dengan air dan tidak bisa disaring.',
    correctMethod: 'Diuapkan',
    beforeDirty: 20,
    afterDirty: 2,
    explanation: 'Dengan dipanaskan, air menguap dan garam tertinggal di wadah.',
  },
];

export const FILTER_MATERIALS: FilterMaterial[] = [
  {
    id: 'batu',
    name: 'Batu Besar',
    role: 'Menahan dedaunan dan sampah anorganik di bagian atas',
    cost: 10,
    requiredQty: 1,
    optimalLayerFromTop: 1,
    color: '#8D99AE',
    textureDesc: 'Ukuran paling besar & kasar',
  },
  {
    id: 'kerikil',
    name: 'Kerikil',
    role: 'Menyaring kotoran ukuran sedang',
    cost: 10,
    requiredQty: 2,
    optimalLayerFromTop: 2,
    color: '#B59E88',
    textureDesc: 'Batu kecil berlubang sedang',
  },
  {
    id: 'pasir',
    name: 'Pasir Halus',
    role: 'Menahan lumpur dan kotoran kecil',
    cost: 10,
    requiredQty: 2,
    optimalLayerFromTop: 3,
    color: '#F3D299',
    textureDesc: 'Butiran halus dan rapat',
  },
  {
    id: 'arang',
    name: 'Arang Batok',
    role: 'Menghilangkan bau tidak sedap dan warna keruh',
    cost: 15,
    requiredQty: 2,
    optimalLayerFromTop: 4,
    color: '#2B303A',
    textureDesc: 'Penyerap bau dan warna',
  },
  {
    id: 'kapas',
    name: 'Kapas & Kain',
    role: 'Penahan paling bawah agar pasir tidak ikut keluar',
    cost: 10,
    requiredQty: 2,
    optimalLayerFromTop: 5,
    color: '#FFFFFF',
    textureDesc: 'Serat paling lembut & rapat',
  },
];

export const DECOY_ITEMS = [
  {
    id: 'decoy_plastic',
    name: 'Plastik Kresek',
    reason: 'Plastik tidak tembus air! Air malah mampet jika memakai plastik.',
  },
  {
    id: 'decoy_soap',
    name: 'Spons Sabun',
    reason: 'Spons berbusa justru membuat air makin kotor oleh sabun!',
  },
  {
    id: 'decoy_candy',
    name: 'Bungkus Permen',
    reason: 'Bungkus permen adalah sampah anorganik, bukan bahan penyaring air.',
  },
];

export const VILLAGE_SCENARIOS: VillageScenario[] = [
  {
    id: 'sc1',
    citizenName: 'Ibu Sari',
    problem: 'Air cucian baju yang berbusa (Limbah Cair) sering langsung dibuang ke sungai. Sebaiknya bagaimana?',
    options: [
      {
        id: 'a',
        label: 'Buang ke bak saringan kerikil agar busa tidak masuk sungai',
        isBest: true,
        impactPoints: 35,
        feedback: 'Pintar! Saringan kerikil menahan busa sabun sehingga sungai tetap sehat.',
      },
      {
        id: 'b',
        label: 'Tetap dibuang ke sungai asal sedikit-sedikit',
        isBest: false,
        impactPoints: 10,
        feedback: 'Wah, lama-lama busa sabun tetap menumpuk dan mencemari ikan!',
      },
    ],
  },
  {
    id: 'sc2',
    citizenName: 'Pak Budi',
    problem: 'Saat hujan deras, tanah di kebun tepi sungai sering terbawa air hingga sungai keruh.',
    options: [
      {
        id: 'a',
        label: 'Menanam rumput dan pohon di pinggir sungai untuk menahan tanah',
        isBest: true,
        impactPoints: 35,
        feedback: 'Benar sekali! Akar tanaman menahan tanah supaya tidak hanyut ke sungai.',
      },
      {
        id: 'b',
        label: 'Mencabut semua rumput di pinggir sungai',
        isBest: false,
        impactPoints: 10,
        feedback: 'Jika tidak ada rumput, tanah makin mudah longsor ke dalam sungai.',
      },
    ],
  },
  {
    id: 'sc3',
    citizenName: 'Anak-Anak Desa',
    problem: 'Banyak botol plastik bekas minuman tertinggal di dekat jembatan sungai.',
    options: [
      {
        id: 'a',
        label: 'Sediakan tempat sampah terpilah (Organik, Anorganik, B3) dan bawa botol minum sendiri',
        isBest: true,
        impactPoints: 30,
        feedback: 'Keren! Memilah sampah dan membawa botol isi ulang menjaga kebersihan sungai!',
      },
      {
        id: 'b',
        label: 'Kumpulkan plastik lalu dibakar di pinggir sungai',
        isBest: false,
        impactPoints: 10,
        feedback: 'Membakar plastik menghasilkan asap beracun yang berbahaya!',
      },
    ],
  },
];

export const KNOWLEDGE_CARDS = [
  {
    levelId: 1 as LevelId,
    title: 'Macam Sampah & Contoh Limbah Cair',
    summary:
      'Sampah dibagi menjadi Organik (sisa sayur/daun), Anorganik (plastik/kaleng), dan B3 (baterai/racun). Contoh Limbah Cair adalah air sabun cucian, minyak goreng bekas, dan air pewarna pabrik.',
    keyFact: 'Ciri air bersih: jernih (tidak keruh), tidak berbau, dan tidak berasa.',
  },
  {
    levelId: 2 as LevelId,
    title: 'Campuran Air & Cara Memisahkannya',
    summary: 'Ada bahan yang larut rata seperti garam, dan ada yang tidak larut seperti pasir atau minyak.',
    keyFact: 'Kotoran air bisa dipisahkan dengan cara disaring, diendapkan, atau diuapkan.',
  },
  {
    levelId: 3 as LevelId,
    title: 'Bahan Alami Penyaring Air',
    summary: 'Batu besar, kerikil, pasir halus, arang batok, dan kapas punya tugas masing-masing saat menyaring.',
    keyFact: 'Arang batok sangat bagus untuk menghilangkan bau dan warna keruh pada air.',
  },
  {
    levelId: 4 as LevelId,
    title: 'Urutan Alat Penyaring Air',
    summary: 'Bahan penyaring harus disusun berurutan dari yang paling kasar di atas sampai paling halus di bawah.',
    keyFact: 'Kapas diletakkan paling bawah agar pasir dan arang tidak ikut keluar bersama air bersih.',
  },
  {
    levelId: 5 as LevelId,
    title: 'Sikap Menjaga Sungai Tetap Bersih',
    summary: 'Buang dan pilah sampah pada tempatnya, tidak membuang limbah cair ke sungai, dan menanam pohon di tepi sungai.',
    keyFact: 'Menjaga air bersih adalah tugas kita bersama setiap hari!',
  },
];
