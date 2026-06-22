import { Question } from "./types";

export const questionBank: Question[] = [
  // LINE 1: Extraversion (10-45) vs Introversion (55-90)
  // LINE 2: Rationality (10-45) vs Irrationality (55-90)
  // LINE 3: Feeling (10-45) vs Thinking (55-90)
  // LINE 4: Sensation (10-45) vs Intuition (55-90)

  // COLUMN I
  {
    id: "col1_q1",
    column: 1,
    line: 1,
    questionText: "Bantuan dan Interaksi Sosial",
    optionA: {
      text: "Saya akan dengan mudah mendekati orang yang tidak saya kenal dengan baik.",
      description: "Menunjukkan sifat terbuka dan inisiatif sosial (Ekstraversi)."
    },
    optionB: {
      text: "Saya lebih memilih menahan ketidaknyamanan daripada meminta bantuan orang lain.",
      description: "Menunjukkan kemandirian internal dan keengganan berinteraksi (Introversi)."
    }
  },
  {
    id: "col1_q2",
    column: 1,
    line: 2,
    questionText: "Fokus dan Pergantian Tugas",
    optionA: {
      text: "Saya merasa sulit untuk beralih ke tugas lain, keharusan melakukan itu membuat saya frustrasi.",
      description: "Menunjukkan keteraturan dan kebutuhan perencanaan (Rasionalitas)."
    },
    optionB: {
      text: "Saya dapat dengan mudah melakukan multitasking, situasi seperti itu normal bagi saya.",
      description: "Menunjukkan fleksibilitas tinggi dan adaptabilitas spontan (Irrasionalitas)."
    }
  },
  {
    id: "col1_q3",
    column: 1,
    line: 3,
    questionText: "Respon Terhadap Berita Buruk",
    optionA: {
      text: "Kabar buruk langsung mempengaruhi tidur saya dan membuat pikiran saya tidak tenang.",
      description: "Sensitivitas emosional yang tinggi terhadap lingkungan sekitar (Feeling)."
    },
    optionB: {
      text: "Tidur saya jarang sekali terganggu hanya karena masalah harian yang terjadi.",
      description: "Mampu memisahkan emosi dengan realitas analitis secara objektif (Thinking)."
    }
  },
  {
    id: "col1_q4",
    column: 1,
    line: 4,
    questionText: "Sikap Terhadap Masa Depan",
    optionA: {
      text: "Ketidakpastian masa depan tidak mengkhawatirkan saya; hal tak terduga selalu terjadi.",
      description: "Menghayati kehidupan dari momen ke momen secara konkret (Sensorik/Sensation)."
    },
    optionB: {
      text: "Masa depan membuat saya cemas: saya mudah membayangkan banyak masalah yang mungkin terjadi.",
      description: "Memiliki kebiasaan memprediksi kemungkinan, imajinatif dan visioner (Intuisi)."
    }
  },

  // COLUMN II
  {
    id: "col2_q1",
    column: 2,
    line: 1,
    questionText: "Reaksi Terhadap Situasi Tidak Menyenangkan",
    optionA: {
      text: "Saya tidak akan mentoleransinya dan akan mengubah situasi tersebut demi keuntungan saya.",
      description: "Aktif bertindak keluar untuk memodifikasi lingkungan (Ekstraversi)."
    },
    optionB: {
      text: "Saya akan mencoba menyesuaikan diri dan beradaptasi dengan situasi tersebut.",
      description: "Lebih suka menyesuaikan diri dengan keadaan eksternal yang ada (Introversi)."
    }
  },
  {
    id: "col2_q2",
    column: 2,
    line: 2,
    questionText: "Gerakan Spontan",
    optionA: {
      text: "Saat melompati selokan kecil atau genangan air, saya mengambil langkah pertama dengan kaki kanan.",
      description: "Kecenderungan fisik yang terstruktur dan teratur (Rasionalitas)."
    },
    optionB: {
      text: "Saat melompati selokan kecil atau genangan air, saya mengambil langkah pertama dengan kaki kiri.",
      description: "Kecenderungan fisik yang dinamis dan impulsif spasi-temporal (Irrasionalitas)."
    }
  },
  {
    id: "col2_q3",
    column: 2,
    line: 3,
    questionText: "Sikap saat Teman Tidak Menyapa",
    optionA: {
      text: "Hal itu membuat saya sedih; saya langsung mengingat apakah saya telah melakukan kesalahan padanya.",
      description: "Mengutamakan harmoni relasi interpersonal secara emosional (Feeling)."
    },
    optionB: {
      text: "Saya tidak terlalu peduli, dia mungkin hanya sedang terganggu oleh hal lain.",
      description: "Menganalisis motif secara logis tanpa melibatkan kecemasan emosional diri (Thinking)."
    }
  },
  {
    id: "col2_q4",
    column: 2,
    line: 4,
    questionText: "Kerapian Meja Makan",
    optionA: {
      text: "Meja dapur yang berantakan merusak selera makan saya; saya akan membersihkannya sebelum makan.",
      description: "Sangat peka terhadap kebersihan, kenyamanan fisik seketika (Sensation)."
    },
    optionB: {
      text: "Saya tidak akan membuang waktu untuk membersihkannya, meskipun saya lebih suka meja bersih.",
      description: "Tidak terlalu terpaku pada detail fisik eksternal, pikiran sering mengembara (Intuition)."
    }
  },

  // COLUMN III
  {
    id: "col3_q1",
    column: 3,
    line: 1,
    questionText: "Deskripsi Sebuah Kota",
    optionA: {
      text: "Saya akan menyebutkan 'Gedung tinggi, jalan lebar dengan banyak mobil, taman hiburan'.",
      description: "Fokus pada objek luar yang konkret, dinamis dan eksploratf (Ekstraversi)."
    },
    optionB: {
      text: "Saya akan berpikir 'Saya tidak suka kota besar yang bising dan macet, di sana saya merasa tersesat'.",
      description: "Fokus pada persepsi subyektif internal dan kenyamanan pribadi (Introversi)."
    }
  },
  {
    id: "col3_q2",
    column: 3,
    line: 2,
    questionText: "Perencanaan Aktivitas Harian",
    optionA: {
      text: "Hidup saya lebih mudah ketika saya menjadwalkan aktivitas harian saya secara rinci.",
      description: "Merasa aman ketika segala sesuatu berjalan sesuai jadwal yang pasti (Rasionalitas)."
    },
    optionB: {
      text: "Saya tidak merencanakan sebelumnya: sesuatu bisa terjadi yang membuat rencana tidak berguna.",
      description: "Lebih senang bertindak spontan mengikuti arus kejadian (Irrasionalitas)."
    }
  },
  {
    id: "col3_q3",
    column: 3,
    line: 3,
    questionText: "Membaca Suasana Hati Orang Lain",
    optionA: {
      text: "Saya bisa mengetahui suasana hati orang dari petunjuk sekilas seperti tatapan mata atau kesunyian.",
      description: "Memiliki radar emosi yang sangat halus dan empatis terhadap orang (Feeling)."
    },
    optionB: {
      text: "Kemampuan saya menebak suasana hati orang cukup buruk dan sering kali salah tebak.",
      description: "Lebih fokus pada fakta objektif daripada membaca nuansa emosi halus (Thinking)."
    }
  },
  {
    id: "col3_q4",
    column: 3,
    line: 4,
    questionText: "Menikmati Makanan",
    optionA: {
      text: "Saya suka menikmati setiap gigitan, merasakan rasa dan aromanya, serta makan perlahan.",
      description: "Sangat menghargai sensasi fisik dari indera pengecap secara sadar (Sensation)."
    },
    optionB: {
      text: "Saya biasanya memikirkan hal lain saat makan, dan makan dengan cepat.",
      description: "Makan dipandang sebagai rutinitas belaka, pikiran melayang di alam ide (Intuition)."
    }
  },

  // COLUMN IV
  {
    id: "col4_q1",
    column: 4,
    line: 1,
    questionText: "Berbicara Dengan Orang Asing",
    optionA: {
      text: "Saya dapat dengan mudah masuk ke dalam peran orang yang ramah dan ramah tamah.",
      description: "Mudah mencairkan suasana dan menampilkan ekspresi sosial yang hangat (Ekstraversi)."
    },
    optionB: {
      text: "Saya merasa tidak nyaman bersikap terbuka; saya kesulitan berbasa-basi dan memuji.",
      description: "Sangat menjaga jarak psikologis, enggan berbasa-basi demi kesopanan kosong (Introversi)."
    }
  },
  {
    id: "col4_q2",
    column: 4,
    line: 2,
    questionText: "Pekerjaan yang Terbengkalai",
    optionA: {
      text: "Saya merasa sangat frustrasi ketika tidak bisa menyelesaikan pekerjaan saya, bahkan yang membosankan.",
      description: "Sangat menjunjung tinggi penyelesaian tugas dan hasil akhir yang konkret (Rasionalitas)."
    },
    optionB: {
      text: "Hal itu tidak mengganggu saya; saya akan beralih ke tugas lain yang lebih menarik.",
      description: "Lebih mementingkan petualangan eksplorasi proses daripada sekadar garis finish (Irrasionalitas)."
    }
  },
  {
    id: "col4_q3",
    column: 4,
    line: 3,
    questionText: "Stabilitas Suasana Hati Diri",
    optionA: {
      text: "Suasana hati saya mudah berubah; saya bisa berpindah dari gembira ke sedih karena hal sepele.",
      description: "Kehidupan emosional yang aktif dan mudah dipengaruhi getaran emosi (Feeling)."
    },
    optionB: {
      text: "Suasana hati saya stabil; tidak mudah untuk membuat saya kehilangan keseimbangan diri.",
      description: "Mempertahankan kendali logis atas emosi sehingga tetap tenang (Thinking)."
    }
  },
  {
    id: "col4_q4",
    column: 4,
    line: 4,
    questionText: "Membersihkan Kamar atau Tempat Kerja",
    optionA: {
      text: "Saya membersihkan tempat tinggal/kerja saya dengan perasaan puas dan gembira.",
      description: "Menyukai ketertiban estetis, kebersihan, dan keselarasan tempat tinggal (Sensation)."
    },
    optionB: {
      text: "Hanya jika sangat mendesak, tapi saya sebenarnya tidak pernah menikmati tugas ini.",
      description: "Kurang tertarik pada detail housekeeping kasar fisik, abai pada kerapian (Intuition)."
    }
  },

  // COLUMN V
  {
    id: "col5_q1",
    column: 5,
    line: 1,
    questionText: "Pesta Besar vs Lingkaran Kecil",
    optionA: {
      text: "Saya suka menghabiskan waktu di pesta-pesta yang besar dan bising.",
      description: "Mendapat energi dari keramaian dan atmosfer meriah (Ekstraversi)."
    },
    optionB: {
      text: "Saya lebih suka berkumpul dalam lingkaran kecil bersama teman-teman dekat.",
      description: "Energi diisi kembali melalui percakapan mendalam berjarak dekat (Introversi)."
    }
  },
  {
    id: "col5_q2",
    column: 5,
    line: 2,
    questionText: "Keterikatan Pada Kebiasaan",
    optionA: {
      text: "Saya memiliki kebiasaan yang sangat saya lestarikan dan rutin mengulang tindakan yang sama.",
      description: "Suka keteraturan yang mantap, jadwal yang konsisten dan stabil (Rasionalitas)."
    },
    optionB: {
      text: "Saya menghindari rutinitas dan sering kali dicap sebagai orang yang tidak terduga.",
      description: "Respons terhadap situasi bersifat situasional, benci rutinitas kaku (Irrasionalitas)."
    }
  },
  {
    id: "col5_q3",
    column: 5,
    line: 3,
    questionText: "Ketertarikan Utama dalam Hidup",
    optionA: {
      text: "Kehalusan hubungan manusiawi dan motif di balik tindakan orang lain.",
      description: "Sangat berminat pada aspek kemanusiaan, moralitas, rasa cinta dan benci (Feeling)."
    },
    optionB: {
      text: "Mesin, teknologi, penelitian ilmiah, teori, atau prosedur operasional.",
      description: "Lebih tertarik pada fakta ilmiah objektif, hukum alam, kegunaan praktis (Thinking)."
    }
  },
  {
    id: "col5_q4",
    column: 5,
    line: 4,
    questionText: "Detail Kecil Pada Pakaian",
    optionA: {
      text: "Detail kecil seperti noda di lengan baju atau kancing longgar langsung mengganggu saya.",
      description: "Sensitivitas tinggi terhadap keselarasan fisik, kerapihan, dan penampilan diri (Sensation)."
    },
    optionB: {
      text: "Hal-hal kecil seperti noda di lengan atau kancing longgar seringkali tidak saya sadari.",
      description: "Abai pada detail jasmani karena perhatian teralih ke konsep yang lebih besar (Intuition)."
    }
  },

  // COLUMN VI
  {
    id: "col6_q1",
    column: 6,
    line: 1,
    questionText: "Gaya Menghabiskan Liburan",
    optionA: {
      text: "Suka berpergian ke berbagai kota, mengunjungi museum, bioskop, atau tempat wisata ramai.",
      description: "Menyerap impresi dunia luar dengan aktif bertualang (Ekstraversi)."
    },
    optionB: {
      text: "Menghabiskan waktu dengan tenang di tepi sungai atau danau, dalam keheningan.",
      description: "Menikmati kedamaian bathin dan kontemplasi diri jauh dari keributan (Introversi)."
    }
  },
  {
    id: "col6_q2",
    column: 6,
    line: 2,
    questionText: "Masalah Utama yang Sering Dialami",
    optionA: {
      text: "Saya sering merasa kekurangan kemampuan untuk santai dan malah merasa terlalu tegang.",
      description: "Ketegangan mental karena keinginan kuat menjaga kendali dan kontrol terencana (Rasionalitas)."
    },
    optionB: {
      text: "Saya sering kekurangan konsentrasi; saya lebih suka santai daripada terus stres untuk jangka panjang.",
      description: "Mengikuti gelombang energi yang naik-turun, membiarkan diri terbawa suasana (Irrasionalitas)."
    }
  },
  {
    id: "col6_q3",
    column: 6,
    line: 3,
    questionText: "Perilaku Sosial yang Tepat",
    optionA: {
      text: "Sangat mudah bagi saya untuk mengenali perilaku yang pantas dalam berbagai situasi sosial.",
      description: "Memiliki kepekaan etika kesopanan, keselarasan sosiokultural yang baik (Feeling)."
    },
    optionB: {
      text: "Sulit bagi saya untuk bersikap luwes atau mengetahui aturan kepantasan sosial yang berbelit.",
      description: "Lebih mengutamakan kebenaran logis transparan daripada sekadar tata krama sosial (Thinking)."
    }
  },
  {
    id: "col6_q4",
    column: 6,
    line: 4,
    questionText: "Apresiasi Terhadap Karya Seni",
    optionA: {
      text: "Saya pertama-tama akan memperhatikan detail kecil, lalu melihat karya tersebut secara keseluruhan.",
      description: "Menangkap realitas dari kepingan detail fisik yang konkret (Sensation)."
    },
    optionB: {
      text: "Saya akan mengapresiasi gambar secara utuh sebagai satu kesatuan terlebih dahulu, baru ke detail.",
      description: "Melihat makna simbolis global atau 'jiwa' di balik karya tersebut (Intuition)."
    }
  },

  // COLUMN VII
  {
    id: "col7_q1",
    column: 7,
    line: 1,
    questionText: "Arus Informasi Media",
    optionA: {
      text: "Aliran informasi konstan lewat radio, TV, dan sosial media adalah sesuatu yang sangat saya butuhkan.",
      description: "Haus akan stimulus dari luar untuk tetap terhubung dengan dunia ramai (Ekstraversi)."
    },
    optionB: {
      text: "Membuat saya lelah, dan saya secara berkala bermimpi menghabiskan waktu tenang jauh dari media.",
      description: "Membutuhkan detoksifikasi informasi eksternal untuk ketenangan jiwa (Introversi)."
    }
  },
  {
    id: "col7_q2",
    column: 7,
    line: 2,
    questionText: "Pemicu Kesulitan Tidur Malam",
    optionA: {
      text: "Musik keras di apartemen tetangga sebelah rumah.",
      description: "Sangat terganggu oleh gangguan sensorik langsung di sekitarnya (Rasionalitas/Sensing)."
    },
    optionB: {
      text: "Rasa tidak nyaman dari ranjang tumpuan tidur.",
      description: "Kurang toleran terhadap rincian ketidaksesuaian spasia (Irrasionalitas/Intuition)."
    }
  },
  {
    id: "col7_q3",
    column: 7,
    line: 3,
    questionText: "Ketika Masalah Terjadi",
    optionA: {
      text: "Saya pergi menemui teman-teman yang bisa mendukung saya secara emosional di masa sulit.",
      description: "Mencari kehangatan cinta kasih dan pelukan empati dari sesama (Feeling)."
    },
    optionB: {
      text: "Saya menarik diri ke dalam diri sendiri dan menghadapinya sendiri secara mandiri.",
      description: "Menyelesaikan masalah secara analitis kepala dingin tanpa membebani orang lain (Thinking)."
    }
  },
  {
    id: "col7_q4",
    column: 7,
    line: 4,
    questionText: "Sikap Terhadap Peluang",
    optionA: {
      text: "Lebih baik memegang satu burung di tangan (yang sudah pasti didapat).",
      description: "Mengutamakan fakta riil sekarang, praktis dan tidak berisiko (Sensation)."
    },
    optionB: {
      text: "Lebih baik mengejar dua burung di dalam semak-semak (peluang besar yang belum pasti).",
      description: "Tertarik pada prospek masa depan, eksperimental dan berani mendayagunakan potensi (Intuition)."
    }
  },

  // COLUMN VIII
  {
    id: "col8_q1",
    column: 8,
    line: 1,
    questionText: "Mencari Barang di Toko",
    optionA: {
      text: "Saya akan langsung meminta bantuan pramuniaga untuk mencarikan.",
      description: "Mudah berkoordinasi secara aktif dengan agen di luar diri (Ekstraversi)."
    },
    optionB: {
      text: "Saya akan berusaha sebaik mungkin mencari barang tersebut sendiri sebelum meminta bantuan.",
      description: "Mandiri, tertutup, dan mengandalkan navigasi internal diri sendiri (Introversi)."
    }
  },
  {
    id: "col8_q2",
    column: 8,
    line: 2,
    questionText: "Karakter Fisik Gerakan",
    optionA: {
      text: "Gerakan saya cenderung tajam dan tegas daripada lembut dan membulat.",
      description: "Karakteristik motorik rasional yang mantap dan linear (Rasionalitas)."
    },
    optionB: {
      text: "Gerakan saya cenderung lembut dan mengalir secara alami.",
      description: "Karakteristik motorik yang elastis, luwes, dan situasional (Irrasionalitas)."
    }
  },
  {
    id: "col8_q3",
    column: 8,
    line: 3,
    questionText: "Reaksi Mendengar Tragedi Orang Lain",
    optionA: {
      text: "Saya langsung berempati mendalam, bahkan ketika saya tidak mengenal mereka secara dekat.",
      description: "Ikut merasakan penderitaan orang secara tulus, berhati lembut (Feeling)."
    },
    optionB: {
      text: "Saya menganggap situasi tersebut secara filosofis, karena hal seperti itu memang biasa dalam hidup.",
      description: "Tetap obyektif, memandang takdir secara rasional logis tanpa larut dalam nestapa (Thinking)."
    }
  },
  {
    id: "col8_q4",
    column: 8,
    line: 4,
    questionText: "Mengingat Detail Fisik",
    optionA: {
      text: "Saya dengan sangat mudah mengingat detail pemandangan, wajah baru, atau elemen pakaian orang.",
      description: "Akurasi ingatan sensorik yang luar biasa terhadap detail dunia visual (Sensation)."
    },
    optionB: {
      text: "Saya hampir tidak pernah bisa mengingat detail kecil secara akurat seusai pertemuan.",
      description: "Abstraksi ingatan tinggi, ingatan berupa impresi general dan makna esensi saja (Intuition)."
    }
  },

  // COLUMN IX
  {
    id: "col9_q1",
    column: 9,
    line: 1,
    questionText: "Setelah Mulai Bekerja di Tempat Baru",
    optionA: {
      text: "Dalam sebulan saya sudah mengenal semua orang termasuk di departemen lain.",
      description: "Jejaring sosial meluas dengan cepat karena minat luar yang tinggi (Ekstraversi)."
    },
    optionB: {
      text: "Bahkan setahun kemudian, saya hanya mengenal mereka yang berhubungan langsung dengan saya.",
      description: "Hubungan intim berfokus pada ruang lingkup kerja yang sangat terbatas (Introversi)."
    }
  },
  {
    id: "col9_q2",
    column: 9,
    line: 2,
    questionText: "Gaya Eksekusi Tindakan",
    optionA: {
      text: "Saya menargetkan untuk merencanakan tindakan saya dan mengalokasikan sumber daya sebelumnya.",
      description: "Suka mengendalikan proses dengan rencana tindakan yang komprehensif (Rasionalitas)."
    },
    optionB: {
      text: "Saya tidak mengikat diri pada skema tertentu dan bertindak tanpa rencana terjadwal.",
      description: "Lebih senang improvisasi kreatif sesuai tuntutan momen (Irrasionalitas)."
    }
  },
  {
    id: "col9_q3",
    column: 9,
    line: 3,
    questionText: "Ketika Sahabat Sedang Kesusahan",
    optionA: {
      text: "Saya akan mengekspresikan simpati, memberi dukungan emosional meskipun jelas teman saya bersalah.",
      description: "Empati dan penerimaan emosional penuh tanpa syarat (Feeling)."
    },
    optionB: {
      text: "Saya membantu dengan menganalisis kesalahan yang membawa mereka ke situasi tersebut secara jujur.",
      description: "Menawarkan perbaikan logis struktural agar tidak jatuh di lubang yang sama (Thinking)."
    }
  },
  {
    id: "col9_q4",
    column: 9,
    line: 4,
    questionText: "Penilaian Orang Lain Terhadap Anda",
    optionA: {
      text: "Sebagai seorang realis berpikiran sehat dan praktis.",
      description: "Melihat realitas apa adanya, realistis, pragmatis, menyukai hal berguna langsung (Sensation)."
    },
    optionB: {
      text: "Sebagai seorang pemimpi yang sering melamun.",
      description: "Suka berimajinasi, romantis, dipenuhi dengan ide-ide visioner abstrak (Intuition)."
    }
  },

  // COLUMN X
  {
    id: "col10_q1",
    column: 10,
    line: 1,
    questionText: "Berada di Tengah Orang Asing",
    optionA: {
      text: "Saya dengan mudah memulai percakapan dan mencoba melibatkan orang lain.",
      description: "Mengambil kendali atmosfer sosial secara ramah dan proaktif (Ekstraversi)."
    },
    optionB: {
      text: "Saya menunggu orang lain untuk memulai pembicaraan terlebih dahulu.",
      description: "Menunggu dipanggil, bersikap pasif-reseptif dalam pergaulan asing (Introversi)."
    }
  },
  {
    id: "col10_q2",
    column: 10,
    line: 2,
    questionText: "Kata yang Paling Menggambarkan Perilaku Anda",
    optionA: {
      text: "Sistematis.",
      description: "Teratur, konsisten, menyelesaikan apa yang telah dimulai (Rasionalitas)."
    },
    optionB: {
      text: "Spontan.",
      description: "Fleksibel, adaptif, terpicu oleh ketertarikan sesaat (Irrasionalitas)."
    }
  },
  {
    id: "col10_q3",
    column: 10,
    line: 3,
    questionText: "Tingkat Emosionalitas Diri",
    optionA: {
      text: "Cukup tinggi; terkadang saya sangat gelisah hingga saya tidak bisa menyelesaikan pekerjaan saya.",
      description: "Emosi mengalir berlimpah dan sangat mewarnai keseharian (Feeling)."
    },
    optionB: {
      text: "Sedang dan tidak mungkin ikut campur ke dalam rasionalitas urusan saya.",
      description: "Emosi didekorasi dengan kokoh di bawah kontrol rasionalitas analitik (Thinking)."
    }
  },
  {
    id: "col10_q4",
    column: 10,
    line: 4,
    questionText: "Saat Membeli Barang Baru",
    optionA: {
      text: "Saya memperhatikan kualitas fisik bahan, fungsi praktis, kenyamanan penggunaannya.",
      description: "Mengandalkan apresiasi visual-taktil material di dunia riil (Sensation)."
    },
    optionB: {
      text: "Saya lebih mementingkan ide baru, keunikan konsep, atau nilai fungsional masa depannya.",
      description: "Melihat potensi intrinsik, kebaruan ide, atau kemungkinan pengembangan (Intuition)."
    }
  }
];
