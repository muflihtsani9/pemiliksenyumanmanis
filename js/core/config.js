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
      date: "(FIRST BEGINNING)",
      title: "Awal Pertemuan",
      quote: "Kamu inget nggak dulu kita ketemu di mana? Kamu tau kan dulu banyak yang deketin aku? Kamu tau dulu aku cuma jadi jembatan kamu sama kak Eca. Kamu juga pernah kena masalah gara gara aku, maaf untuk yang ini ya sayangku cintaku manisku.",
      icon: "✦",
    },
    {
      date: "(THE EFFORT)",
      title: "Chatting & Hp Rusak",
      quote: "Tiba tiba aja kita terus chatting, hmm kita chatting terus karena hp kamu speaker nya rusak, terus tiba2 kamu hilang 1 hari dan masih ingatkah kamu, kamu suruh sepupu kamu bilang ke aku kalo hp kamu rusak, terus abis hilang sehari ehh tiba tiba kamu chat di Instagram, dan kamu effort banget pinjem hp temen kamu, bahkan hp mamah pun di pake supaya bisa ngehubungin aku, dan akhirnya kamu kerja dan kamu beli hp baru pake uang mama dulu baru kamu ganti.",
      icon: "◈",
    },
    {
      date: "(ATTENTION)",
      title: "Kabar Darimu",
      quote: "Kamu masih inget nggak kamu selalu ngabarin aku, di motor pun kamu ngabarin, sejujurnya aku nggak pernah di kabarin sedetail itu, jadi aku agak risih sedikit, tapi semakin ke sini semakin aku tau kamu treat aku kayak anak kecil, jadi anak yang terus ketergantungan dengan kamu, kamu buat aku candu sama senyum kamu, suara kamu, tawa kamu, tiap hari tiada jam, menit, detik tanpa telpon.",
      icon: "✧",
    },
    {
      date: "(TOGETHERNESS)",
      title: "Selalu Bersama",
      quote: "Kamu inget nggak kamu selalu bilang muka mana muka, aku suka kamu semua yang ada di kamu, aku seneng bisa nemenin kamu dari belum kerja tetap sampai kamu kerja tetap, aku mau terus di samping kamu, menggenggam tangan kamu dengan erat.",
      icon: "★",
    },
    {
      date: "(RIGHT NOW)",
      title: "7 Bulan Bersamamu",
      quote: "Nggak di sangka ya kita udah 7 bulan, bukan waktu yang lama juga bukan waktu yg singkat, tapi 7 bulan ini sangat berarti buat akuu sayang, cintaku, duniaku, aku sayang banget sama kamu, kamu jangan pernah bersedih yaa, aku bakal selalu ada buat kamu, aku akan selalu mendukung kamu, kalo perlu bantuan tinggal bilang aku, aku rumahmu, tempat kamu pulang, aku udah pilih kamu jadi aku siap untuk segala konsekuensinya.",
      icon: "◉",
    },
    {
      date: "(FOREVER)",
      title: "Terima Kasih Sayang",
      quote: "Sayangg makasih udah selalu ngerti aku, aku juga lagi belajar untuk ngertiin kamu, kamu yang sabar yaa sama aku. Sayangg ku, pacarku yang paling maniss, aku harap kita akan terus bersama selamanya, aku tau kamu nggak suka typingan panjang lebar tapi susah jika ingin mempersingkat cerita kitaa, aku cuma mau bilang aku sayang dan cinta kamu selamanya.",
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
