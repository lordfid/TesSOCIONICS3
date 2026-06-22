import * as React from "react";
import { User, Sparkles, BookOpen, Clock, Heart, ArrowRight } from "lucide-react";
import { ImageUploader } from "./ImageUploader";
import { Card } from "./Card";

interface WelcomeScreenProps {
  userName: string;
  onUserNameChange: (name: string) => void;
  avatarSrc: string | null;
  onAvatarChange: (src: string | null) => void;
  testDuration: "short" | "full";
  onDurationChange: (duration: "short" | "full") => void;
  onStart: () => void;
}

export function WelcomeScreen({
  userName,
  onUserNameChange,
  avatarSrc,
  onAvatarChange,
  testDuration,
  onDurationChange,
  onStart,
}: WelcomeScreenProps) {
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);

  const handleStartTest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim()) {
      setErrorMsg("Mohon masukkan nama panggilan Anda terlebih dahulu.");
      return;
    }
    setErrorMsg(null);
    onStart();
  };

  return (
    <div id="welcome-screen-wrapper" className="max-w-2xl mx-auto space-y-8 px-4 md:px-0">
      
      {/* Brand Intro Card */}
      <div id="brand-header-text" className="text-center space-y-3.5">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-[#D4A373]/10 text-[#D4A373] text-[10px] font-mono tracking-widest uppercase rounded-full">
          <Sparkles className="w-4.5 h-4.5" />
          <span>Dekoder Kepribadian Teoretis</span>
        </div>
        <h1 className="font-sans font-black text-3xl md:text-5xl text-[#3C3633] tracking-tight leading-none">
          Tes Kepribadian Socionics
        </h1>
        <p className="font-sans text-sm md:text-base text-[#747264] max-w-xl mx-auto leading-relaxed">
          Temukan struktur batiniah kejiwaan Anda menggunakan metodologi dichotomy asli yang dirancang khusus oleh <strong>Ekaterina Filatova</strong>.
        </p>
      </div>

      <Card id="welcome-form-card" className="border-[#E0DCD3] relative overflow-hidden bg-white">
        <form onSubmit={handleStartTest} className="space-y-6">
          
          {/* Section 1: User Name Entry */}
          <div className="space-y-2">
            <label htmlFor="user-name-input" className="text-xs font-bold text-[#3C3633] uppercase tracking-wider flex items-center space-x-1.5">
              <User className="w-4 h-4 text-[#D4A373]" />
              <span>Nama Lengkap atau Panggilan Anda</span>
            </label>
            <div className="relative">
              <input
                id="user-name-input"
                type="text"
                value={userName}
                onChange={(e) => onUserNameChange(e.target.value)}
                placeholder="Masukkan nama panggilan Anda..."
                className="w-full px-5 py-4 bg-[#FAF8F5] border border-[#E0DCD3] text-[#3C3633] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#D4A373] text-sm font-semibold transition"
              />
            </div>
            {errorMsg && (
              <p id="name-error-msg" className="text-xs text-red-500 font-medium">
                {errorMsg}
              </p>
            )}
          </div>

          {/* Section 2: Upload avatar (Processed locally) */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#3C3633] uppercase tracking-wider block">
              Foto Avatar Personal (Opsional)
            </label>
            <p className="text-[11px] text-[#747264] leading-relaxed -mt-1 block">
              Foto ini diproses murni secara lokal di dalam browser Anda dan tidak pernah dikirimkan ke server mana pun demi melindungi privasi Anda.
            </p>
            <div className="pt-2">
              <ImageUploader imageSrc={avatarSrc} onImageChange={onAvatarChange} />
            </div>
          </div>

          {/* Section 3: Choose test duration */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-[#3C3633] uppercase tracking-wider block">
              Pilih Durasi Metodologi Tes
            </label>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Short Version */}
              <button
                id="duration-short-btn"
                type="button"
                onClick={() => onDurationChange("short")}
                className={`p-4 rounded-2xl text-left border cursor-pointer transition flex flex-col justify-between ${
                  testDuration === "short"
                    ? "border-[#D4A373] bg-[#FAF8F5]"
                    : "border-[#E9E5DE] hover:border-[#D4A373] bg-white"
                }`}
              >
                <div>
                  <div className="flex items-center space-x-1.5 mb-2">
                    <Clock className="w-4.5 h-4.5 text-[#D4A373]" />
                    <span className="text-sm font-bold text-[#3C3633]">Versi Singkat (20 Soal)</span>
                  </div>
                  <p className="text-xs text-[#747264] leading-relaxed">
                    Menggunakan 20 pertanyaan dari Column I - V. Hebat untuk analisis awal kepribadian secara ringkas dalam waktu ~5 menit.
                  </p>
                </div>
                {testDuration === "short" && (
                  <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-[#D4A373] mt-3">
                    ✓ TERPILIH
                  </span>
                )}
              </button>

              {/* Full Version */}
              <button
                id="duration-full-btn"
                type="button"
                onClick={() => onDurationChange("full")}
                className={`p-4 rounded-2xl text-left border cursor-pointer transition flex flex-col justify-between ${
                  testDuration === "full"
                    ? "border-[#D4A373] bg-[#FAF8F5]"
                    : "border-[#E9E5DE] hover:border-[#D4A373] bg-white"
                }`}
              >
                <div>
                  <div className="flex items-center space-x-1.5 mb-2">
                    <BookOpen className="w-4.5 h-4.5 text-[#D4A373]" />
                    <span className="text-sm font-bold text-[#3C3633]">Versi Lengkap (40 Soal)</span>
                  </div>
                  <p className="text-xs text-[#747264] leading-relaxed">
                    Kuesioner lengkap mencakup 10 kolom asli Filatova. Paling akurat mengukur dinamika Model J secara detail (~10 menit).
                  </p>
                </div>
                {testDuration === "full" && (
                  <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-[#D4A373] mt-3">
                    ✓ TERPILIH
                  </span>
                )}
              </button>
            </div>
          </div>

          <div className="w-full h-px bg-[#E9E5DE] pt-1" />

          {/* Section 4: Start button */}
          <button
            id="start-session-btn"
            type="submit"
            className="w-full py-4 bg-[#D4A373] hover:bg-[#C29262] text-white rounded-2xl font-black text-sm md:text-base tracking-wide shadow-md shadow-[#D4A373]/10 hover:shadow-lg transition flex items-center justify-center space-x-2 cursor-pointer"
          >
            <span>Mulai Tes Sekarang</span>
            <ArrowRight className="w-4 h-4 md:w-5 md:h-5 text-white/90" />
          </button>
        </form>
      </Card>

      {/* Basic Science Note card */}
      <Card id="science-disclosure-card" className="border-[#E0DCD3] bg-[#FAF8F5]/50 p-6">
        <h3 className="font-sans font-bold text-xs text-[#3C3633] uppercase tracking-wider mb-2 flex items-center space-x-1.5">
          <BookOpen className="w-4.5 h-4.5 text-[#D4A373]" />
          <span>Pengantar Teori Socionics</span>
        </h3>
        <p className="text-xs text-[#747264] leading-relaxed">
          Socionics dikembangkan mulai tahun 1970-an di Uni Soviet oleh psikolog <strong>Ausra Augustinaviciute</strong>. Teori ini menyatukan konsep Tipe Psikologis Carl Jung dan Teori Metabolisme Informasi Antoni Kępiński. Socionics berfokus mendalam pada hubungan relasional asmara, sosiokultural, dan bagaimana energi kejiwaan berpindah di antara fungsi kesadaran melalui Model J (Model A).
        </p>
      </Card>
    </div>
  );
}
