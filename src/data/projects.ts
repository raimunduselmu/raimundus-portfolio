import type { ProjectItem } from '../types/portfolio';

export const projectsData: ProjectItem[] = [
  {
    id: 'logistics-supply-chain',
    title: 'Logistics Supply Chain Dashboard',
    category: 'Data Science',
    period: 'Des 2026',
    summary:
      'Dashboard analitik rantai pasok global untuk mengeksplorasi 15.549 transaksi lintas 151 negara, lengkap dengan metrik pengiriman dan performa regional.',
    highlights: [
      'Pembersihan dan eksplorasi data menggunakan Python sebelum visualisasi.',
      'Penyusunan dashboard interaktif lintas platform di Looker Studio dan Tableau.',
      'Visualisasi KPI utama untuk memudahkan identifikasi bottleneck logistik.',
    ],
    techStack: ['Python', 'Looker Studio', 'Tableau'],
    repoUrl: 'https://github.com/raimunduselmu',
    image: '/images/projects/logistics-dashboard.png',
  },
  {
    id: 'kmk-uns-app',
    title: 'Sistem Informasi Manajemen KMK UNS',
    category: 'Web Dev ',
    period: 'Des 2026',
    summary:
      'Aplikasi web manajemen organisasi terpadu untuk Rekayasa Sistem Informasi dengan kontrol akses berbasis peran (Admin, PHT, Pengurus, Umat, Tamu).',
    highlights: [
      'Frontend responsif dengan React, Vite, dan Tailwind CSS.',
      'Backend REST API menggunakan Node.js, Express, TypeScript, dan Drizzle ORM.',
      'Database SQL Server serta deployment di Vercel dan MonsterASP.',
    ],
    techStack: ['React', 'Vite', 'TypeScript', 'Node.js', 'SQL Server'],
    repoUrl: 'https://github.com/raimunduselmu',
    image: '/images/projects/kmk-uns-app.png',
  },
  {
    id: 'earthquake-analytics',
    title: 'Earthquake Analytics Dashboard',
    category: 'Data Science',
    period: 'Nov 2026',
    summary:
      'Dashboard interaktif multi-halaman di Google Looker Studio untuk memetakan dan menganalisis data historis gempa bumi dari dataset USGS Kaggle.',
    highlights: [
      'Pemetaan sebaran geografis gempa dan distribusi magnitudo.',
      'Filter dinamis berdasarkan periode waktu, kedalaman, dan wilayah.',
      'Fokus pada penyajian visual yang ringkas dan mudah dibaca.',
    ],
    techStack: ['Looker Studio', 'Data Visualization', 'Kaggle'],
    repoUrl: 'https://github.com/raimunduselmu',
    image: '/images/projects/earthquake-dashboard.png',
  },
  {
    id: 'water-ml-study',
    title: 'Water Potability & Label Noise ML Study',
    category: 'Data Science',
    period: 'Nov 2026',
    summary:
      'Studi eksperimen machine learning yang membandingkan performa beberapa algoritma klasifikasi pada kualitas air minum dan skenario label noise (0%–40%).',
    highlights: [
      'Evaluasi Decision Tree, Random Forest, dan K-Nearest Neighbors untuk potabilitas air.',
      'Analisis ketahanan Logistic Regression, MLP, Random Forest, dan HistGradientBoosting terhadap noise label.',
      'Eksplorasi preprocessing dengan fit/transform yang tepat untuk mencegah data leakage.',
    ],
    techStack: ['Python', 'Scikit-learn', 'Pandas', 'Machine Learning'],
    repoUrl: 'https://github.com/raimunduselmu',
    image: '/images/projects/water-ml-study.png',
  },
  {
    id: 'monte-carlo-portfolio',
    title: 'Monte Carlo Stock Portfolio & Efficient Frontier',
    category: 'Data Science',
    period: 'Agu 2026',
    summary:
      'Analisis optimasi portofolio saham menggunakan simulasi Monte Carlo untuk memetakan Efficient Frontier dan kombinasi risk-return optimal.',
    highlights: [
      'Simulasi ribuan bobot portofolio untuk mencari rasio Sharpe terbaik.',
      'Visualisasi kurva Efficient Frontier secara interaktif.',
      'Dipublikasikan sebagai dokumentasi portofolio di GitHub Pages.',
    ],
    techStack: ['Python', 'Statistics', 'GitHub Pages'],
    demoUrl: 'https://raimunduselmu.github.io',
    repoUrl: 'https://github.com/raimunduselmu',
    image: '/images/projects/monte-carlo-portfolio.png',
  },
  {
    id: 'jebres-kos-nav',
    title: 'Navigasi & Rekomendasi Kos Area Jebres Raya',
    category: 'Web Dev ',
    period: 'Jun 2026',
    summary:
      'Aplikasi struktur data & algoritma berbasis Java yang memetakan jalan dan kawasan sekitar kampus UNS untuk pencarian rute terpendek dan rekomendasi kos.',
    highlights: [
      'Implementasi Graph, algoritma Dijkstra, Disjoint Set, Sorting, dan Traveling Salesperson.',
      'Pemodelan area sekitar UNS seperti Gerbel, FK, FISIP, FKIP, FEB, FT, FP, dan FMIPA.',
      'Perhitungan rute efisien antar titik lokasi kos dan fakultas.',
    ],
    techStack: ['Java', 'Graph', 'Dijkstra', 'Algorithms'],
    repoUrl: 'https://github.com/raimunduselmu',
    image: '/images/projects/jebres-kos-nav.png',
  },
  {
    id: 'esp32-gc9a01a',
    title: 'ESP32-C3 Super Mini & GC9A01A Display',
    category: 'Hardware',
    period: 'Sep 2026',
    summary:
      'Eksperimen sistem tertanam (embedded) menghubungkan mikrokontroler ESP32-C3 Super Mini dengan layar TFT bulat GC9A01A.',
    highlights: [
      'Pemrograman antarmuka grafis menggunakan Arduino C++.',
      'Integrasi library Adafruit_GFX dan Adafruit_GC9A01A.',
      'Eksplorasi tampilan visual ringkas untuk proyek IoT dan mini-dashboard.',
    ],
    techStack: ['ESP32-C3', 'Arduino C++', 'Adafruit GFX'],
    repoUrl: 'https://github.com/raimunduselmu',
    image: '/images/projects/esp32-gc9a01a.png',
  },
];
