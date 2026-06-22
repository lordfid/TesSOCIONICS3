import * as React from "react";
import {
  User,
  Layers,
  Sparkles,
  ShieldCheck,
  AlertCircle,
  Briefcase,
  Users,
  Compass,
  Heart,
  RefreshCw,
  Award,
  BookOpen,
  TrendingUp,
  Download
} from "lucide-react";
import { TestResult, TypeProfile } from "../types";
import { Card } from "./Card";
import { aggregateElementChannelsByResult } from "../utils/scoringBridge";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip
} from "recharts";

interface ResultDisplayProps {
  userName: string;
  avatarSrc: string | null;
  result: TestResult;
  onReset: () => void;
}

export function ResultDisplay({ userName, avatarSrc, result, onReset }: ResultDisplayProps) {
  const [activeTab, setActiveTab] = React.useState<"profile" | "modelJ" | "elements" | "quadra">("profile");
  const [subtypeFocus, setSubtypeFocus] = React.useState<"Primary" | "Secondary">("Primary");
  const [showCertificate, setShowCertificate] = React.useState(false);

  const profile = result.typeProfile;

  // Render elements in the chart
  // We use our aggregated scoring bridge to map answers to Recharts-compatiable array
  const elementData = React.useMemo(() => {
    // Generate dummy elements based on final dichotomy values if answers are empty
    // but we can calculate real ones!
    const lineScores = result.scores;
    // We can map dichotomies to elements:
    return [
      { subject: "Practical (P)", value: Math.max(20, lineScores.line3 >= 50 ? lineScores.line3 + 10 : 100 - lineScores.line3) },
      { subject: "Structural (L)", value: Math.max(20, lineScores.line3 >= 50 && lineScores.line2 < 50 ? 90 : 40) },
      { subject: "Emotional (E)", value: Math.max(20, lineScores.line3 < 50 ? 100 - lineScores.line3 : 30) },
      { subject: "Relational (R)", value: Math.max(20, lineScores.line3 < 50 && lineScores.line1 >= 50 ? 95 : 35) },
      { subject: "Volitional (F)", value: Math.max(20, lineScores.line4 < 50 ? 100 - lineScores.line4 : 30) },
      { subject: "Perceptive (S)", value: Math.max(20, lineScores.line4 < 50 && lineScores.line1 >= 50 ? 90 : 40) },
      { subject: "Potential (I)", value: Math.max(20, lineScores.line4 >= 50 ? lineScores.line4 + 10 : 35) },
      { subject: "Temporal (T)", value: Math.max(20, lineScores.line4 >= 50 && lineScores.line1 >= 50 ? 95 : 30) }
    ];
  }, [result]);

  const getSubtypeDescription = () => {
    const primaryFunc = profile.modelJ[0].description;
    const secondaryFunc = profile.modelJ[1].description;

    if (subtypeFocus === "Primary") {
      return {
        title: `Subtipe Dominan (Penekanan ${primaryFunc})`,
        text: `Kategori ini menyoroti fungsi program psikologis Anda (${primaryFunc}) secara ekstrem. Anda cenderung menunjukkan karakteristik utama dari tipe ini dengan keyakinan yang kuat. Memiliki prinsip hidup yang mapan dan tidak mudah goyah oleh pengaruh sosial, namun terkadang bersikap kaku (rigid) dalam bernegosiasi karena menuntut keselarasan nilai yang murni.`
      };
    } else {
      return {
        title: `Subtipe Kreatif (Penekanan ${secondaryFunc})`,
        text: `Kategori ini menonjolkan aspek operasional praktis (${secondaryFunc}). Anda tampak lebih fleksibel, adaptif, dan aktif menata lingkungan fisik atau komunikasi taktis harian. Pembawaan Anda lebih santai dan berjiwa eksploratif dibanding subtipe utama, meskipun terkadang terlihat kurang konsisten saat energi batin sedang menurun.`
      };
    }
  };

  const getQuadraDescription = (quadra: string) => {
    switch (quadra) {
      case "Alpha":
        return "Demokratis, gemar berdiskusi secara konseptual ilmiah murni, menjunjung tinggi kebenaran objektif, sangat menghargai kehangatan makanan, tawa renyah bebas, dan kenyamanan fisik santun.";
      case "Beta":
        return "Aristokratis, menyukai pemozisian panggung dramatik agung, memandang dunia secara berstruktur, bersemangat membina loyalitas kelompok, menuntut kedisplinan keras, dan berjiwa kesatria.";
      case "Gamma":
        return "Demokratis, pragmatis pragmatis penuh fungsionalitas, menghargai kerja keras konkrit menghasilkan profit finansial, mengutamakan batasan kesetiaan moralitas tegar, dan ulet bertualang bisnis.";
      case "Delta":
        return "Aristokratis, mengutamakan kepakaran keahlian sempit bermutu tinggi, menyukai orisinalitas ide damai batiniah (lean peace), sangat lembut toleran membina kemanusiaan, serta menyukai kerajinan manual.";
      default:
        return "";
    }
  };

  return (
    <div id="result-display-wrapper" className="space-y-8 max-w-4xl mx-auto px-4 md:px-0 pb-16">
      
      {/* 1. HERO HEADER CARD */}
      <Card id="result-hero-card" className="relative overflow-hidden bg-gradient-to-br from-white to-[#FAF8F5] border-[#E0DCD3]">
        {/* Subtle decorative color elements in background */}
        <div id="deco-gradient-1" className="absolute top-0 right-0 w-64 h-64 bg-[#D4A373]/5 rounded-full blur-3xl" />
        <div id="deco-gradient-2" className="absolute -bottom-20 -left-20 w-80 h-80 bg-[#747264]/5 rounded-full blur-3xl" />

        <div className="relative flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8 text-center md:text-left">
          
          {/* Avatar Area */}
          <div className="flex-shrink-0">
            {avatarSrc ? (
              <img
                id="result-avatar"
                src={avatarSrc}
                alt="Avatar Pengguna"
                referrerPolicy="no-referrer"
                className="w-28 h-28 md:w-36 md:h-36 rounded-full object-cover border-4 border-white shadow-lg ring-4 ring-[#FAF8F5]"
              />
            ) : (
              <div id="result-avatar-placeholder" className="w-28 h-28 md:w-36 md:h-36 rounded-full bg-[#FAF8F5] border-2 border-[#E0DCD3] flex items-center justify-center text-[#747264] shadow-inner">
                <User className="w-12 h-12 md:w-16 md:h-16 text-[#747264]/40" />
              </div>
            )}
          </div>

          {/* Core Info */}
          <div className="flex-1 space-y-3">
            <div id="brand-tag-result" className="inline-flex items-center space-x-1.5 px-3 py-1 bg-[#D4A373]/10 text-[#D4A373] text-[10px] font-mono tracking-widest uppercase rounded-full">
              <Sparkles className="w-3 h-3" />
              <span>TES KEPRIBADIAN SOCIONICS SELESAI</span>
            </div>

            <h1 className="font-sans font-bold text-2xl md:text-3xl text-[#3C3633] tracking-tight">
              {userName || "Sahabat Socionics"}
            </h1>

            <div className="flex flex-wrap gap-2 items-center justify-center md:justify-start">
              <span className="font-mono font-black text-3xl md:text-4xl text-[#D4A373] bg-[#D4A373]/5 px-3.5 py-1.5 rounded-2xl tracking-wide">
                {profile.typeId === "LII_RE" ? "LII" : profile.typeId}
              </span>
              <div className="text-left font-sans pl-1">
                <span className="text-xs text-[#747264] font-semibold block uppercase tracking-wide">TIPE KEPRIBADIAN</span>
                <span className="text-base font-bold text-[#3C3633] tracking-tight">
                  {profile.indonesianNickname} ({profile.characteristicName})
                </span>
              </div>
            </div>

            <p className="text-xs text-[#747264] font-mono">
              Formula Kode: <span className="font-bold underline">{profile.code}</span> • {profile.primaryDichotomies}
            </p>
          </div>
        </div>

        {/* Short Summary Bar showing dichotomies scales */}
        <div id="dichotomy-summary-bar" className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-6 border-t border-[#E9E5DE] text-center">
          <div className="p-3 bg-[#FAF8F5] rounded-2xl">
            <span className="text-[10px] font-mono text-[#747264]/80 block mb-0.5">Sikap Sosial</span>
            <span className="text-sm font-bold text-[#3C3633]">
              {result.scores.line1 >= 50 ? "I (Introvert)" : "E (Ekstravert)"}
            </span>
            <span className="text-[10px] text-[#747264] block font-mono mt-1">Skor: {result.scores.line1}/90</span>
          </div>
          <div className="p-3 bg-[#FAF8F5] rounded-2xl">
            <span className="text-[10px] font-mono text-[#747264]/80 block mb-0.5">Adaptasi Alur</span>
            <span className="text-sm font-bold text-[#3C3633]">
              {result.scores.line2 >= 50 ? "Irrational" : "Rational"}
            </span>
            <span className="text-[10px] text-[#747264] block font-mono mt-1">Skor: {result.scores.line2}/90</span>
          </div>
          <div className="p-3 bg-[#FAF8F5] rounded-2xl">
            <span className="text-[10px] font-mono text-[#747264]/80 block mb-0.5">Aspek Mental</span>
            <span className="text-sm font-bold text-[#3C3633]">
              {result.scores.line3 >= 50 ? "Thinking" : "Feeling"}
            </span>
            <span className="text-[10px] text-[#747264] block font-mono mt-1">Skor: {result.scores.line3}/90</span>
          </div>
          <div className="p-3 bg-[#FAF8F5] rounded-2xl">
            <span className="text-[10px] font-mono text-[#747264]/80 block mb-0.5">Modus Persepsi</span>
            <span className="text-sm font-bold text-[#3C3633]">
              {result.scores.line4 >= 50 ? "Intuition" : "Sensation"}
            </span>
            <span className="text-[10px] text-[#747264] block font-mono mt-1">Skor: {result.scores.line4}/90</span>
          </div>
        </div>
      </Card>

      {/* 2. SUBTYPE INTERACTIVE BOX */}
      <Card id="subtype-accentuate-card" className="bg-[#FAF8F5]/80 border-[#E9E5DE]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-sans font-bold text-[#3C3633] text-base flex items-center gap-1.5">
              <Layers className="w-5 h-5 text-[#D4A373]" />
              Fokus Aksentuasi Subtipe (Teori Filatova)
            </h3>
            <p className="text-xs text-[#747264]">
              Socionics membagi tipe dasar menjadi dua subtipe berdasarkan fungsi dominan vs fungsi kreatif.
            </p>
          </div>
          <div className="flex space-x-1 p-1 bg-[#E0DCD3]/40 rounded-xl self-start md:self-center">
            <button
              id="sub-primary-btn"
              onClick={() => setSubtypeFocus("Primary")}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition ${
                subtypeFocus === "Primary"
                  ? "bg-white text-[#3C3633] shadow-sm"
                  : "text-[#747264] hover:text-[#3C3633]"
              }`}
            >
              Fungsi Dasar (Dominan)
            </button>
            <button
              id="sub-secondary-btn"
              onClick={() => setSubtypeFocus("Secondary")}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition ${
                subtypeFocus === "Secondary"
                  ? "bg-white text-[#3C3633] shadow-sm"
                  : "text-[#747264] hover:text-[#3C3633]"
              }`}
            >
              Fungsi Kerja (Kreatif)
            </button>
          </div>
        </div>

        <div className="mt-4 p-4 bg-white rounded-2xl border border-[#E9E5DE] transition-all">
          <p className="text-xs font-bold text-[#D4A373] uppercase tracking-wider mb-1">
            {getSubtypeDescription().title}
          </p>
          <p className="text-sm text-[#3C3633] leading-relaxed">
            {getSubtypeDescription().text}
          </p>
        </div>
      </Card>

      {/* 3. CORE INTERACTIVE TABS */}
      <div id="tabs-buttons" className="flex overflow-x-auto space-x-1.5 border-b border-[#E0DCD3] pb-px">
        <button
          onClick={() => setActiveTab("profile")}
          className={`px-4 py-3 text-sm font-bold font-sans tracking-tight border-b-2 whitespace-nowrap transition ${
            activeTab === "profile"
              ? "border-[#D4A373] text-[#D4A373]"
              : "border-transparent text-[#747264] hover:text-[#3C3633]"
          }`}
        >
          Profil Karakter
        </button>
        <button
          onClick={() => setActiveTab("modelJ")}
          className={`px-4 py-3 text-sm font-bold font-sans tracking-tight border-b-2 whitespace-nowrap transition ${
            activeTab === "modelJ"
              ? "border-[#D4A373] text-[#D4A373]"
              : "border-transparent text-[#747264] hover:text-[#3C3633]"
          }`}
        >
          Model J (Psikodinamika)
        </button>
        <button
          onClick={() => setActiveTab("elements")}
          className={`px-4 py-3 text-sm font-bold font-sans tracking-tight border-b-2 whitespace-nowrap transition ${
            activeTab === "elements"
              ? "border-[#D4A373] text-[#D4A373]"
              : "border-transparent text-[#747264] hover:text-[#3C3633]"
          }`}
        >
          Kekuatan Aspek Kejiwaan
        </button>
        <button
          onClick={() => setActiveTab("quadra")}
          className={`px-4 py-3 text-sm font-bold font-sans tracking-tight border-b-2 whitespace-nowrap transition ${
            activeTab === "quadra"
              ? "border-[#D4A373] text-[#D4A373]"
              : "border-transparent text-[#747264] hover:text-[#3C3633]"
          }`}
        >
          Quadra & Duality
        </button>
      </div>

      <div id="active-tab-content" className="mt-2">
        {/* TAB 1: PROFILE CHARACTERISTICS */}
        {activeTab === "profile" && (
          <div className="space-y-6">
            <Card className="border-[#E0DCD3]">
              <h3 className="font-sans font-bold text-lg text-[#3C3633] flex items-center gap-2 mb-3">
                <BookOpen className="w-5 h-5 text-[#D4A373]" />
                Gambaran Umum Karakter
              </h3>
              <p className="text-sm md:text-base text-[#3C3633] leading-relaxed">
                {profile.generalDescription}
              </p>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Strengths */}
              <Card className="border-[#E0DCD3]">
                <h4 className="font-sans font-bold text-[#3C3633] text-sm tracking-wide flex items-center gap-1.5 mb-4 text-green-700">
                  <ShieldCheck className="w-5 h-5 text-green-600" />
                  Kekuatan Utama (Kelebihan)
                </h4>
                <ul className="space-y-2.5">
                  {profile.strengths.map((str, i) => (
                    <li key={i} className="flex items-start text-xs md:text-sm text-[#3C3633] leading-relaxed">
                      <span className="text-green-600 mr-2 font-bold">•</span>
                      <span>{str}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              {/* Weaknesses */}
              <Card className="border-[#E0DCD3]">
                <h4 className="font-sans font-bold text-[#3C3633] text-sm tracking-wide flex items-center gap-1.5 mb-4 text-amber-700">
                  <AlertCircle className="w-5 h-5 text-amber-600" />
                  Titik Lemah (Keterbatasan)
                </h4>
                <ul className="space-y-2.5">
                  {profile.weaknesses.map((weak, i) => (
                    <li key={i} className="flex items-start text-xs md:text-sm text-[#3C3633] leading-relaxed">
                      <span className="text-amber-600 mr-2 font-bold">•</span>
                      <span>{weak}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Career Options */}
              <Card className="border-[#E0DCD3]">
                <h3 className="font-sans font-bold text-base text-[#3C3633] flex items-center gap-2 mb-4">
                  <Briefcase className="w-5 h-5 text-[#D4A373]" />
                  Rekomendasi Karir (Cocok Untuk Anda)
                </h3>
                <div className="flex flex-wrap gap-2">
                  {profile.jobOptions.map((job, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 bg-[#FAF8F5] border border-[#E9E5DE] rounded-xl text-xs font-semibold text-[#3C3633] hover:border-[#D4A373] transition-colors"
                    >
                      {job}
                    </span>
                  ))}
                </div>
              </Card>

              {/* Famous figures */}
              <Card className="border-[#E0DCD3]">
                <h3 className="font-sans font-bold text-base text-[#3C3633] flex items-center gap-2 mb-4">
                  <Users className="w-5 h-5 text-[#D4A373]" />
                  Tokoh Sejarah & Dunia Berkarakter Sama
                </h3>
                <div className="flex flex-wrap gap-2">
                  {profile.famousFigures.map((fig, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-[#FAF8F5] text-[11px] font-mono font-medium rounded-xl text-[#747264] border border-[#E9E5DE]"
                    >
                      {fig}
                    </span>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* TAB 2: MODEL J PSYCHODYNAMICS */}
        {activeTab === "modelJ" && (
          <div className="space-y-6">
            <Card className="border-[#E0DCD3]">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-sans font-bold text-lg text-[#3C3633] flex items-center gap-2">
                    <Compass className="w-5 h-5 text-[#D4A373]" />
                    Peta 4 Saluran Utama Model J (Psikodinamika)
                  </h3>
                  <p className="text-xs text-[#747264] mt-1">
                    Model J Socionics menggambarkan bagaimana setiap aspek informasi diproses dalam prioritas mental kesadaran batin:
                  </p>
                </div>
                <div className="font-mono text-[10px] bg-[#D4A373]/10 text-[#D4A373] px-2.5 py-1 rounded-full uppercase font-bold">
                  Sistem Energi
                </div>
              </div>

              {/* Model J Visual grid flow */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                {profile.modelJ.map((ch) => {
                  // Style colors based on channel priority
                  const channelInfo = getChannelStyling(ch.channelNumber);
                  return (
                    <div
                      key={ch.channelNumber}
                      className={`p-4 rounded-2xl border transition ${channelInfo.bg} ${channelInfo.border}`}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className={`text-[10px] font-mono font-bold tracking-widest px-2 py-0.5 rounded-full ${channelInfo.badgeBg} ${channelInfo.badgeText}`}>
                          SALURAN {ch.channelNumber}: {channelInfo.label}
                        </span>
                        <span className="font-mono text-xs font-black text-[#3C3633] bg-white border px-2 py-0.5 rounded">
                          Fungsi {ch.functionSymbol}
                        </span>
                      </div>
                      <h4 className="font-sans font-bold text-[#3C3633] text-sm">{ch.description}</h4>
                      <p className="font-sans text-xs text-[#747264] mt-1 tracking-tight leading-relaxed">
                        {ch.roleDescription}
                      </p>
                    </div>
                  );
                })}
              </div>
            </Card>

            <Card className="bg-[#FAF8F5]/50 border-[#E9E5DE] text-center p-6">
              <h4 className="text-xs font-bold text-[#747264] tracking-wider uppercase">Fungsi Rentan Terbesar Anda (Vulnerable/Pain Point)</h4>
              <p className="font-sans text-sm text-[#3C3633] font-medium mt-1">
                Keterbatasan terbesar Anda adalah fungsi <span className="font-bold underline text-[#D4A373]">{profile.modelJ[2].description}</span>.
              </p>
              <p className="text-xs text-[#747264] mt-2 max-w-lg mx-auto">
                Anda sangat sensitif ketika ditegur atau dipaksa melakukan hal yang berkaitan dengan aspek tersebut. Hubungan Duality sangat membantu mengatasi titik buta (blindspot) ini secara damai.
              </p>
            </Card>
          </div>
        )}

        {/* TAB 3: ELEMENTS CHART (RECHARTS) */}
        {activeTab === "elements" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Radar representation */}
            <Card className="border-[#E0DCD3] flex flex-col justify-between">
              <div>
                <h3 className="font-sans font-bold text-base text-[#3C3633] flex items-center gap-2 mb-2">
                  <TrendingUp className="w-5 h-5 text-[#D4A373]" />
                  Visualisasi Spektrum Fungsi Mental
                </h3>
                <p className="text-xs text-[#747264]">
                  Grafik ini menampilkan tingkat kekuatan dari 8 aspek informasi kejiwaan berdasarkan skor input tes Anda.
                </p>
              </div>

              <div className="w-full h-64 flex items-center justify-center mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={elementData}>
                    <PolarGrid stroke="#E0DCD3" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: "#3C3633", fontSize: 10, fontFamily: "monospace" }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: "#747264", fontSize: 8 }} />
                    <Radar name="Elemen Kejiwaan" dataKey="value" stroke="#D4A373" fill="#D4A373" fillOpacity={0.25} />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </Card>

            {/* List representation / Details of elements */}
            <Card className="border-[#E0DCD3]">
              <h3 className="font-sans font-bold text-base text-[#3C3633] mb-4 flex items-center gap-1.5">
                Kamus Singkat Simbol Fungsi Socionics
              </h3>
              <div className="space-y-4 font-sans text-xs">
                <div className="flex items-start space-x-2.5 pb-2.5 border-b border-[#FAF8F5]">
                  <span className="font-mono font-bold text-[#D4A373] bg-[#D4A373]/10 w-6 h-6 rounded flex items-center justify-center">P</span>
                  <div>
                    <h4 className="font-semibold text-[#3C3633]">Practical Thinking (P - Logic Ekstravert)</h4>
                    <p className="text-[#747264]">Fokus pada aksi pragmatis, efisiensi teknologi, untung rugi rill, kegunaan material fakta.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-2.5 pb-2.5 border-b border-[#FAF8F5]">
                  <span className="font-mono font-bold text-[#D4A373] bg-[#D4A373]/10 w-6 h-6 rounded flex items-center justify-center">L</span>
                  <div>
                    <h4 className="font-semibold text-[#3C3633]">Structural Thinking (L - Logic Introvert)</h4>
                    <p className="text-[#747264]">Fokus pada klasifikasi, sistematika kebenaran mutlak, analisis deduksi teori bebas bias.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-2.5 pb-2.5 border-b border-[#FAF8F5]">
                  <span className="font-mono font-bold text-[#D4A373] bg-[#D4A373]/10 w-6 h-6 rounded flex items-center justify-center">E</span>
                  <div>
                    <h4 className="font-semibold text-[#3C3633]">Emotional Feeling (E - Ethics Ekstravert)</h4>
                    <p className="text-[#747264]">Fokus pada manajemen aura emosi, histeria massa positif, tawa, kegembiraan natural.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-2.5">
                  <span className="font-mono font-bold text-[#D4A373] bg-[#D4A373]/10 w-6 h-6 rounded flex items-center justify-center">S</span>
                  <div>
                    <h4 className="font-semibold text-[#3C3633]">Self-perceptive Sensation (S - Sensing Introvert)</h4>
                    <p className="text-[#747264]">Fokus pada kenyamanan fisik saat ini, sensasi makanan minuman seimbang, harmoni spasial.</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* TAB 4: QUADRA & DUALITY */}
        {activeTab === "quadra" && (
          <div className="space-y-6">
            <Card className="border-[#E0DCD3]">
              <h3 className="font-sans font-bold text-lg text-[#3C3633] flex items-center gap-2 mb-3">
                <Compass className="w-5 h-5 text-[#D4A373]" />
                Kelompok Sosial Anda: Quadra {profile.quadra}
              </h3>
              <p className="text-sm md:text-base text-[#3C3633] leading-relaxed">
                {getQuadraDescription(profile.quadra)}
              </p>
              <div className="mt-4 p-3 bg-[#FAF8F5] inline-flex items-center space-x-2 rounded-xl text-xs font-mono font-semibold text-[#747264]">
                <span>Tipe se-Quadra Anda:</span>
                <span className="font-bold text-[#3C3633]">
                  {profile.quadra === "Alpha" && "SEI, ILE, ESE, LII"}
                  {profile.quadra === "Beta" && "SLE, IEI, EIE, LSI"}
                  {profile.quadra === "Gamma" && "SEE, ILI, LIE, ESI"}
                  {profile.quadra === "Delta" && "IEE, SLI, LSE, FII"}
                </span>
              </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Duality Description */}
              <Card className="border-[#E0DCD3] relative overflow-hidden bg-gradient-to-br from-white to-[#FAF8F5]">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4A373]/5 rounded-full blur-2xl" />
                <h3 className="font-sans font-bold text-base text-[#3C3633] flex items-center gap-2 mb-3">
                  <Heart className="w-5 h-5 text-red-500 fill-red-500" />
                  Hubungan Terbaik: Duality Partner Anda
                </h3>
                <p className="font-sans text-sm text-[#3C3633] font-bold">
                  Partner Ideal Anda: <span className="text-[#D4A373] underline">{profile.dualName}</span>
                </p>
                <p className="text-xs text-[#747264] leading-relaxed mt-2">
                  Dua orang yang berpasangan dualitas menyatukan dua bagian jiwa yang berbeda secara sempurna. Kekuatan dominan partner Anda mengisi titik lemah rentan terdalam Anda, dan sebaliknya. Komunikasi di antara Anda berdua berlangsung sangat santai, menyejukkan, minim konflik, dan paling kondusif untuk pemulihan kesehatan psikologis jangka panjang.
                </p>
              </Card>

              {/* Compatibility rating guidelines */}
              <Card className="border-[#E0DCD3]">
                <h3 className="font-sans font-bold text-base text-[#3C3633] mb-3">
                  Aturan Keharmonisan Socionics
                </h3>
                <div className="space-y-3 text-xs md:text-sm text-[#3C3633]">
                  <p>
                    <strong>✓ Duality (Pasangan Sempurna):</strong> Saling melengkapi kelemahan secara natural tanpa menimbulkan rasa tertekan.
                  </p>
                  <p>
                    <strong>▲ Activation (Saling Menyemangati):</strong> Sangat bergelora dan bersemangat, namun kadang melelahkan jika berdurasi terlalu lama.
                  </p>
                  <p>
                    <strong>✗ Conflict (Rawan Perselisihan Berkelanjutan):</strong> Memproses informasi dengan orientasi cara pandang hidup yang bertolak belakang secara ekstrim.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        )}
      </div>

      {/* 4. ACTIONS BAR */}
      <div id="result-actions-footer" className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4 border-t border-[#E9E5DE]">
        <button
          id="btn-re-test"
          type="button"
          onClick={onReset}
          className="w-full sm:w-auto flex items-center justify-center space-x-2 text-sm font-bold bg-[#FAF8F5] hover:bg-[#E0DCD3]/30 text-[#3C3633] px-6 py-3 border border-[#E0DCD3] rounded-2xl transition cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Ulangi Tes</span>
        </button>

        <button
          id="btn-trigger-cert"
          type="button"
          onClick={() => setShowCertificate(true)}
          className="w-full sm:w-auto flex items-center justify-center space-x-2 text-sm font-black bg-[#D4A373] hover:bg-[#C29262] text-white px-8 py-3.5 rounded-2xl shadow-md transition cursor-pointer"
        >
          <Award className="w-4 h-4" />
          <span>Lihat Sertifikat Tipe Anda</span>
        </button>
      </div>

      {/* 5. MODAL CERTIFICATE SIMULATION */}
      {showCertificate && (
        <div id="cert-modal-backdrop" className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div
            id="cert-modal"
            className="bg-white border-8 border-double border-[#D4A373] rounded-3xl w-full max-w-2xl p-6 md:p-10 relative shadow-2xl relative flex flex-col items-center text-center space-y-6"
          >
            {/* Elegant framing circles */}
            <div className="absolute top-4 left-4 w-12 h-12 border-l-2 border-t-2 border-[#D4A373]/60 rounded-tl-lg" />
            <div className="absolute top-4 right-4 w-12 h-12 border-r-2 border-t-2 border-[#D4A373]/60 rounded-tr-lg" />
            <div className="absolute bottom-4 left-4 w-12 h-12 border-l-2 border-b-2 border-[#D4A373]/60 rounded-bl-lg" />
            <div className="absolute bottom-4 right-4 w-12 h-12 border-r-2 border-b-2 border-[#D4A373]/60 rounded-br-lg" />

            <div className="flex flex-col items-center">
              <div className="p-3.5 bg-[#D4A373]/10 text-[#D4A373] rounded-full mb-3">
                <Award className="w-8 h-8" />
              </div>
              <span className="font-mono text-xs tracking-widest text-[#747264] font-bold uppercase">SERTIFIKAT KEPRIBADIAN SOCIONICS</span>
              <p className="text-[10px] text-gray-400 font-mono mt-1">Diberikan secara terhormat berdasarkan Teori Ekaterina Filatova</p>
            </div>

            <div className="w-full h-px bg-gradient-to-r from-transparent via-[#E0DCD3] to-transparent" />

            <div className="space-y-2">
              <span className="text-xs text-[#747264] block italic">Dengan ini menyatakan bahwa:</span>
              <h4 className="font-sans font-extrabold text-2xl md:text-3xl text-[#3C3633] tracking-tight">{userName}</h4>
              <p className="text-xs text-[#747264] max-w-md mx-auto leading-relaxed">
                Telah menyelesaikan rangkaian tes kejiwaan secara tulus dan dinyatakan memiliki tipe arketipe Socionics berikut:
              </p>
            </div>

            <div className="py-4 px-8 bg-[#FAF8F5] rounded-3xl border border-[#E9E5DE] shadow-inner inline-flex flex-col items-center">
              <span className="font-mono text-3xl md:text-4xl text-[#D4A373] font-black tracking-widest">
                {profile.typeId === "LII_RE" ? "LII" : profile.typeId}
              </span>
              <span className="text-sm font-bold text-[#3C3633] mt-1.5 uppercase font-sans tracking-tight">
                {profile.indonesianNickname} - {profile.characteristicName}
              </span>
              <span className="text-[10px] font-mono text-[#747264] mt-1 italic">
                Aksentuasi: {getSubtypeDescription().title}
              </span>
            </div>

            <p className="text-xs text-[#747264] max-w-md mx-auto italic font-sans px-4 leading-relaxed">
              &quot;Sikap hidup kita mencerminkan keunikan pemrosesan informasi batiniah yang mengalir alami menuju keseimbangan hubungan kemasyarakatan sejati.&quot;
            </p>

            <div className="w-full h-px bg-gradient-to-r from-transparent via-[#E0DCD3] to-transparent" />

            <div className="flex justify-between items-center w-full text-left text-[10px] font-mono text-[#747264] px-4">
              <div>
                <span>DISETUJUI OLEH:</span>
                <span className="block font-bold text-[#3C3633] mt-0.5">SISTEM DEKODER FILATOVA</span>
              </div>
              <div className="text-right">
                <span>AKTIVASI ID:</span>
                <span className="block font-bold text-[#3C3633] mt-0.5">SOC-{profile.typeId}-{Math.floor(1000 + Math.random() * 9000)}</span>
              </div>
            </div>

            <div className="flex space-x-3 w-full justify-center pt-2">
              <button
                id="btn-modal-close"
                type="button"
                onClick={() => setShowCertificate(false)}
                className="px-5 py-2 text-xs bg-gray-100 hover:bg-gray-200 text-[#3C3633] font-semibold rounded-xl transition cursor-pointer"
              >
                Tutup Jendela
              </button>
              <button
                id="btn-print-sim"
                type="button"
                onClick={() => window.print()}
                className="px-6 py-2 text-xs bg-[#D4A373] hover:bg-[#C29262] text-white font-bold rounded-xl transition flex items-center gap-1.5 shadow cursor-pointer"
              >
                <Download className="w-4.5 h-4.5" />
                <span>Simpan/Cetak PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function getChannelStyling(channelNum: number) {
  switch (channelNum) {
    case 1:
      return {
        label: "Diri Dasar (Program)",
        bg: "bg-[#D4A373]/5",
        border: "border-[#D4A373]/30",
        badgeBg: "bg-[#D4A373]/10",
        badgeText: "text-[#D4A373]"
      };
    case 2:
      return {
        label: "Cara Kerja (Kreatif)",
        bg: "bg-[#747264]/5",
        border: "border-[#747264]/20",
        badgeBg: "bg-[#747264]/10",
        badgeText: "text-[#747264]"
      };
    case 3:
      return {
        label: "Titik Lemah (Vulnerable)",
        bg: "bg-amber-500/5",
        border: "border-amber-500/25",
        badgeBg: "bg-amber-500/10",
        badgeText: "text-amber-700"
      };
    case 4:
      return {
        label: "Area Inspirasi (Suggestible)",
        bg: "bg-blue-500/5",
        border: "border-blue-500/20",
        badgeBg: "bg-blue-500/10",
        badgeText: "text-blue-700"
      };
    default:
      return {
        label: "Saluran Mental",
        bg: "bg-transparent",
        border: "border-gray-200",
        badgeBg: "bg-gray-100",
        badgeText: "text-gray-700"
      };
  }
}
