import { TypeProfile, SocionicsFunction } from "./types";

export const typeProfiles: TypeProfile[] = [
  // PRAGMATICS (Sensing + Thinking / ST)
  {
    typeId: "TSE",
    code: "P S",
    nameIndonesian: "Logis-Sensorik Ekstravert",
    characteristicName: "The Professional",
    indonesianNickname: "Sang Profesional",
    mindsetGroup: "PRAGMATICS",
    quadra: "Delta",
    dominantPole: "Extravert",
    rationalIrrational: "Rational",
    primaryDichotomies: "Ekstravert, Rasional, Logis, Sensorik",
    generalDescription: "Sangat aktif, praktis, dan menyukai keteraturan. Mereka efisien dalam mengelola proses kerja, sangat menghargai fakta yang terbukti secara objektif, serta berkonsentrasi pada peningkatan kualitas hidup dan kenyamanan lingkungan kerja secara material.",
    strengths: [
      "Menguasai fakta konkret dan akurat dalam bertindak",
      "Sangat menuntut kualitas kerja tinggi dan profesionalisme",
      "Pintar mengatur tata ruang, merancang kenyamanan fisik, dan kebersihan",
      "Bertanggung jawab penuh atas pemeliharaan fisik dan kesejahteraan keluarga"
    ],
    weaknesses: [
      "Sulit menduga prospek perubahan jangka panjang (lemah intuisi)",
      "Sangat konservatif terhadap metode baru yang belum teruji riil",
      "Cenderung kaku dalam berkomunikasi, kurang peka pada nuansa perasaan halus orang lain",
      "Sangat rentan terhadap ketidakpastian mendesak dan keterlambatan waktu"
    ],
    dualTypeId: "FII",
    dualName: "The Psychologist (FII)",
    famousFigures: ["Frederic Chopin (composer)", "Sean Connery", "Bruce Willis", "Angela Merkel"],
    jobOptions: [
      "Manajer Operasional / Direktur Produksi",
      "Insinyur Teknik / Arsitek Bangunan",
      "Dokter Bedah / Ahli Medis Praktis",
      "Atlet Profesional / Pelatih Olahraga"
    ],
    modelJ: [
      {
        channelNumber: 1,
        functionSymbol: "P",
        name: "Personality Program (P)",
        description: "Practical Thinking",
        roleDescription: "Menaruh kegunaan praktis, profit bisnis, efektivitas teknologi, dan fakta riil objektif di atas segalanya."
      },
      {
        channelNumber: 2,
        functionSymbol: "S",
        name: "Creative Productive (S)",
        description: "Self-perceptive Sensation",
        roleDescription: "Menciptakan keharmonisan spasial, kenyamanan lingkungan fisik, keindahan visual fungsional, dan kesehatan tubuh prima."
      },
      {
        channelNumber: 3,
        functionSymbol: "T",
        name: "Vulnerable Point (T)",
        description: "Temporal Intuition",
        roleDescription: "Sulit memahami firasat tak berwujud, benci ketidakpastian mendadak, serta kesulitan memperkirakan tenggat waktu yang fleksibel."
      },
      {
        channelNumber: 4,
        functionSymbol: "R",
        name: "Suggestible (R)",
        description: "Relational Feeling",
        roleDescription: "Secara rahasia merindukan kehangatan relasi yang tulus, apresiasi moralitas, serta pedoman etika dalam bertindak."
      }
    ]
  },
  {
    typeId: "STI",
    code: "S P",
    nameIndonesian: "Sensorik-Logis Introvert",
    characteristicName: "The Craftsman",
    indonesianNickname: "Sang Pengrajin",
    mindsetGroup: "PRAGMATICS",
    quadra: "Delta",
    dominantPole: "Introvert",
    rationalIrrational: "Irrational",
    primaryDichotomies: "Introvert, Irrasional, Logis, Sensorik",
    generalDescription: "Sangat mandiri dan tenang. Mereka berfokus penuh pada kenyamanan fisik saat ini dan keindahan sekeliling. Sangat andal dalam keahlian praktis yang sempit, memecahkan masalah spasial dengan efisiensi tinggi, dan menyukai kebebasan tanpa kekangan birokrasi.",
    strengths: [
      "Akurasi ingatan sensoris yang luar biasa terhadap tekstur, aroma, dan bentuk",
      "Bekerja secara tenang, teratur, metodis, dan praktis",
      "Keahlian teknis manual yang presisi dan bernilai seni tinggi",
      "Menghindari konflik interpersonal yang tidak perlu dengan elegan"
    ],
    weaknesses: [
      "Mengalami kesulitan ekstrem dalam memutuskan inovasi yang sangat berisiko",
      "Sangat meragukan bakat dan kemampuan unik diri sendiri di hadapan publik",
      "Bisa sangat dingin, tertutup, dan menyembunyikan emosinya rapat-rapat",
      "Benci tekanan kehendak sewenang-wenang (volitional pressure)"
    ],
    dualTypeId: "IEE",
    dualName: "The Initiator (IEE)",
    famousFigures: ["Agatha Christie", "Georges Simenon", "Jean Gabin", "Sviatoslav Richter"],
    jobOptions: [
      "Ahli Desain Interior / Kerajinan Tangan",
      "Programmer Komputer / Ahli Database",
      "Apoteker / Analis Laboratorium Medis",
      "Spesialis Pertanian / Perkebunan Modern"
    ],
    modelJ: [
      {
        channelNumber: 1,
        functionSymbol: "S",
        name: "Personality Program (S)",
        description: "Self-perceptive Sensation",
        roleDescription: "Kebutuhan mutlak akan kenyamanan fisik, keseimbangan hidup, keindahan natural, dan kesehatan jasmaniah."
      },
      {
        channelNumber: 2,
        functionSymbol: "P",
        name: "Creative Productive (P)",
        description: "Practical Thinking",
        roleDescription: "Menguasai seluk-beluk pemrosesan material, optimalisasi sistem kerja mikro, dan kepakaran praktis."
      },
      {
        channelNumber: 3,
        functionSymbol: "E",
        name: "Vulnerable Point (E)",
        description: "Emotional Feeling",
        roleDescription: "Sangat takut jika perasaan terdalamnya dicemooh publik, kaku menghadapi luapan emosional tak terkendali."
      },
      {
        channelNumber: 4,
        functionSymbol: "I",
        name: "Suggestible (I)",
        description: "Potentiality Intuition",
        roleDescription: "Sangat kagum dan merasa segar di dekat orang yang memiliki banyak alternatif ide visioner dan optimis."
      }
    ]
  },
  {
    typeId: "LSE",
    code: "F L",
    nameIndonesian: "Sensorik-Logis Ekstravert",
    characteristicName: "The Organizer",
    indonesianNickname: "Sang Pengorganisasi",
    mindsetGroup: "PRAGMATICS",
    quadra: "Beta",
    dominantPole: "Extravert",
    rationalIrrational: "Rational",
    primaryDichotomies: "Ekstravert, Rasional, Logis, Sensorik",
    generalDescription: "Memiliki kehendak baja untuk memerintah dan menertibkan keadaan eksternal. Mereka melihat dunia sebagai benturan kekuatan konkrit yang harus dikendalikan secara taktis, sangat disiplin, menyukai olahraga fisik, dan bersikap protektif.",
    strengths: [
      "Determinasi tinggi untuk mencapai gol dengan cara apa pun yang sah",
      "Sangat andal dalam memimpin tim besar, membagi tanggung jawab kerja secara adil",
      "Kerapian administrasi, penyusunan grafik, bagan, dan pembukuan tepat waktu",
      "Dapat diandalkan sepenuhnya sebagai pelindung di saat krisis hebat"
    ],
    weaknesses: [
      "Sangat menuntut kepatuhan kaku, bisa bersikap diktator atau kejam",
      "Kurang peka pada dinamika perasaan orang lain, sering kali tidak disukai karena teguran kasarnya",
      "Kesulitan berdamai dengan kegagalan tak terduga dalam rencana jangka panjang",
      "Sangat cemas menghadapi masalah metafisik yang misterius"
    ],
    dualTypeId: "IEI",
    dualName: "The Romantic (IEI)",
    famousFigures: ["Margaret Thatcher", "Julius Caesar", "Napoleon Bonaparte", "Sophia Loren"],
    jobOptions: [
      "Perwira Militer / Komandan Kepolisian",
      "Manajer Proyek Konstruksi Skala Besar",
      "Direktur Keuangan / Akuntan Publik",
      "Administrator Sistem Hukum / Kejaksaan"
    ],
    modelJ: [
      {
        channelNumber: 1,
        functionSymbol: "F",
        name: "Personality Program (F)",
        description: "Volitional Sensation",
        roleDescription: "Penegakan kedisplinan, penaklukan ruang fisik, kontrol kepemimpinan, dan kemauan keras untuk menang."
      },
      {
        channelNumber: 2,
        functionSymbol: "L",
        name: "Creative Productive (L)",
        description: "Structural Thinking",
        roleDescription: "Memformulasikan aturan main kaku, struktur hierarki organisasi, petunjuk operasional, dan logika baku."
      },
      {
        channelNumber: 3,
        functionSymbol: "R",
        name: "Vulnerable Point (R)",
        description: "Relational Feeling",
        roleDescription: "Merasa tersesat dalam meraba isi hati, antipati/simpati tersembunyi, dan takut dicap egois oleh kerabat dekat."
      },
      {
        channelNumber: 4,
        functionSymbol: "T",
        name: "Suggestible (T)",
        description: "Temporal Intuition",
        roleDescription: "Sangat membutuhkan nasihat bijak mengenai masa depan, tren global, imajinasi puitis, dan ketenangan batin."
      }
    ]
  },
  {
    typeId: "LII",
    code: "L F",
    nameIndonesian: "Logis-Sensorik Introvert",
    characteristicName: "The Structurist",
    indonesianNickname: "Sang Strukturis",
    mindsetGroup: "PRAGMATICS",
    quadra: "Beta",
    dominantPole: "Introvert",
    rationalIrrational: "Rational",
    primaryDichotomies: "Introvert, Rasional, Logis, Sensorik",
    generalDescription: "Sangat memuja ketertiban logis dan integrasi sistem. Mereka ingin menata seluruh sendi kehidupan (termasuk relasi) ke dalam kotak klasifikasi yang teratur. Disiplin, tepat waktu, dan gigih mempertahankan prinsip strukturnya.",
    strengths: [
      "Ketelitian luar biasa dalam mencatat, menyalin, dan mengarsip dokumen",
      "Disiplin waktu yang sangat ketat, jarang sekali terlambat",
      "Andal dalam mendesain bagan kualifikasi, logika pemrograman, dan matematika",
      "Ajek dan stabil dalam melaksanakan rutinitas sehari-hari"
    ],
    weaknesses: [
      "Kaku dalam menghadapi kreativitas liar dan perubahan rencana tak beraturan",
      "Cenderung kurang toleran terhadap orang lamban yang merusak harmoni keteraturan",
      "Bisa bertindak ketus atau kasar saat aturan internalnya tidak dipatuhi",
      "Kurang mahir berimprovisasi di bidang hubungan interpersonal intim"
    ],
    dualTypeId: "EIE",
    dualName: "The Performer (EIE)",
    famousFigures: ["Johann Sebastian Bach", "Joseph Stalin", "Alain Delon", "Saddam Hussein"],
    jobOptions: [
      "Perancang Database / Programmer Kritis",
      "Spesialis Logistik / Pengatur Lalu Lintas Udara",
      "Ahli Arsitektur Sistem Informasi",
      "Analis Keuangan / Pengawas Mutu (QA)"
    ],
    modelJ: [
      {
        channelNumber: 1,
        functionSymbol: "L",
        name: "Personality Program (L)",
        description: "Structural Thinking",
        roleDescription: "Membuat kategorisasi logis, mematuhi sistem berregulasi ketat, dan menuntut keteraturan mutlak."
      },
      {
        channelNumber: 2,
        functionSymbol: "F",
        name: "Creative Productive (F)",
        description: "Volitional Sensation",
        roleDescription: "Mempraktikkan ketegasan kehendak fisik, kegigihan menyelesaikan tugas kasat mata, dan penertiban ruang."
      },
      {
        channelNumber: 3,
        functionSymbol: "I",
        name: "Vulnerable Point (I)",
        description: "Potentiality Intuition",
        roleDescription: "Frustrasi menghadapi ketidakpastian ide acak, kebingungan menilai bakat intrinsik seseorang secara fleksibel."
      },
      {
        channelNumber: 4,
        functionSymbol: "E",
        name: "Suggestible (E)",
        description: "Emotional Feeling",
        roleDescription: "Mendambakan gelora perasaan cinta yang besar, terinspirasi oleh pemanggungan drama seni/ekspresi emosi berani."
      }
    ]
  },

  // RESEARCHERS (Intuition + Thinking / NT)
  {
    typeId: "LIE",
    code: "P T",
    nameIndonesian: "Logis-Intuitif Ekstravert",
    characteristicName: "The Entrepreneur",
    indonesianNickname: "Sang Wirausahawan",
    mindsetGroup: "RESEARCHERS",
    quadra: "Gamma",
    dominantPole: "Extravert",
    rationalIrrational: "Rational",
    primaryDichotomies: "Ekstravert, Rasional, Logis, Intuitif",
    generalDescription: "Sangat dinamis, berakar pada realitas praktis dan senang menguji teknologi baru. Mereka adalah penemu metode kerja efisien (seperti melipatgandakan kecepatan produksi), menyukai perjalanan penuh tantangan, dan berani mengambil risiko terkalkulasi.",
    strengths: [
      "Inovator andal dalam merancang metode praktis yang menghasilkan profit instan",
      "Perencanaan waktu yang sangat dinamis, presisi, dan produktif",
      "Sangat menyukai eksperimen ilmiah atau bisnis rintisan baru",
      "Jujur, sportif, dan teguh memegang janji bisnisnya"
    ],
    weaknesses: [
      "Abai pada estetika berpakaian (lemah sensorik estetis), sering berpenampilan berantakan",
      "Kurang mementingkan kenyamanan fisik kecil selagi asyik bekerja keras",
      "Kesulitan mengekspresikan penghargaan cinta interpersonal secara manis dan halus",
      "Sering menuntut kepatuhan waktu yang kaku dari rekan yang kurang produktif"
    ],
    dualTypeId: "ESI",
    dualName: "The Guardian (ESI)",
    famousFigures: ["Jack London", "Bill Gates", "Robert Wood", "Franklin Roosevelt"],
    jobOptions: [
      "Pendiri Startup / Pengusaha Inovatif",
      "Manajer Investasi / Analis Pasar Saham",
      "Pimpinan Proyek R&D Teknologi",
      "Spesialis Logistik Jaringan Global"
    ],
    modelJ: [
      {
        channelNumber: 1,
        functionSymbol: "P",
        name: "Personality Program (P)",
        description: "Practical Thinking",
        roleDescription: "Menemukan kelemahan teknologi lama, berkeinginan terus menghasilkan nilai guna praktis dan uang sah."
      },
      {
        channelNumber: 2,
        functionSymbol: "T",
        name: "Creative Productive (T)",
        description: "Temporal Intuition",
        roleDescription: "Mengatur ritme jalannya waktu masa depan secara produktif, memprediksi hasil eksperimen rintisan."
      },
      {
        channelNumber: 3,
        functionSymbol: "S",
        name: "Vulnerable Point (S)",
        description: "Self-perceptive Sensation",
        roleDescription: "Bisa berpenampilan aneh tak serasi, tidak peduli rasa sakit tubuh jika belum ambruk total, abai kerapian kamar."
      },
      {
        channelNumber: 4,
        functionSymbol: "R",
        name: "Suggestible (R)",
        description: "Relational Feeling",
        roleDescription: "Sangat mengapresiasi loyalitas, kehangatan hubungan setia, dan batasan moral yang tegas."
      }
    ]
  },
  {
    typeId: "ILI",
    code: "T P",
    nameIndonesian: "Intuitif-Logis Introvert",
    characteristicName: "The Critic",
    indonesianNickname: "Sang Kritikus",
    mindsetGroup: "RESEARCHERS",
    quadra: "Gamma",
    dominantPole: "Introvert",
    rationalIrrational: "Irrational",
    primaryDichotomies: "Introvert, Irrasional, Logis, Intuitif",
    generalDescription: "Tenang, misterius, dan tajam dalam beranalisis. Mereka melihat jalannya sejarah sebagai arus perubahan temporal yang lambat namun pasti. Mengambil tindakan hanya pada momen yang sudah dikalkulasi paling optimal, benci kesibukan kosong sia-sia.",
    strengths: [
      "Kemampuan analisis risiko jangka panjang yang sangat mendalam dan kritis",
      "Menyaring ketidakefektifan proses kerja dengan argumen logis tepercaya",
      "Filsuf alamiah, memiliki pengetahuan referensial yang sangat luas",
      "Sikap tabah dan adaptif menghadapi badai krisis ekonomi/sosial"
    ],
    weaknesses: [
      "Cenderung pasif, lambat bergerak sebelum benar-benar terpaksa (lemah sensorik volisional)",
      "Sering terjebak dalam pesimisme dan kritik sarkas yang merusak motivasi tim",
      "Sangat kaku mengekspresikan kehangatan emosi interpersonal langsung",
      "Kesulitan menjaga stamina kebugaran fisik diri secara rutin"
    ],
    dualTypeId: "SEE",
    dualName: "The Leader (SEE)",
    famousFigures: ["Albert Einstein", "Sergey Rachmaninoff", "Dmitry Shostakovich", "Anton Chekhov"],
    jobOptions: [
      "Penasihat Risiko Strategis / Konsultan Makro",
      "Analis Sistem Keamanan Informasi",
      "Filsuf / Penulis Esai Kritis",
      "Perancang Portofolio Investasi Jangka Panjang"
    ],
    modelJ: [
      {
        channelNumber: 1,
        functionSymbol: "T",
        name: "Personality Program (T)",
        description: "Temporal Intuition",
        roleDescription: "Merasakan aliran waktu sejarah, tren tren perubahan mikro, memprediksi bahaya jauh sebelum terjadi."
      },
      {
        channelNumber: 2,
        functionSymbol: "P",
        name: "Creative Productive (P)",
        description: "Practical Thinking",
        roleDescription: "Merakit kegunaan logis praktis, menguji fungsionalitas sistem mekanik/digital dengan dingin."
      },
      {
        channelNumber: 3,
        functionSymbol: "E",
        name: "Vulnerable Point (E)",
        description: "Emotional Feeling",
        roleDescription: "Frustrasi menghadapi tuntutan luapan gembira berisik, benci histeria publik penuh kepalsuan."
      },
      {
        channelNumber: 4,
        functionSymbol: "F",
        name: "Suggestible (F)",
        description: "Volitional Sensation",
        roleDescription: "Mendambakan dorongan energi tegas eksternal, membutuhkan sosok kuat yang melindunginya."
      }
    ]
  },
  {
    typeId: "ILE",
    code: "I L",
    nameIndonesian: "Intuitif-Logis Extravert",
    characteristicName: "The Seeker",
    indonesianNickname: "Sang Pencari",
    mindsetGroup: "RESEARCHERS",
    quadra: "Alpha",
    dominantPole: "Extravert",
    rationalIrrational: "Irrational",
    primaryDichotomies: "Ekstravert, Irrasional, Logis, Intuitif",
    generalDescription: "Sangat dipenuhi rasa ingin tahu akademis yang membara terhadap segala penciptaan unik. Mereka adalah perintis mazhab sains baru, pencetus gagasan liar di batas realitas, menyukai diskusi intelektual murni, dan tidak peduli keuntungan material jangka pendek.",
    strengths: [
      "Spesialis pencipta konsep alternatif yang segar, orisinal, dan revolusioner",
      "Mampu mengaitkan berbagai teori ilmiah dari bidang yang sangat berjauhan",
      "Sangat menentang dogma kaku, birokrasi, dan tradisi kolot tanpa argumen logis",
      "Sikap optimis tinggi dan senang membagi penemuan baru secara demokratis"
    ],
    weaknesses: [
      "Sangat payah dalam urusan administratif berulang dan pengisian laporan berkala",
      "Kemampuan mengelola detail kebersihan fisik kamar/pakaian yang buruk",
      "Kurang sensitif terhadap penolakan etis emosional halus pasangan",
      "Memiliki kecenderungan cepat melupakan proyek yang sudah berhasil demi mencari misteri baru"
    ],
    dualTypeId: "SEI",
    dualName: "The Epicurean (SEI)",
    famousFigures: ["Dustin Hoffmann", "Albert Einstein", "Niels Bohr", "Dmitry Mendeleyev"],
    jobOptions: [
      "Peneliti Akademis / Ilmuwan Murni",
      "Pemikir Inovasi Produk R&D",
      "Perintis Sistem Bisnis Digital Baru",
      "Penulis Artikel Sains / Jurnalis Investigatif"
    ],
    modelJ: [
      {
        channelNumber: 1,
        functionSymbol: "I",
        name: "Personality Program (I)",
        description: "Potentiality Intuition",
        roleDescription: "Merasakan bakat unik objek, memetakan potensi alternatif masa depan, memecahkan teka-teki misteris."
      },
      {
        channelNumber: 2,
        functionSymbol: "L",
        name: "Creative Productive (L)",
        description: "Structural Thinking",
        roleDescription: "Meluncurkan klarifikasi ilmiah, merumuskan teori hukum matematika, membangun model alam raya."
      },
      {
        channelNumber: 3,
        functionSymbol: "R",
        name: "Vulnerable Point (R)",
        description: "Relational Feeling",
        roleDescription: "Sangat tidak peka pada penilaian subyektif cinta/benci orang terdekat, cemas dituduh melanggar tata krama."
      },
      {
        channelNumber: 4,
        functionSymbol: "S",
        name: "Suggestible (S)",
        description: "Self-perceptive Sensation",
        roleDescription: "Mendambakan perawatan fisik bergizi, kebersihan tempat tinggal, keindahan visual, dan kenyamanan santai dari luar."
      }
    ]
  },
  {
    typeId: "LII_RE",
    code: "L I",
    nameIndonesian: "Logis-Intuitif Introvert",
    characteristicName: "The Analyst",
    indonesianNickname: "Sang Analis",
    mindsetGroup: "RESEARCHERS",
    quadra: "Alpha",
    dominantPole: "Introvert",
    rationalIrrational: "Rational",
    primaryDichotomies: "Introvert, Rasional, Logis, Intuitif",
    generalDescription: "Sangat terstruktur, mandiri, dan berdedikasi penuh pada logika murni. Mereka berorientasi pada kebenaran objektif, bukan keuntungan kotor. Sangat tenang dan sopan, namun dapat menampilkan ketegasan prinsipil jika gagasan ilmiahnya diserang.",
    strengths: [
      "Kemampuan menyaring kebenaran logis secara ringkas, padat, dan runtut",
      "Disiplin diri yang mapan, membuat jadwal rutin secara terencana",
      "Andal dalam membedah esensi masalah teoritis secara mendalam",
      "Adil, demokratis, dan menolak metode pemaksaan otoriter kekuasaan"
    ],
    weaknesses: [
      "Kurang pandai menarik hati massa di panggung publik lewat humor (lemah ekspresi emosi luar)",
      "Sangat menentang pemaksaan kehendak fisik sewenang-wenang (volitional pressuring)",
      "Cenderung kaku dalam mencairkan kebekuan romantis dengan lawan jenis",
      "Bisa terkesan 'pintar tapi membosankan' saat mempresentasikan ide"
    ],
    dualTypeId: "ESE",
    dualName: "The Enthusiast (ESE)",
    famousFigures: ["Rene Descartes", "Marie Curie", "Dmitry Shostakovich", "Maximilien Robespierre"],
    jobOptions: [
      "Dosen Matematika / Fisika Teoritis",
      "Arsitek Struktur Sistem Software",
      "Analis Metodologi Penulisan Ilmiah",
      "Peneliti Lembaga Kajian Kebijakan Publik"
    ],
    modelJ: [
      {
        channelNumber: 1,
        functionSymbol: "L",
        name: "Personality Program (L)",
        description: "Structural Thinking",
        roleDescription: "Mengidentifikasi keterkaitan logis teoritis, menyingkirkan analisis emosional subyektif bias."
      },
      {
        channelNumber: 2,
        functionSymbol: "I",
        name: "Creative Productive (I)",
        description: "Potentiality Intuition",
        roleDescription: "Membedah esensi dari fenomena rumit, melahirkan gagasan konseptual orisinal penjelas misteri."
      },
      {
        channelNumber: 3,
        functionSymbol: "F",
        name: "Vulnerable Point (F)",
        description: "Volitional Sensation",
        roleDescription: "Sangat menderita saat dipaksa bergerak secara fisik kasar, benci kebrutalan dan perebutan pengaruh hierarki kekerasan."
      },
      {
        channelNumber: 4,
        functionSymbol: "E",
        name: "Suggestible (E)",
        description: "Emotional Feeling",
        roleDescription: "Sangat terhibur dan terbantu oleh keceriaan natural penuh kehangatan emosi, tawa bebas tanpa kepura-puraan."
      }
    ]
  },

  // SOCIALISTS (Sensing + Feeling / SF)
  {
    typeId: "ESE",
    code: "E S",
    nameIndonesian: "Etis-Sensorik Ekstravert",
    characteristicName: "The Enthusiast",
    indonesianNickname: "Sang Antusias",
    mindsetGroup: "SOCIALISTS",
    quadra: "Alpha",
    dominantPole: "Extravert",
    rationalIrrational: "Rational",
    primaryDichotomies: "Ekstravert, Rasional, Etis, Sensorik",
    generalDescription: "Sangat ceria, bersemangat, dan penuh kehangatan sosial. Mereka memperlakukan suasana hati yang baik seperti kepemilikan material berharga yang harus dibagikan secara sukarela ke sekitar. Ahli dalam merancang pesta makan makan yang nyaman, berbusana modis, dan menjaga harmoni sosial.",
    strengths: [
      "Pandai mencairkan ketegangan sosial dengan lelucon dan keceriaan konstan",
      "Andal dalam menyediakan kenyamanan fisik, hidangan lezat, dan estetika interior hangat",
      "Sangat loyal, rela menolong orang lain meskipun sedang sibuk luar biasa",
      "Bagus dalam mengelola kegiatan rekreasi, wisata kuliner, dan hiburan"
    ],
    weaknesses: [
      "Lemah dalam memprediksi jalannya waktu (lemah intuisi temporal), sering tergesa-gesa",
      "Mudah panik karena kekhawatiran masa depan yang tidak pasti",
      "Sering melakukan tindakan cepat sebelum berpikir konsekuensinya secara mendalam",
      "Sangat menentang kekasaran emosi atau penghinaan terhadap usaha tulusnya"
    ],
    dualTypeId: "LII",
    dualName: "The Analyst (LII)",
    famousFigures: ["Jules Verne", "Johann Strauss", "Aram Khachaturian", "Mikhail Baryshnikov"],
    jobOptions: [
      "Spesialis Humas / Manajer Event Organizer",
      "Restaurateur / Ahli Kuliner Kreatif",
      "Fasilitator Komunitas / Entertainer Seni",
      "Konselor Hubungan Masyarakat / Guru Anak Usia Dini"
    ],
    modelJ: [
      {
        channelNumber: 1,
        functionSymbol: "E",
        name: "Personality Program (E)",
        description: "Emotional Feeling",
        roleDescription: "Menggerakkan atmosfer emosi positif, meredakan ketegangan sosiokultural sekitar."
      },
      {
        channelNumber: 2,
        functionSymbol: "S",
        name: "Creative Productive (S)",
        description: "Self-perceptive Sensation",
        roleDescription: "Menyediakan kenyamanan indrawi lewat makanan bergizi tinggi, dekorasi estetis, dan perawatan tubuh."
      },
      {
        channelNumber: 3,
        functionSymbol: "T",
        name: "Vulnerable Point (T)",
        description: "Temporal Intuition",
        roleDescription: "Gugup terhadap perubahan rencana mendadak di masa depan, tidak peka memperkirakan laju efisiensi waktu."
      },
      {
        channelNumber: 4,
        functionSymbol: "L",
        name: "Suggestible (L)",
        description: "Structural Thinking",
        roleDescription: "Sangat mendambakan bimbingan logika rasional kaku, penjelasan teoritis terstruktur, dan analisis ilmiah."
      }
    ]
  },
  {
    typeId: "SEI",
    code: "S E",
    nameIndonesian: "Sensorik-Etis Introvert",
    characteristicName: "The Epicurean",
    indonesianNickname: "Sang Epikurian",
    mindsetGroup: "SOCIALISTS",
    quadra: "Alpha",
    dominantPole: "Introvert",
    rationalIrrational: "Irrational",
    primaryDichotomies: "Introvert, Irrasional, Etis, Sensorik",
    generalDescription: "Pecinta kedamaian hidup, keselarasan lingkungan, dan kenikmatan indrawi hari ini. Mereka menghindari perkelahian dengan cara apa pun, pandai menyulap setiap ketidaknyamanan menjadi candaan hangat, serta peka pada emosi halus kawan dekat.",
    strengths: [
      "Estetika berpakaian busana dan tata rias mandiri yang sangat anggun dan lezat dipandang",
      "Bakat kuliner berbumbu tepercaya dan penyediaan kenyamanan spasial instan",
      "Mampu meredakan perselisihan emosi dalam keluarga lewat mediasi intim",
      "Fleksibel, ramah, bersahabat, dan tidak memaksakan kehendak kaku"
    ],
    weaknesses: [
      "Benci sekali menghadapi pekerjaan birokrasi kaku, membosankan, dan rutin berat",
      "Kesulitan mendesain alokasi dana hemat (lemah logika bisnis praktis)",
      "Sering menolak merancang rencana jangka panjang karena takut dikekang komitmen",
      "Sengaja menghindari persaingan dominasi kekuasaan publik"
    ],
    dualTypeId: "ILE",
    dualName: "The Seeker (ILE)",
    famousFigures: ["Paul McCartney", "Silvia Kristel", "Marcello Mastroianni", "Danny De Vito"],
    jobOptions: [
      "Desainer Busana / Kurator Seni Visual",
      "Chef / Spesialis Roti & Pastry",
      "Penerjemah Bahasa / Terapis Pelayanan Sosial",
      "Ahli Desain Interior / Konsultan Estetika Kamar"
    ],
    modelJ: [
      {
        channelNumber: 1,
        functionSymbol: "S",
        name: "Personality Program (S)",
        description: "Self-perceptive Sensation",
        roleDescription: "Menikmati harmoni fisik saat ini, mengoptimalkan panca indera, menolak kekacauan eksternal."
      },
      {
        channelNumber: 2,
        functionSymbol: "E",
        name: "Creative Productive (E)",
        description: "Emotional Feeling",
        roleDescription: "Mengendalikan emosi secara ramah, menggunakan kejenakaan bersahabat mencegah pertengkaran."
      },
      {
        channelNumber: 3,
        functionSymbol: "P",
        name: "Vulnerable Point (P)",
        description: "Practical Thinking",
        roleDescription: "Merasa tersiksa dengan urusan manajemen angka kaku, efisiensi bisnis, audit data pembukuan keuangan."
      },
      {
        channelNumber: 4,
        functionSymbol: "I",
        name: "Suggestible (I)",
        description: "Potentiality Intuition",
        roleDescription: "Sangat bersyukur dan gembira bila dekat dengan orang cerdas pencetus ide unik visioner."
      }
    ]
  },
  {
    typeId: "SEE",
    code: "F R",
    nameIndonesian: "Sensorik-Etis Ekstravert",
    characteristicName: "The Leader",
    indonesianNickname: "Sang Pemimpin",
    mindsetGroup: "SOCIALISTS",
    quadra: "Gamma",
    dominantPole: "Extravert",
    rationalIrrational: "Irrational",
    primaryDichotomies: "Ekstravert, Irrasional, Etis, Sensorik",
    generalDescription: "Sangat berenergi, kharismatis, dan menyukai pengaruh kekuasaan. Mereka pandai membaca dan memanipulasi getaran emosional serta sentimen sosiorelasional di sekitarnya demi menggerakkan massa ke arah tujuan yang dicanangkan.",
    strengths: [
      "Kepemimpinan alami yang sangat berani, taktis, tegas, dan berwibawa",
      "Kepekaan membaca keterikatan relasional emosi cinta/benci orang lain",
      "Sangat optimis dalam menaklukkan rintangan nyata di depan mata",
      "Mudah membela dan menolong kawan yang sedang ditimpa musibah nyata"
    ],
    weaknesses: [
      "Benci jika diminta menyampaikan landasan alasan logis baku (lemah logika teoretis)",
      "Cenderung bertindak voluntaristik ('Jika saya tidak suka, saya tidak akan lakukan!')",
      "Kurang mahir dalam merencana masa depan jangka panjang secara teratur",
      "Sangat impulsif, bisa mengambil keputusan ekstrem secara serampangan"
    ],
    dualTypeId: "ILI",
    dualName: "The Critic (ILI)",
    famousFigures: ["Freddie Mercury", "Elvis Presley", "Elizabeth Taylor", "Mikhail Gorbachev"],
    jobOptions: [
      "Politisi / Pembina Komunitas Massa",
      "Pimpinan Negosiasi Kerjasama Bisnis",
      "Manajer Hubungan Masyarakat Skala Global",
      "Diplomat / Konsul Hubungan Internasional"
    ],
    modelJ: [
      {
        channelNumber: 1,
        functionSymbol: "F",
        name: "Personality Program (F)",
        description: "Volitional Sensation",
        roleDescription: "Menaruh pengaruh diri secara berani, mengontrol peta kekuatan spasial sekitar, kemauan dominatif."
      },
      {
        channelNumber: 2,
        functionSymbol: "R",
        name: "Creative Productive (R)",
        description: "Relational Feeling",
        roleDescription: "Memanipulasi simpati/antipati sosial sekitar, bertindak diplomatik taktis memanfaatkan kelemahan relasional."
      },
      {
        channelNumber: 3,
        functionSymbol: "L",
        name: "Vulnerable Point (L)",
        description: "Structural Thinking",
        roleDescription: "Sangat alergi terhadap paparan analisis sistematika teoritis berbelit, kesal ditegur pelanggaran regulasi formal."
      },
      {
        channelNumber: 4,
        functionSymbol: "T",
        name: "Suggestible (T)",
        description: "Temporal Intuition",
        roleDescription: "Mendambakan stabilitas filosofis penahan laju impulsivitasnya, butuh visi tren masa depan akurat."
      }
    ]
  },
  {
    typeId: "ESI",
    code: "R F",
    nameIndonesian: "Etis-Sensorik Introvert",
    characteristicName: "The Guardian",
    indonesianNickname: "Sang Pelindung",
    mindsetGroup: "SOCIALISTS",
    quadra: "Gamma",
    dominantPole: "Introvert",
    rationalIrrational: "Rational",
    primaryDichotomies: "Introvert, Rasional, Etis, Sensorik",
    generalDescription: "Sangat menjunjung tinggi kesetiaan moral, tradisi, dan integritas hubungan berteman. Mereka tenang dan tampak sopan dari jauh, namun menyimpan ketetapan kehendak baja untuk melindungi wilayah privatnya dan menghalau penipu tanpa kompromi.",
    strengths: [
      "Sangat waspada mendeteksi kebohongan moral dan kemunafikan orang asing",
      "Keteguhan menjaga persetujuan moral kawan dekat dan tradisi keluarga",
      "Daya juang hidup (stamina) yang luar biasa ulet mengasuh keluarga sendirian",
      "Sangat hemat, cermat mengelola keuangan rumah tangga saat inflasi melanda"
    ],
    weaknesses: [
      "Sulit membaca bakat dan kemampuan terpendam orang lain (lemah intuisi alternatif)",
      "Sangat rentan terhadap kepanikan ekonomi makro yang berganti cepat",
      "Dapat menyimpan dendam moral jangka panjang pada pengkhianat",
      "Cenderung mencurigai pasangan berselingkuh tanpa bukti logis yang kuat"
    ],
    dualTypeId: "LIE",
    dualName: "The Entrepreneur (LIE)",
    famousFigures: ["Leonardo Di Caprio", "Theodore Dreiser", "Robert De Niro", "John Travolta"],
    jobOptions: [
      "Pekerja Sosial Rehabilitasi Medis",
      "Konselor Moralitas / Pengasuh Panti Asuhan",
      "Jaksa Pemeriksa Pelanggaran Integritas Etika",
      "Manajer Pelayanan Perawatan Jasmani & Kejiwaan"
    ],
    modelJ: [
      {
        channelNumber: 1,
        functionSymbol: "R",
        name: "Personality Program (R)",
        description: "Relational Feeling",
        roleDescription: "Menjaga batas kesucian moralitas interpersonal, ikatan persahabatan, menyisihkan musuh moral."
      },
      {
        channelNumber: 2,
        functionSymbol: "F",
        name: "Creative Productive (F)",
        description: "Volitional Sensation",
        roleDescription: "Melaksanakan kehendak fisik melindungi kedamaian wilayah privat, ketangkasan bertahan hidup konkrit."
      },
      {
        channelNumber: 3,
        functionSymbol: "I",
        name: "Vulnerable Point (I)",
        description: "Potentiality Intuition",
        roleDescription: "Mudah ketakutan menghadapi keputusan alternatif baru yang tak berprediksi jelas, salah mengira kelebihan orang."
      },
      {
        channelNumber: 4,
        functionSymbol: "P",
        name: "Suggestible (P)",
        description: "Practical Thinking",
        roleDescription: "Sangat menghargai pasangan berpemikiran praktis handal yang mengajarinya komputerisasi modern dan efisiensi."
      }
    ]
  },

  // HUMANISTS (Intuition + Feeling / NF)
  {
    typeId: "EIE",
    code: "E T",
    nameIndonesian: "Etis-Intuitif Ekstravert",
    characteristicName: "The Performer",
    indonesianNickname: "Sang Pemeran",
    mindsetGroup: "HUMANISTS",
    quadra: "Beta",
    dominantPole: "Extravert",
    rationalIrrational: "Rational",
    primaryDichotomies: "Ekstravert, Rasional, Etis, Intuitif",
    generalDescription: "Memiliki emosi yang bergelora sangat intens bagai samudera drama tari. Mereka adalah seniman pembawa pesan murni, andal memikat kalbu massa di atas panggung, sangat intuitif membaca takdir masa depan, dan mendambakan cinta romantis murni.",
    strengths: [
      "Kemampuan teatrikal persuasif mengarahkan emosi massa secara memukau",
      "Firasat visioner tajam membaca jalannya peristiwa sosiogeografis masa depan",
      "Menaruh gairah seni sastra, puisi, teater, dan lukisan di tingkat profesional",
      "Mampu memotivasi dan mengerahkan pengikut menuju gagasan luhur mulia"
    ],
    weaknesses: [
      "Abai dan kacau pada pengelolaan kebutuhan fisik praktis jasmaniah (lemah sensorik estetis)",
      "Sangat sensitif terhadap kritik kecil, bisa merajuk berminggu-minggu dengan aksi diam",
      "Mudah terjatuh ke dalam ketegangan pesimisme kelam 'hari esok yang muram'",
      "Kesulitan menjaga stamina keteraturan tugas fisik manual housekeeping"
    ],
    dualTypeId: "LSI",
    dualName: "The Structurist (LSI)",
    famousFigures: ["Fyodor Chaliapin (singer)", "Dmitry Shostakovich", "William Shakespeare", "Victor Hugo"],
    jobOptions: [
      "Aktor Teater / Sutradara Seni Drama",
      "Pimpinan Gerakan Politik Kemanusiaan",
      "Guru Bahasa / Pengajar Teori Sastra",
      "Spesialis Humas Inspiratif / Motivator Publik"
    ],
    modelJ: [
      {
        channelNumber: 1,
        functionSymbol: "E",
        name: "Personality Program (E)",
        description: "Emotional Feeling",
        roleDescription: "Melahirkan ekspresi emosi luhur yang membakar hati, peka pada keintiman getaran jiwa sesama."
      },
      {
        channelNumber: 2,
        functionSymbol: "T",
        name: "Creative Productive (T)",
        description: "Temporal Intuition",
        roleDescription: "Meluncurkan ramalan imajinatif masa depan puitis, mendesain skenario perjalanan sejarah fiksi."
      },
      {
        channelNumber: 3,
        functionSymbol: "S",
        name: "Vulnerable Point (S)",
        description: "Self-perceptive Sensation",
        roleDescription: "Sangat cemas menghadapi urusan medis fisik, kebersihan makanan piring, atau ketidaksesuaian serasi warna baju."
      },
      {
        channelNumber: 4,
        functionSymbol: "L",
        name: "Suggestible (L)",
        description: "Structural Thinking",
        roleDescription: "Mendambakan pelukan regulasi logis rasional, analisis sistem kaku penyeimbang gejolak jiwanya."
      }
    ]
  },
  {
    typeId: "IEI",
    code: "T E",
    nameIndonesian: "Intuitif-Etis Introvert",
    characteristicName: "The Romantic",
    indonesianNickname: "Sang Romantis",
    mindsetGroup: "HUMANISTS",
    quadra: "Beta",
    dominantPole: "Introvert",
    rationalIrrational: "Irrational",
    primaryDichotomies: "Introvert, Irrasional, Etis, Intuitif",
    generalDescription: "Sangat lembut, anggun, dan dilingkupi imajinasi puitis yang indah. Mereka mengalir bersama sungai sang waktu, peka mengendus peluang kesuksesan kawan dekat, menyukai dekorasi kria buatan tangan, dan membenci kerja keras berlarut-larut.",
    strengths: [
      "Kepakaan rasa empati mempesona meraba dinamika perasaan duka lara sesama",
      "Imajinasi visioner kaya melahirkan puisi, melodi puitis, dan karangan fiksi",
      "Sikap lemah lembut, sopan satun natural yang memikat perhatian orang lain",
      "Sangat andal merancang kegiatan pesta kreatif estetik buatan tangan"
    ],
    weaknesses: [
      "Sangat tidak menyukai dan kesulitan melakukan pekerjaan pragmatis fisik kaku (lemah logik bisnis)",
      "Boros, sulit mengontrol pengeluaran dana hemat, menyukai barang unik nirguna",
      "Sering menolak mengambil peran kepemimpinan fisik tegas",
      "Kehidupan praktis rumah tangga yang cenderung tidak rapi teratur"
    ],
    dualTypeId: "SLE",
    dualName: "The Organizer (SLE)",
    famousFigures: ["Frederic Chopin", "Hans Christian Andersen", "Ray Bradbury", "Yuri Gagarin"],
    jobOptions: [
      "Novelis / Penulis Dongeng Fantasi",
      "Tour Guide / Pemandu Wisata Kebudayaan",
      "Jurnalis Sineas Dokumenter / Presenter",
      "Psikolog Terapi Kesenian / Seni Musik"
    ],
    modelJ: [
      {
        channelNumber: 1,
        functionSymbol: "T",
        name: "Personality Program (T)",
        description: "Temporal Intuition",
        roleDescription: "Mengendap di dalam dunia fantasi pribadi, melihat aliran takdir peristiwa, puitis murni."
      },
      {
        channelNumber: 2,
        functionSymbol: "E",
        name: "Creative Productive (E)",
        description: "Emotional Feeling",
        roleDescription: "Mengungkapkan perasaan secara bebas gembira atau sedih di hadapan kerabat, menceritakan masalah dengan dramatis."
      },
      {
        channelNumber: 3,
        functionSymbol: "P",
        name: "Vulnerable Point (P)",
        description: "Practical Thinking",
        roleDescription: "Sangat kelabakan mengurus bisnis angka hitungan kotor, benci tuntutan efisiensi kerja manual yang menjemukan."
      },
      {
        channelNumber: 4,
        functionSymbol: "F",
        name: "Suggestible (F)",
        description: "Volitional Sensation",
        roleDescription: "Merindukan tuntunan kemauan keras pemimpin kokoh berwiwaba yang mengaturnya secara pasti."
      }
    ]
  },
  {
    typeId: "IEE",
    code: "I R",
    nameIndonesian: "Intuitif-Etis Ekstravert",
    characteristicName: "The Initiator",
    indonesianNickname: "Sang Inisiator",
    mindsetGroup: "HUMANISTS",
    quadra: "Delta",
    dominantPole: "Extravert",
    rationalIrrational: "Irrational",
    primaryDichotomies: "Ekstravert, Irrasional, Etis, Intuitif",
    generalDescription: "Sangat berseri, jenaka, dan penuh antusiasme menemukan keunikan bakat terpendam sesama. Mereka membenci rutinitas membosankan, senang meluncurkan gurauan jenaka, bertindak fleksibel demi kompromi persahabatan, dan menghargai orisinalitas.",
    strengths: [
      "Mendeteksi potensi orisinalitas ide dan talenta seseorang secara instan dan tepat",
      "Mudah menjalin persahabatan baru, fasilitator sosialisasi yang luhur",
      "Sangat gigih memperjuangkan kebebasan ekspresi tanpa batas hierarki kaku",
      "Sangat murah hati menawarkan solusi alternatif kompromistis di saat konflik asmara"
    ],
    weaknesses: [
      "Sangat lemah dalam kepengurusan administrasi, pendelegasian birokrasi, dan laporan angka kaku",
      "Cenderung tidak disiplin waktu, mudah melalaikan jadwal yang sudah disepakati",
      "Cepat bosan pada rutinitas operasional harian yang menjenuhkan",
      "Sering melupakan barang bawaan pribadi karena pikiran terlalu asyik mengembara"
    ],
    dualTypeId: "SLI",
    dualName: "The Craftsman (SLI)",
    famousFigures: ["Wolfgang Amadeus Mozart", "Whoopi Goldberg", "Mark Twain", "Nikita Khrushchev"],
    jobOptions: [
      "Psikolog Konseling Karir & Potensi",
      "Penemu Bakat Seni / Produser Musik Kreatif",
      "Pemasar Konten Kreatif / Pengiklan Inovatif",
      "Wirausahawan Bidang Produk Kreatif / Jurnalis Bebas"
    ],
    modelJ: [
      {
        channelNumber: 1,
        functionSymbol: "I",
        name: "Personality Program (I)",
        description: "Potentiality Intuition",
        roleDescription: "Eksplorasi terus menerus peluang keunikan masa depan, menolak kekonservatifan tradisi kaku."
      },
      {
        channelNumber: 2,
        functionSymbol: "R",
        name: "Creative Productive (R)",
        description: "Relational Feeling",
        roleDescription: "Merespon permintaan hubungan sosial dekat dengan hangat, merakit resolusi kompromis asmara."
      },
      {
        channelNumber: 3,
        functionSymbol: "L",
        name: "Vulnerable Point (L)",
        description: "Structural Thinking",
        roleDescription: "Sangat tersiksa menghadapi instruksi logis kaku komputerisasi, analisis struktur data kaku hierarki kantor."
      },
      {
        channelNumber: 4,
        functionSymbol: "S",
        name: "Suggestible (S)",
        description: "Self-perceptive Sensation",
        roleDescription: "Membutuhkan perawatan spasial fisik, pemeliharaan stamina, kebersihan dan kerapian rumah dari pasangannya."
      }
    ]
  },
  {
    typeId: "FII",
    code: "R I",
    nameIndonesian: "Etis-Intuitif Introvert",
    characteristicName: "The Psychologist",
    indonesianNickname: "Sang Psikolog",
    mindsetGroup: "HUMANISTS",
    quadra: "Delta",
    dominantPole: "Introvert",
    rationalIrrational: "Rational",
    primaryDichotomies: "Introvert, Rasional, Etis, Intuitif",
    generalDescription: "Sangat hening, tulus, dan memiliki kedalaman moral yang suci. Mereka selalu mencari nilai-nilai kebajikan sejati di dalam jiwa manusia, menghindari perselisihan lewat perdamaian (lean peace), sangat toleran, namun gigih memperjuangkan keadilan moral batin.",
    strengths: [
      "Kepekaan psikologis terdalam mengerti rasa bersalah moral batiniah orang lain",
      "Pendengar yang sangat setia dan sabar menanggung beban batin kerabat dekat",
      "Pribadi yang patut diteladani secara moral, tulus, dan anti-kekerasan fisik",
      "Ulet menekuni proses swasunting spiritual dan pembersihan moral batinnya"
    ],
    weaknesses: [
      "Sangat menentang segala bentuk pemaksaan kehendak dominasi fisik (lemah sensorik volisional)",
      "Sering menanggung beban kelelahan batin ekstrem karena tidak sanggup menolak permintaan tolong",
      "Kesulitan menghadapi atasan kantor yang berpemikiran utilitarian dingin dan kasar",
      "Bisa berubah menjadi sosok penceramah yang menceramahi aturan moral secara membosankan"
    ],
    dualTypeId: "LSE",
    dualName: "The Professional (LSE)",
    famousFigures: ["Jeremy Irons", "Vincent Van Gogh", "Fyodor Dostoyevsky", "Alexander Solzhenitsyn"],
    jobOptions: [
      "Psikoterapis / Konselor Bimbingan Rohani",
      "Guru Humaniora / Pendidik Nilai Kemanusiaan",
      "Pegiat Kemanusiaan Jembatan Perdamaian",
      "Penulis Buku Pengembangan Kepribadian Spiritual"
    ],
    modelJ: [
      {
        channelNumber: 1,
        functionSymbol: "R",
        name: "Personality Program (R)",
        description: "Relational Feeling",
        roleDescription: "Menjaga keharmonisan nurani terdalam, moralitas batin suci, mengusahakan perdamaian tanpa konflik."
      },
      {
        channelNumber: 2,
        functionSymbol: "I",
        name: "Creative Productive (I)",
        description: "Potentiality Intuition",
        roleDescription: "Mencari kebaikan unik dan bakat tak terlihat di balik sisi tergelap manusia runtuh moral."
      },
      {
        channelNumber: 3,
        functionSymbol: "F",
        name: "Vulnerable Point (F)",
        description: "Volitional Sensation",
        roleDescription: "Sangat terluka terhadap tindakan pemaksaan fisik, konfrontasi kekuasaan, dan kompetisi kotor hierarki jabatan."
      },
      {
        channelNumber: 4,
        functionSymbol: "P",
        name: "Suggestible (P)",
        description: "Practical Thinking",
        roleDescription: "Sangat bersyukur dipandu secara santun oleh pasangan cerdas efisien yang mengajarinya urusan teknis material produktif."
      }
    ]
  }
];
