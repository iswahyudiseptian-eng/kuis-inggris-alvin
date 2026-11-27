(function (global) {
  'use strict';

  var PACKAGES = [
    {
      id: 'all',
      title: 'Bahasa Inggris Lengkap',
      subtitle: 'Semua Topik Kelas 1 SD',
      icon: '📚',
      countLabel: '30 Soal',
      accent: '#0284c7',
      bg: '#e0f2fe',
      isAll: true
    },
    {
      id: 'greetings',
      title: 'Greetings',
      subtitle: 'Sapaan & Salam',
      icon: '👋',
      countLabel: '5 Soal',
      accent: '#ea580c',
      bg: '#ffedd5'
    },
    {
      id: 'numbers',
      title: 'Numbers 1–10',
      subtitle: 'Berhitung Angka',
      icon: '🔢',
      countLabel: '5 Soal',
      accent: '#2563eb',
      bg: '#dbeafe'
    },
    {
      id: 'colors',
      title: 'Colors',
      subtitle: 'Mengenal Warna',
      icon: '🎨',
      countLabel: '5 Soal',
      accent: '#9333ea',
      bg: '#f3e8ff'
    },
    {
      id: 'animals',
      title: 'Animals',
      subtitle: 'Nama Hewan',
      icon: '🐾',
      countLabel: '5 Soal',
      accent: '#16a34a',
      bg: '#dcfce7'
    },
    {
      id: 'fruits',
      title: 'Fruits & Food',
      subtitle: 'Buah & Makanan',
      icon: '🍎',
      countLabel: '5 Soal',
      accent: '#dc2626',
      bg: '#fee2e2'
    },
    {
      id: 'body_family',
      title: 'Body & Family',
      subtitle: 'Tubuh & Keluarga',
      icon: '👨‍👩‍👧',
      countLabel: '5 Soal',
      accent: '#d97706',
      bg: '#fef3c7'
    }
  ];

  var QUESTIONS = [
    // ==================== GREETINGS (1 - 5) ====================
    {
      id: 1,
      topic: 'greetings',
      topicBadge: '👋 Greetings (Sapaan)',
      questionText: 'Saat bertemu teman baru di sekolah, sapaan bahasa Inggris yang ramah adalah...',
      narration: [
        { lang: 'id-ID', text: 'Saat bertemu teman baru di sekolah, sapaan bahasa Inggris yang ramah adalah?' }
      ],
      options: [
        { letter: 'A', text: 'Hello!', speech: 'Hello!', lang: 'en-US' },
        { letter: 'B', text: 'Good night', speech: 'Good night', lang: 'en-US' },
        { letter: 'C', text: 'Goodbye', speech: 'Goodbye', lang: 'en-US' }
      ],
      answerIndex: 0,
      explanation: 'Hello artinya Halo, digunakan saat kita menyapa teman yang baru bertemu.',
      explanationNarration: [
        { lang: 'en-US', text: 'Hello!' },
        { lang: 'id-ID', text: 'artinya Halo, digunakan saat kita menyapa teman yang baru bertemu.' }
      ]
    },
    {
      id: 2,
      topic: 'greetings',
      topicBadge: '👋 Greetings (Sapaan)',
      questionText: 'Matahari baru terbit di pagi hari. Untuk mengucapkan "Selamat pagi", kita berkata...',
      narration: [
        { lang: 'id-ID', text: 'Matahari baru terbit di pagi hari. Untuk mengucapkan selamat pagi, kita berkata?' }
      ],
      options: [
        { letter: 'A', text: 'Good night', speech: 'Good night', lang: 'en-US' },
        { letter: 'B', text: 'Good morning', speech: 'Good morning', lang: 'en-US' },
        { letter: 'C', text: 'Thank you', speech: 'Thank you', lang: 'en-US' }
      ],
      answerIndex: 1,
      explanation: 'Good morning artinya Selamat pagi.',
      explanationNarration: [
        { lang: 'en-US', text: 'Good morning' },
        { lang: 'id-ID', text: 'artinya Selamat pagi.' }
      ]
    },
    {
      id: 3,
      topic: 'greetings',
      topicBadge: '👋 Greetings (Sapaan)',
      questionText: 'Sebelum tidur malam bersama ayah dan bunda, kita mengucapkan...',
      narration: [
        { lang: 'id-ID', text: 'Sebelum tidur malam bersama ayah dan bunda, kita mengucapkan?' }
      ],
      options: [
        { letter: 'A', text: 'Good morning', speech: 'Good morning', lang: 'en-US' },
        { letter: 'B', text: 'How are you', speech: 'How are you', lang: 'en-US' },
        { letter: 'C', text: 'Good night', speech: 'Good night', lang: 'en-US' }
      ],
      answerIndex: 2,
      explanation: 'Good night artinya Selamat malam atau selamat tidur.',
      explanationNarration: [
        { lang: 'en-US', text: 'Good night' },
        { lang: 'id-ID', text: 'artinya selamat tidur di malam hari.' }
      ]
    },
    {
      id: 4,
      topic: 'greetings',
      topicBadge: '👋 Greetings (Sapaan)',
      questionText: 'Temanmu meminjamkan pensil warna. Untuk bilang "Terima kasih", ucapkan...',
      narration: [
        { lang: 'id-ID', text: 'Temanmu meminjamkan pensil warna. Untuk bilang terima kasih, ucapkan?' }
      ],
      options: [
        { letter: 'A', text: 'Thank you', speech: 'Thank you', lang: 'en-US' },
        { letter: 'B', text: 'See you', speech: 'See you', lang: 'en-US' },
        { letter: 'C', text: 'Good morning', speech: 'Good morning', lang: 'en-US' }
      ],
      answerIndex: 0,
      explanation: 'Thank you artinya Terima kasih.',
      explanationNarration: [
        { lang: 'en-US', text: 'Thank you' },
        { lang: 'id-ID', text: 'artinya Terima kasih.' }
      ]
    },
    {
      id: 5,
      topic: 'greetings',
      topicBadge: '👋 Greetings (Sapaan)',
      questionText: 'Saat pulang sekolah dan berpamitan dengan ibu guru, kita berkata...',
      narration: [
        { lang: 'id-ID', text: 'Saat pulang sekolah dan berpamitan dengan ibu guru, kita berkata?' }
      ],
      options: [
        { letter: 'A', text: 'Hello', speech: 'Hello', lang: 'en-US' },
        { letter: 'B', text: 'Goodbye', speech: 'Goodbye', lang: 'en-US' },
        { letter: 'C', text: 'Good morning', speech: 'Good morning', lang: 'en-US' }
      ],
      answerIndex: 1,
      explanation: 'Goodbye artinya Selamat tinggal atau sampai jumpa saat berpamitan.',
      explanationNarration: [
        { lang: 'en-US', text: 'Goodbye' },
        { lang: 'id-ID', text: 'artinya Selamat tinggal saat berpamitan.' }
      ]
    },

    // ==================== NUMBERS 1-10 (6 - 10) ====================
    {
      id: 6,
      topic: 'numbers',
      topicBadge: '🔢 Numbers (Angka 1–10)',
      questionText: 'Bahasa Inggris dari angka tiga adalah...',
      narration: [
        { lang: 'id-ID', text: 'Bahasa Inggris dari angka tiga adalah?' }
      ],
      options: [
        { letter: 'A', text: 'Two (2)', speech: 'Two', lang: 'en-US' },
        { letter: 'B', text: 'Three (3)', speech: 'Three', lang: 'en-US' },
        { letter: 'C', text: 'Four (4)', speech: 'Four', lang: 'en-US' }
      ],
      answerIndex: 1,
      explanation: 'Three artinya angka tiga (3).',
      explanationNarration: [
        { lang: 'en-US', text: 'Three' },
        { lang: 'id-ID', text: 'artinya angka tiga.' }
      ]
    },
    {
      id: 7,
      topic: 'numbers',
      topicBadge: '🔢 Numbers (Angka 1–10)',
      questionText: 'Di meja ada dua buku ditambah tiga buku. Totalnya ada lima buku, dalam bahasa Inggris disebut...',
      narration: [
        { lang: 'id-ID', text: 'Di meja ada dua buku ditambah tiga buku. Totalnya ada lima buku. Dalam bahasa Inggris, lima disebut?' }
      ],
      options: [
        { letter: 'A', text: 'Five (5)', speech: 'Five', lang: 'en-US' },
        { letter: 'B', text: 'Six (6)', speech: 'Six', lang: 'en-US' },
        { letter: 'C', text: 'Four (4)', speech: 'Four', lang: 'en-US' }
      ],
      answerIndex: 0,
      explanation: 'Five artinya angka lima (5).',
      explanationNarration: [
        { lang: 'en-US', text: 'Five' },
        { lang: 'id-ID', text: 'artinya angka lima.' }
      ]
    },
    {
      id: 8,
      topic: 'numbers',
      topicBadge: '🔢 Numbers (Angka 1–10)',
      questionText: 'Angka "Seven" dalam bahasa Indonesia berarti...',
      narration: [
        { lang: 'id-ID', text: 'Angka' },
        { lang: 'en-US', text: 'Seven' },
        { lang: 'id-ID', text: 'dalam bahasa Indonesia berarti angka berapa?' }
      ],
      options: [
        { letter: 'A', text: 'Enam (6)', speech: 'Enam', lang: 'id-ID' },
        { letter: 'B', text: 'Delapan (8)', speech: 'Delapan', lang: 'id-ID' },
        { letter: 'C', text: 'Tujuh (7)', speech: 'Tujuh', lang: 'id-ID' }
      ],
      answerIndex: 2,
      explanation: 'Seven artinya angka tujuh (7).',
      explanationNarration: [
        { lang: 'en-US', text: 'Seven' },
        { lang: 'id-ID', text: 'artinya angka tujuh.' }
      ]
    },
    {
      id: 9,
      topic: 'numbers',
      topicBadge: '🔢 Numbers (Angka 1–10)',
      questionText: 'Setelah angka "Eight" (8), urutan berikutnya adalah angka sembilan yaitu...',
      narration: [
        { lang: 'id-ID', text: 'Setelah angka' },
        { lang: 'en-US', text: 'Eight' },
        { lang: 'id-ID', text: 'urutan berikutnya adalah angka sembilan, yaitu?' }
      ],
      options: [
        { letter: 'A', text: 'Nine (9)', speech: 'Nine', lang: 'en-US' },
        { letter: 'B', text: 'Seven (7)', speech: 'Seven', lang: 'en-US' },
        { letter: 'C', text: 'Ten (10)', speech: 'Ten', lang: 'en-US' }
      ],
      answerIndex: 0,
      explanation: 'Nine artinya angka sembilan (9), setelah eight (8).',
      explanationNarration: [
        { lang: 'en-US', text: 'Nine' },
        { lang: 'id-ID', text: 'artinya angka sembilan.' }
      ]
    },
    {
      id: 10,
      topic: 'numbers',
      topicBadge: '🔢 Numbers (Angka 1–10)',
      questionText: 'Jumlah jari pada kedua tangan kita ada sepuluh. Bahasa Inggris dari sepuluh adalah...',
      narration: [
        { lang: 'id-ID', text: 'Jumlah jari pada kedua tangan kita ada sepuluh. Bahasa Inggris dari sepuluh adalah?' }
      ],
      options: [
        { letter: 'A', text: 'One (1)', speech: 'One', lang: 'en-US' },
        { letter: 'B', text: 'Ten (10)', speech: 'Ten', lang: 'en-US' },
        { letter: 'C', text: 'Six (6)', speech: 'Six', lang: 'en-US' }
      ],
      answerIndex: 1,
      explanation: 'Ten artinya angka sepuluh (10).',
      explanationNarration: [
        { lang: 'en-US', text: 'Ten' },
        { lang: 'id-ID', text: 'artinya angka sepuluh.' }
      ]
    },

    // ==================== COLORS (11 - 15) ====================
    {
      id: 11,
      topic: 'colors',
      topicBadge: '🎨 Colors (Warna)',
      questionText: 'Warna bendera Indonesia bagian atas adalah merah. Bahasa Inggris warna merah adalah...',
      narration: [
        { lang: 'id-ID', text: 'Warna bendera Indonesia bagian atas adalah merah. Bahasa Inggris warna merah adalah?' }
      ],
      options: [
        { letter: 'A', text: 'Red', speech: 'Red', lang: 'en-US' },
        { letter: 'B', text: 'Blue', speech: 'Blue', lang: 'en-US' },
        { letter: 'C', text: 'Green', speech: 'Green', lang: 'en-US' }
      ],
      answerIndex: 0,
      explanation: 'Red artinya warna merah.',
      explanationNarration: [
        { lang: 'en-US', text: 'Red' },
        { lang: 'id-ID', text: 'artinya warna merah.' }
      ]
    },
    {
      id: 12,
      topic: 'colors',
      topicBadge: '🎨 Colors (Warna)',
      questionText: 'Langit di siang hari yang cerah berwarna biru. Dalam bahasa Inggris, biru disebut...',
      narration: [
        { lang: 'id-ID', text: 'Langit di siang hari yang cerah berwarna biru. Dalam bahasa Inggris, biru disebut?' }
      ],
      options: [
        { letter: 'A', text: 'Yellow', speech: 'Yellow', lang: 'en-US' },
        { letter: 'B', text: 'Blue', speech: 'Blue', lang: 'en-US' },
        { letter: 'C', text: 'Purple', speech: 'Purple', lang: 'en-US' }
      ],
      answerIndex: 1,
      explanation: 'Blue artinya warna biru.',
      explanationNarration: [
        { lang: 'en-US', text: 'Blue' },
        { lang: 'id-ID', text: 'artinya warna biru.' }
      ]
    },
    {
      id: 13,
      topic: 'colors',
      topicBadge: '🎨 Colors (Warna)',
      questionText: 'Buah pisang yang sudah matang berwarna kuning. Bahasa Inggris warna kuning adalah...',
      narration: [
        { lang: 'id-ID', text: 'Buah pisang yang sudah matang berwarna kuning. Bahasa Inggris warna kuning adalah?' }
      ],
      options: [
        { letter: 'A', text: 'Black', speech: 'Black', lang: 'en-US' },
        { letter: 'B', text: 'White', speech: 'White', lang: 'en-US' },
        { letter: 'C', text: 'Yellow', speech: 'Yellow', lang: 'en-US' }
      ],
      answerIndex: 2,
      explanation: 'Yellow artinya warna kuning.',
      explanationNarration: [
        { lang: 'en-US', text: 'Yellow' },
        { lang: 'id-ID', text: 'artinya warna kuning.' }
      ]
    },
    {
      id: 14,
      topic: 'colors',
      topicBadge: '🎨 Colors (Warna)',
      questionText: 'Daun-daun segar di pohon biasanya berwarna hijau. Dalam bahasa Inggris disebut...',
      narration: [
        { lang: 'id-ID', text: 'Daun-daun segar di pohon biasanya berwarna hijau. Dalam bahasa Inggris disebut?' }
      ],
      options: [
        { letter: 'A', text: 'Green', speech: 'Green', lang: 'en-US' },
        { letter: 'B', text: 'Red', speech: 'Red', lang: 'en-US' },
        { letter: 'C', text: 'Orange', speech: 'Orange', lang: 'en-US' }
      ],
      answerIndex: 0,
      explanation: 'Green artinya warna hijau.',
      explanationNarration: [
        { lang: 'en-US', text: 'Green' },
        { lang: 'id-ID', text: 'artinya warna hijau.' }
      ]
    },
    {
      id: 15,
      topic: 'colors',
      topicBadge: '🎨 Colors (Warna)',
      questionText: 'Kata warna "Purple" artinya adalah warna...',
      narration: [
        { lang: 'id-ID', text: 'Kata warna' },
        { lang: 'en-US', text: 'Purple' },
        { lang: 'id-ID', text: 'artinya adalah warna apa?' }
      ],
      options: [
        { letter: 'A', text: 'Cokelat', speech: 'Cokelat', lang: 'id-ID' },
        { letter: 'B', text: 'Ungu', speech: 'Ungu', lang: 'id-ID' },
        { letter: 'C', text: 'Merah Muda', speech: 'Merah muda', lang: 'id-ID' }
      ],
      answerIndex: 1,
      explanation: 'Purple artinya warna ungu.',
      explanationNarration: [
        { lang: 'en-US', text: 'Purple' },
        { lang: 'id-ID', text: 'artinya warna ungu.' }
      ]
    },

    // ==================== ANIMALS (16 - 20) ====================
    {
      id: 16,
      topic: 'animals',
      topicBadge: '🐾 Animals (Hewan)',
      questionText: 'Hewan lucu yang bersuara "Meong" adalah kucing. Bahasa Inggris dari kucing adalah...',
      narration: [
        { lang: 'id-ID', text: 'Hewan lucu yang bersuara meong adalah kucing. Bahasa Inggris dari kucing adalah?' }
      ],
      options: [
        { letter: 'A', text: 'Cat', speech: 'Cat', lang: 'en-US' },
        { letter: 'B', text: 'Dog', speech: 'Dog', lang: 'en-US' },
        { letter: 'C', text: 'Fish', speech: 'Fish', lang: 'en-US' }
      ],
      answerIndex: 0,
      explanation: 'Cat artinya kucing.',
      explanationNarration: [
        { lang: 'en-US', text: 'Cat' },
        { lang: 'id-ID', text: 'artinya kucing.' }
      ]
    },
    {
      id: 17,
      topic: 'animals',
      topicBadge: '🐾 Animals (Hewan)',
      questionText: 'Hewan yang suka berenang di dalam air adalah ikan. Dalam bahasa Inggris, ikan disebut...',
      narration: [
        { lang: 'id-ID', text: 'Hewan yang suka berenang di dalam air adalah ikan. Dalam bahasa Inggris, ikan disebut?' }
      ],
      options: [
        { letter: 'A', text: 'Bird', speech: 'Bird', lang: 'en-US' },
        { letter: 'B', text: 'Fish', speech: 'Fish', lang: 'en-US' },
        { letter: 'C', text: 'Cat', speech: 'Cat', lang: 'en-US' }
      ],
      answerIndex: 1,
      explanation: 'Fish artinya ikan.',
      explanationNarration: [
        { lang: 'en-US', text: 'Fish' },
        { lang: 'id-ID', text: 'artinya ikan.' }
      ]
    },
    {
      id: 18,
      topic: 'animals',
      topicBadge: '🐾 Animals (Hewan)',
      questionText: 'Hewan yang punya sayap dan bisa terbang tinggi di langit adalah...',
      narration: [
        { lang: 'id-ID', text: 'Hewan yang punya sayap dan bisa terbang tinggi di langit adalah?' }
      ],
      options: [
        { letter: 'A', text: 'Fish', speech: 'Fish', lang: 'en-US' },
        { letter: 'B', text: 'Frog', speech: 'Frog', lang: 'en-US' },
        { letter: 'C', text: 'Bird', speech: 'Bird', lang: 'en-US' }
      ],
      answerIndex: 2,
      explanation: 'Bird artinya burung.',
      explanationNarration: [
        { lang: 'en-US', text: 'Bird' },
        { lang: 'id-ID', text: 'artinya burung.' }
      ]
    },
    {
      id: 19,
      topic: 'animals',
      topicBadge: '🐾 Animals (Hewan)',
      questionText: 'Hewan bertubuh besar dan berbelalai panjang adalah gajah. Bahasa Inggrisnya adalah...',
      narration: [
        { lang: 'id-ID', text: 'Hewan bertubuh besar dan berbelalai panjang adalah gajah. Bahasa Inggris dari gajah adalah?' }
      ],
      options: [
        { letter: 'A', text: 'Elephant', speech: 'Elephant', lang: 'en-US' },
        { letter: 'B', text: 'Rabbit', speech: 'Rabbit', lang: 'en-US' },
        { letter: 'C', text: 'Duck', speech: 'Duck', lang: 'en-US' }
      ],
      answerIndex: 0,
      explanation: 'Elephant artinya gajah.',
      explanationNarration: [
        { lang: 'en-US', text: 'Elephant' },
        { lang: 'id-ID', text: 'artinya gajah.' }
      ]
    },
    {
      id: 20,
      topic: 'animals',
      topicBadge: '🐾 Animals (Hewan)',
      questionText: 'Hewan "Rabbit" bertelinga panjang dan suka makan wortel. Rabbit artinya...',
      narration: [
        { lang: 'id-ID', text: 'Hewan' },
        { lang: 'en-US', text: 'Rabbit' },
        { lang: 'id-ID', text: 'bertelinga panjang dan suka makan wortel. Rabbit artinya apa?' }
      ],
      options: [
        { letter: 'A', text: 'Bebek', speech: 'Bebek', lang: 'id-ID' },
        { letter: 'B', text: 'Kelinci', speech: 'Kelinci', lang: 'id-ID' },
        { letter: 'C', text: 'Sapi', speech: 'Sapi', lang: 'id-ID' }
      ],
      answerIndex: 1,
      explanation: 'Rabbit artinya kelinci.',
      explanationNarration: [
        { lang: 'en-US', text: 'Rabbit' },
        { lang: 'id-ID', text: 'artinya kelinci.' }
      ]
    },

    // ==================== FRUITS & FOOD (21 - 25) ====================
    {
      id: 21,
      topic: 'fruits',
      topicBadge: '🍎 Fruits & Food (Buah)',
      questionText: 'Buah apel yang manis dalam bahasa Inggris disebut...',
      narration: [
        { lang: 'id-ID', text: 'Buah apel yang manis dalam bahasa Inggris disebut?' }
      ],
      options: [
        { letter: 'A', text: 'Apple', speech: 'Apple', lang: 'en-US' },
        { letter: 'B', text: 'Banana', speech: 'Banana', lang: 'en-US' },
        { letter: 'C', text: 'Orange', speech: 'Orange', lang: 'en-US' }
      ],
      answerIndex: 0,
      explanation: 'Apple artinya buah apel.',
      explanationNarration: [
        { lang: 'en-US', text: 'Apple' },
        { lang: 'id-ID', text: 'artinya buah apel.' }
      ]
    },
    {
      id: 22,
      topic: 'fruits',
      topicBadge: '🍎 Fruits & Food (Buah)',
      questionText: 'Buah kesukaan monyet yang berwarna kuning adalah pisang. Bahasa Inggrisnya yaitu...',
      narration: [
        { lang: 'id-ID', text: 'Buah kesukaan monyet yang berwarna kuning adalah pisang. Bahasa Inggris dari pisang yaitu?' }
      ],
      options: [
        { letter: 'A', text: 'Grape', speech: 'Grape', lang: 'en-US' },
        { letter: 'B', text: 'Mango', speech: 'Mango', lang: 'en-US' },
        { letter: 'C', text: 'Banana', speech: 'Banana', lang: 'en-US' }
      ],
      answerIndex: 2,
      explanation: 'Banana artinya buah pisang.',
      explanationNarration: [
        { lang: 'en-US', text: 'Banana' },
        { lang: 'id-ID', text: 'artinya buah pisang.' }
      ]
    },
    {
      id: 23,
      topic: 'fruits',
      topicBadge: '🍎 Fruits & Food (Buah)',
      questionText: 'Buah jeruk yang segar dan kaya vitamin dalam bahasa Inggris disebut...',
      narration: [
        { lang: 'id-ID', text: 'Buah jeruk yang segar dan kaya vitamin dalam bahasa Inggris disebut?' }
      ],
      options: [
        { letter: 'A', text: 'Watermelon', speech: 'Watermelon', lang: 'en-US' },
        { letter: 'B', text: 'Orange', speech: 'Orange', lang: 'en-US' },
        { letter: 'C', text: 'Apple', speech: 'Apple', lang: 'en-US' }
      ],
      answerIndex: 1,
      explanation: 'Orange artinya buah jeruk.',
      explanationNarration: [
        { lang: 'en-US', text: 'Orange' },
        { lang: 'id-ID', text: 'artinya buah jeruk.' }
      ]
    },
    {
      id: 24,
      topic: 'fruits',
      topicBadge: '🍎 Fruits & Food (Buah)',
      questionText: 'Setiap pagi kita minum susu agar badan sehat dan kuat. Susu dalam bahasa Inggris adalah...',
      narration: [
        { lang: 'id-ID', text: 'Setiap pagi kita minum susu agar badan sehat dan kuat. Susu dalam bahasa Inggris adalah?' }
      ],
      options: [
        { letter: 'A', text: 'Milk', speech: 'Milk', lang: 'en-US' },
        { letter: 'B', text: 'Bread', speech: 'Bread', lang: 'en-US' },
        { letter: 'C', text: 'Water', speech: 'Water', lang: 'en-US' }
      ],
      answerIndex: 0,
      explanation: 'Milk artinya susu.',
      explanationNarration: [
        { lang: 'en-US', text: 'Milk' },
        { lang: 'id-ID', text: 'artinya susu.' }
      ]
    },
    {
      id: 25,
      topic: 'fruits',
      topicBadge: '🍎 Fruits & Food (Buah)',
      questionText: 'Buah "Watermelon" kulitnya hijau dan isinya merah segar. Watermelon artinya...',
      narration: [
        { lang: 'id-ID', text: 'Buah' },
        { lang: 'en-US', text: 'Watermelon' },
        { lang: 'id-ID', text: 'kulitnya hijau dan isinya merah segar. Watermelon artinya buah apa?' }
      ],
      options: [
        { letter: 'A', text: 'Anggur', speech: 'Anggur', lang: 'id-ID' },
        { letter: 'B', text: 'Stroberi', speech: 'Stroberi', lang: 'id-ID' },
        { letter: 'C', text: 'Semangka', speech: 'Semangka', lang: 'id-ID' }
      ],
      answerIndex: 2,
      explanation: 'Watermelon artinya buah semangka.',
      explanationNarration: [
        { lang: 'en-US', text: 'Watermelon' },
        { lang: 'id-ID', text: 'artinya buah semangka.' }
      ]
    },

    // ==================== BODY & FAMILY (26 - 30) ====================
    {
      id: 26,
      topic: 'body_family',
      topicBadge: '👨‍👩‍👧 Body & Family',
      questionText: 'Kita menggunakan mata untuk melihat keindahan alam. Bahasa Inggris dari mata adalah...',
      narration: [
        { lang: 'id-ID', text: 'Kita menggunakan mata untuk melihat keindahan alam. Bahasa Inggris dari mata adalah?' }
      ],
      options: [
        { letter: 'A', text: 'Eye', speech: 'Eye', lang: 'en-US' },
        { letter: 'B', text: 'Ear', speech: 'Ear', lang: 'en-US' },
        { letter: 'C', text: 'Nose', speech: 'Nose', lang: 'en-US' }
      ],
      answerIndex: 0,
      explanation: 'Eye artinya mata, digunakan untuk melihat.',
      explanationNarration: [
        { lang: 'en-US', text: 'Eye' },
        { lang: 'id-ID', text: 'artinya mata, digunakan untuk melihat.' }
      ]
    },
    {
      id: 27,
      topic: 'body_family',
      topicBadge: '👨‍👩‍👧 Body & Family',
      questionText: 'Bagian tubuh yang kita gunakan untuk mencium harumnya bunga adalah hidung, yaitu...',
      narration: [
        { lang: 'id-ID', text: 'Bagian tubuh yang kita gunakan untuk mencium harumnya bunga adalah hidung, yaitu?' }
      ],
      options: [
        { letter: 'A', text: 'Hand', speech: 'Hand', lang: 'en-US' },
        { letter: 'B', text: 'Nose', speech: 'Nose', lang: 'en-US' },
        { letter: 'C', text: 'Mouth', speech: 'Mouth', lang: 'en-US' }
      ],
      answerIndex: 1,
      explanation: 'Nose artinya hidung.',
      explanationNarration: [
        { lang: 'en-US', text: 'Nose' },
        { lang: 'id-ID', text: 'artinya hidung.' }
      ]
    },
    {
      id: 28,
      topic: 'body_family',
      topicBadge: '👨‍👩‍👧 Body & Family',
      questionText: 'Kita menulis dan melambaikan salam dengan tangan. Bahasa Inggris tangan adalah...',
      narration: [
        { lang: 'id-ID', text: 'Kita menulis dan melambaikan salam dengan tangan. Bahasa Inggris tangan adalah?' }
      ],
      options: [
        { letter: 'A', text: 'Foot', speech: 'Foot', lang: 'en-US' },
        { letter: 'B', text: 'Head', speech: 'Head', lang: 'en-US' },
        { letter: 'C', text: 'Hand', speech: 'Hand', lang: 'en-US' }
      ],
      answerIndex: 2,
      explanation: 'Hand artinya tangan.',
      explanationNarration: [
        { lang: 'en-US', text: 'Hand' },
        { lang: 'id-ID', text: 'artinya tangan.' }
      ]
    },
    {
      id: 29,
      topic: 'body_family',
      topicBadge: '👨‍👩‍👧 Body & Family',
      questionText: 'Orang tua perempuan kita yang selalu menyayangi kita disebut Ibu. Bahasa Inggris Ibu adalah...',
      narration: [
        { lang: 'id-ID', text: 'Orang tua perempuan yang selalu menyayangi kita disebut Ibu. Bahasa Inggris dari Ibu adalah?' }
      ],
      options: [
        { letter: 'A', text: 'Mother', speech: 'Mother', lang: 'en-US' },
        { letter: 'B', text: 'Father', speech: 'Father', lang: 'en-US' },
        { letter: 'C', text: 'Sister', speech: 'Sister', lang: 'en-US' }
      ],
      answerIndex: 0,
      explanation: 'Mother artinya Ibu atau Bunda.',
      explanationNarration: [
        { lang: 'en-US', text: 'Mother' },
        { lang: 'id-ID', text: 'artinya Ibu atau Bunda.' }
      ]
    },
    {
      id: 30,
      topic: 'body_family',
      topicBadge: '👨‍👩‍👧 Body & Family',
      questionText: 'Kata "Father" dalam keluarga artinya adalah...',
      narration: [
        { lang: 'id-ID', text: 'Kata' },
        { lang: 'en-US', text: 'Father' },
        { lang: 'id-ID', text: 'dalam keluarga artinya adalah siapa?' }
      ],
      options: [
        { letter: 'A', text: 'Adik', speech: 'Adik', lang: 'id-ID' },
        { letter: 'B', text: 'Ayah', speech: 'Ayah', lang: 'id-ID' },
        { letter: 'C', text: 'Kakek', speech: 'Kakek', lang: 'id-ID' }
      ],
      answerIndex: 1,
      explanation: 'Father artinya Ayah.',
      explanationNarration: [
        { lang: 'en-US', text: 'Father' },
        { lang: 'id-ID', text: 'artinya Ayah.' }
      ]
    }
  ];

  global.QUIZ_DATA = {
    PACKAGES: PACKAGES,
    QUESTIONS: QUESTIONS
  };
})(window);
