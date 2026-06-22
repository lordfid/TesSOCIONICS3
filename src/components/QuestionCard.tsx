import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, ArrowRight, HelpCircle } from "lucide-react";
import { Question } from "../types";
import { Card } from "./Card";

interface QuestionCardProps {
  question: Question;
  currentIndex: number;
  totalQuestions: number;
  selectedAnswer: number | null;
  onAnswerSelect: (value: number) => void;
  onPrev: () => void;
  onNext: () => void;
}

export function QuestionCard({
  question,
  currentIndex,
  totalQuestions,
  selectedAnswer,
  onAnswerSelect,
  onPrev,
  onNext,
}: QuestionCardProps) {
  const options = [
    { value: 1, label: "Sangat Setuju A", subLabel: "Biasanya A" },
    { value: 3, label: "Cenderung A", subLabel: "Lebih mirip A" },
    { value: 5, label: "Ragu / Netral", subLabel: "Sulit memilih" },
    { value: 7, label: "Cenderung B", subLabel: "Lebih mirip B" },
    { value: 9, label: "Sangat Setuju B", subLabel: "Biasanya B" },
  ];

  const progressPercent = Math.round(((currentIndex + 1) / totalQuestions) * 100);

  return (
    <Card id={`question-card-${question.id}`} className="max-w-2xl w-full mx-auto" animate={false}>
      {/* Progress Bar */}
      <div id="progress-container" className="mb-6">
        <div className="flex justify-between items-center text-xs text-[#747264] font-mono mb-2">
          <span>PERTANYAAN {currentIndex + 1} DARI {totalQuestions}</span>
          <span>{progressPercent}% SELESAI</span>
        </div>
        <div className="w-full bg-[#E0DCD3] h-2 rounded-full overflow-hidden">
          <motion.div
            id="progress-bar-fill"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.3 }}
            className="bg-[#D4A373] h-full rounded-full"
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={question.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          id="question-content"
          className="space-y-6"
        >
          {/* Question Title */}
          <div className="flex items-start md:space-x-3 space-x-2">
            <div className="p-2 bg-[#FAF8F5] rounded-xl text-[#D4A373] flex-shrink-0 mt-0.5">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono tracking-widest text-[#747264]/80 uppercase block mb-1">
                Kategori: Kolom {question.column} • Baris {question.line}
              </span>
              <h2 className="font-sans font-semibold text-lg md:text-xl text-[#3C3633] leading-snug">
                {question.questionText}
              </h2>
            </div>
          </div>

          {/* Core Dichotomy Choices */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            {/* Option A Card */}
            <div
              id="option-a-desc"
              className={`p-4 rounded-2xl border transition-colors ${
                selectedAnswer !== null && selectedAnswer <= 3
                  ? "bg-[#FAF8F5] border-[#D4A373] ring-1 ring-[#D4A373]"
                  : "bg-[#FAF8F5]/40 border-[#E9E5DE]"
              }`}
            >
              <div className="flex items-center space-x-2 mb-1.5">
                <span className="w-6 h-6 rounded-full bg-[#E0DCD3] text-[#3C3633] flex items-center justify-center text-xs font-bold font-mono">
                  A
                </span>
                <span className="text-xs font-semibold text-[#D4A373]">Karakteristik A</span>
              </div>
              <p className="text-sm font-medium text-[#3C3633] leading-relaxed">
                {question.optionA.text}
              </p>
              <p className="text-xs text-[#747264] mt-2 italic">
                {question.optionA.description}
              </p>
            </div>

            {/* Option B Card */}
            <div
              id="option-b-desc"
              className={`p-4 rounded-2xl border transition-colors ${
                selectedAnswer !== null && selectedAnswer >= 7
                  ? "bg-[#FAF8F5] border-[#D4A373] ring-1 ring-[#D4A373]"
                  : "bg-[#FAF8F5]/40 border-[#E9E5DE]"
              }`}
            >
              <div className="flex items-center space-x-2 mb-1.5">
                <span className="w-6 h-6 rounded-full bg-[#E0DCD3] text-[#3C3633] flex items-center justify-center text-xs font-bold font-mono">
                  B
                </span>
                <span className="text-xs font-semibold text-[#D4A373]">Karakteristik B</span>
              </div>
              <p className="text-sm font-medium text-[#3C3633] leading-relaxed">
                {question.optionB.text}
              </p>
              <p className="text-xs text-[#747264] mt-2 italic">
                {question.optionB.description}
              </p>
            </div>
          </div>

          {/* 5-step Filatova Rating Scale */}
          <div className="space-y-3 mt-6">
            <label className="text-xs font-semibold text-[#747264] tracking-wide block text-center">
              Pilih kecenderungan yang paling mencerminkan diri Anda:
            </label>
            
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2">
              {options.map((opt) => {
                const isSelected = selectedAnswer === opt.value;
                return (
                  <button
                    key={opt.value}
                    id={`scale-btn-${opt.value}`}
                    type="button"
                    onClick={() => onAnswerSelect(opt.value)}
                    className={`p-3 rounded-2xl flex flex-col items-center justify-center text-center transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#D4A373] text-white shadow-md shadow-[#D4A373]/20 ring-2 ring-white"
                        : "bg-[#FAF8F5] border border-[#E9E5DE] text-[#3C3633] hover:bg-[#E0DCD3]/30"
                    }`}
                  >
                    <span className="text-[10px] font-mono font-bold tracking-widest">{opt.value}</span>
                    <span className="text-xs font-bold mt-1 leading-normal">{opt.label}</span>
                    <span className={`text-[9px] mt-0.5 ${isSelected ? "text-white/80" : "text-[#747264]"}`}>
                      ({opt.subLabel})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Buttons */}
      <div id="test-navigation" className="flex justify-between items-center mt-8 pt-4 border-t border-[#E9E5DE]">
        <button
          id="btn-prev-q"
          onClick={onPrev}
          disabled={currentIndex === 0}
          className={`flex items-center space-x-2 text-sm font-medium px-4 py-2.5 rounded-2xl transition ${
            currentIndex === 0
              ? "text-gray-300 cursor-not-allowed"
              : "text-[#747264] hover:bg-[#FAF8F5] hover:text-[#3C3633]"
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali</span>
        </button>

        <button
          id="btn-next-q"
          onClick={onNext}
          disabled={selectedAnswer === null}
          className={`flex items-center space-x-2 text-sm font-bold px-6 py-2.5 rounded-2xl transition ${
            selectedAnswer === null
              ? "bg-[#E0DCD3] text-[#747264] cursor-not-allowed opacity-65"
              : "bg-[#D4A373] text-white hover:bg-[#C29262] shadow-sm hover:shadow"
          }`}
        >
          <span>{currentIndex + 1 === totalQuestions ? "Lihat Hasil" : "Pertanyaan Selanjutnya"}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </Card>
  );
}
