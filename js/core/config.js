/**
 * BUCIN — Cinematic Love Experience
 * Core Configuration System
 */

const CONFIG = {
  version: '2.0.0',
  debug: false,

  // ─── TIMING ───────────────────────────────────────────────────────
  timing: {
    preloaderMin: 2800,
    fadeIn: 1200,
    sectionTransition: 800,
    hoverDelay: 60,
    scrollThrottle: 16,
  },

  // ─── EASING ───────────────────────────────────────────────────────
  easing: {
    cinematic:   'power4.inOut',
    soft:        'power2.out',
    elastic:     'elastic.out(1, 0.4)',
    bounce:      'back.out(1.7)',
    silk:        'expo.out',
    brutal:      'power4.out',
    romantic:    'sine.inOut',
  },

  // ─── PARTICLES ────────────────────────────────────────────────────
  particles: {
    desktop: { count: 180, speed: 0.28, size: [0.8, 2.4] },
    tablet:  { count: 90,  speed: 0.22, size: [0.6, 1.8] },
    mobile:  { count: 45,  speed: 0.16, size: [0.5, 1.4] },
  },

  // ─── THREE.JS ─────────────────────────────────────────────────────
  three: {
    fov: 75,
    near: 0.1,
    far: 1000,
    cameraZ: 5,
    orbs: {
      desktop: 12,
      mobile: 6,
    },
    mouseInfluence: 0.035,
    scrollInfluence: 0.001,
  },

  // ─── BREAKPOINTS ──────────────────────────────────────────────────
  breakpoints: {
    mobile: 640,
    tablet: 1024,
    desktop: 1440,
  },

  // ─── PERFORMANCE ──────────────────────────────────────────────────
  performance: {
    fpsTarget: 60,
    fpsLow: 30,
    adaptiveQuality: true,
    maxDegradationLevel: 3,
  },

  // ─── QUOTES ───────────────────────────────────────────────────────
  loadingQuotes: [
    "Every universe has a center of gravity...",
    "Some people are written in the stars.",
    "Love is the only geometry that curves time.",
    "You are the frequency I was always searching for.",
    "Before you, I was just noise. After you, I became music.",
    "There are infinite parallel universes. In all of them — you.",
  ],

  // ─── LOVE STORY DATA ──────────────────────────────────────────────
  timeline: [
    {
      date: "(THE BEGINNING)",
      title: "The Beginning",
      quote: "Kamu tau banyak yang mendekati aku tapi ntah kenapa kamu yg berani maju paling depan, kamu datang hanya membawa sebuah senyum di wajah dan sebuah lelucon sampai pada akhirnya aku tertarik dengan semua itu",
      icon: "✦",
    },
    {
      date: "(FIRST WORD)",
      title: "PESAN YANG MENGUBAH SEGALANYA",
      quote: "Tidak semua pertemuan dimulai dengan tatapan. Ada yang dimulai dengan beberapa kata di layar, lalu tumbuh menjadi alasan untuk tersenyum setiap hari. Pesan itu tampak sederhana. Namun dari sanalah semuanya bermula. Sebuah sapaan yang kemudian berubah menjadi kebiasaan, sebuah kebiasaan yang berubah menjadi rasa, dan sebuah rasa yang akhirnya mengubah segalanya.",
      icon: "◈",
    },
    {
      date: "(FIRST VOICE)",
      title: "Suara pertama saat aku mendengarmu!!!",
      quote: "Awalnya Kita cuma VC kann?? Aku tidak tau sejak kapan tawamu mampu membuat arah baru di kehidupanku. Kamu masuk ke alur kehidupan ku Sayang kamu masih inget nggak, saat aku manggil kamu sayang, diantara banyaknya orang yg menawarkan obat, kamulah yg paling menarik perhatian, seperti ada keyakinan di balik senyuman indah mu",
      icon: "◉",
    },
    {
      date: "(FIRST MEETING)",
      title: "Pertemuan Pertama",
      quote: "kamu inget nggak, pertama kali kita ketemu, aku sombong ya awalnya, tapi dengan semua kegigihanmu, akhirnya kamu bisa mematahkan egoku",
      icon: "✧",
    },
    {
      date: "(RIGHT NOW)",
      title: "Hari-hari Bersamamu",
      quote: "Setiap hari setelah kita sama sama, pacaran sama kamu berbeda, sangat berbeda, dulu aku pacaran tidak di ajarkan sleep call, dulu aku pacaran cuma monoton saja, dewasa dan berlandaskan kepercayaan dan batasan tapi sama kamu, kamu ngajarin aku di manja, di perlakukan seperti anak kecil, kamu first experience aku, mulai dari mencicipi manisnya pacaran",
      icon: "♡",
    },
  ],

  // ─── GALLERY CAPTIONS ─────────────────────────────────────────────
  //
  // CARA TAMBAH FOTO:
  //   1. Taruh file foto di folder:  assets/images/
  //   2. Isi field "img" dengan path-nya, contoh:
  //        img: 'assets/images/foto1.jpg'
  //   3. Kalau "img" dikosongkan (''), kartu tampil sebagai gradient placeholder
  //
  // Rasio foto ideal: 3:4 (portrait) — misal 600x800px atau 900x1200px
  //
  gallery: [
    { img: '', caption: "The way you look when you're not looking.", tag: "candid"   },
    { img: '', caption: "Late nights that turned into mornings.",     tag: "always"  },
    { img: '', caption: "Your laugh is genuinely a personality.",     tag: "chaos"   },
    { img: '', caption: "I memorized every version of you.",          tag: "favorite"},
    { img: '', caption: "Soft hours, golden light, you.",             tag: "ours"    },
    { img: '', caption: "The version of me that exists near you.",    tag: "best self"},
  ],
};

// Freeze to prevent accidental mutations
Object.freeze(CONFIG);
Object.freeze(CONFIG.timing);
Object.freeze(CONFIG.easing);
Object.freeze(CONFIG.particles);
Object.freeze(CONFIG.three);
Object.freeze(CONFIG.breakpoints);
Object.freeze(CONFIG.performance);

window.CONFIG = CONFIG;
