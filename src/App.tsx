import * as React from "react";
import { WelcomeScreen } from "./components/WelcomeScreen";
import { QuestionCard } from "./components/QuestionCard";
import { ResultDisplay } from "./components/ResultDisplay";
import { questionBank } from "./questions";
import { calculateSocionicsResult } from "./calculateSocionicsResult";
import { TestResult, Question } from "./types";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, ArrowRight, Compass } from "lucide-react";

export default function App() {
  const [step, setStep] = React.useState<"welcome" | "test" | "result">("welcome");
  const [userName, setUserName] = React.useState<string>("");
  const [avatarSrc, setAvatarSrc] = React.useState<string | null>(null);
  const [testDuration, setTestDuration] = React.useState<"short" | "full">("short");
  
  // Test states
  const [currentQuestions, setCurrentQuestions] = React.useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = React.useState<number>(0);
  const [answers, setAnswers] = React.useState<Record<string, number>>({});
  
  // Results states
  const [testResult, setTestResult] = React.useState<TestResult | null>(null);

  // Initialize questions depending on choice
  const handleStartTest = () => {
    let filteredQuestions: Question[] = [];
    if (testDuration === "short") {
      // Pick Column 1 to Column 5 which equals 20 balanced questions (5 per line)
      filteredQuestions = questionBank.filter((q) => q.column <= 5);
    } else {
      // Pick full 40 questions (all columns)
      filteredQuestions = [...questionBank];
    }
    
    // Reset test progress
    setCurrentQuestions(filteredQuestions);
    setCurrentIndex(0);
    setAnswers({});
    setStep("test");
  };

  const handleAnswerSelect = (value: number) => {
    const activeQuestion = currentQuestions[currentIndex];
    setAnswers((prev) => ({
      ...prev,
      [activeQuestion.id]: value,
    }));
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < currentQuestions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // Finish test! Calculate results
      calculateScoresAndShowResult();
    }
  };

  const calculateScoresAndShowResult = () => {
    // 1. Gather scores grouped by line
    let line1Raw = 0; // E - I
    let line2Raw = 0; // Rational - Irrational
    let line3Raw = 0; // Feeling - Thinking
    let line4Raw = 0; // Sensation - Intuition

    let line1Count = 0;
    let line2Count = 0;
    let line3Count = 0;
    let line4Count = 0;

    currentQuestions.forEach((q) => {
      const ansVal = answers[q.id] ?? 5; // fallback to neutral 5
      if (q.line === 1) {
        line1Raw += ansVal;
        line1Count++;
      } else if (q.line === 2) {
        line2Raw += ansVal;
        line2Count++;
      } else if (q.line === 3) {
        line3Raw += ansVal;
        line3Count++;
      } else if (q.line === 4) {
        line4Raw += ansVal;
        line4Count++;
      }
    });

    // 2. Scale scores to Filatova’s 10-90 calibration
    // If we have 10 questions per line (full test), the raw sum already spans 10 - 90 (since 10 * 1 = 10, 10 * 9 = 90).
    // If we have 5 questions per line (short test), we scale by exactly multiplying by 2 (sum * 2 spans 10 - 90).
    const multiplier1 = 10 / line1Count;
    const multiplier2 = 10 / line2Count;
    const multiplier3 = 10 / line3Count;
    const multiplier4 = 10 / line4Count;

    const scores = {
      line1: Math.round(line1Raw * multiplier1),
      line2: Math.round(line2Raw * multiplier2),
      line3: Math.round(line3Raw * multiplier3),
      line4: Math.round(line4Raw * multiplier4),
    };

    // Calculate final Socionics profile
    const resultObj = calculateSocionicsResult(scores);
    
    setTestResult({
      scores,
      typeProfile: resultObj.typeProfile,
      subType: resultObj.subType
    });
    setStep("result");
  };

  const handleReset = () => {
    setStep("welcome");
    setTestResult(null);
    setCurrentIndex(0);
    setAnswers({});
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#3C3633] selection:bg-[#D4A373]/30 selection:text-[#3C3633] pb-10">
      
      {/* Dynamic Header */}
      <header className="border-b border-[#E0DCD3] bg-white/80 backdrop-blur-md sticky top-0 z-40 transition-colors">
        <div id="header-container" className="max-w-4xl mx-auto px-4 md:px-0 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2.5 cursor-pointer" onClick={handleReset}>
            <div className="p-1.5 bg-[#D4A373] text-white rounded-xl">
              <Compass className="w-5 h-5" />
            </div>
            <span className="font-sans font-black text-lg text-[#3C3633] tracking-tight">
              Socionics<span className="text-[#D4A373] font-normal">Lab</span>
            </span>
          </div>

          <div className="flex items-center space-x-3 text-xs font-mono font-bold text-[#747264]">
            <span>STAINLESS ENGINE v1.2</span>
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          </div>
        </div>
      </header>

      {/* Main Container with smooth fade effects */}
      <main className="max-w-4xl mx-auto py-8 md:py-12">
        <AnimatePresence mode="wait">
          {step === "welcome" && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <WelcomeScreen
                userName={userName}
                onUserNameChange={setUserName}
                avatarSrc={avatarSrc}
                onAvatarChange={setAvatarSrc}
                testDuration={testDuration}
                onDurationChange={setTestDuration}
                onStart={handleStartTest}
              />
            </motion.div>
          )}

          {step === "test" && currentQuestions.length > 0 && (
            <motion.div
              key="test"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35 }}
            >
              <div className="max-w-2xl mx-auto px-4 md:px-0 mb-6 text-center">
                <span className="text-xs font-mono tracking-widest text-[#747264] uppercase font-bold">
                  {testDuration === "short" ? "VERSI SINGKAT (20 SOAL)" : "VERSI LENGKAP (40 SOAL)"}
                </span>
                <p className="text-[10px] text-gray-400 mt-1">
                  Metode: Pembobotan Dikotomi Linear Filatova
                </p>
              </div>
              <QuestionCard
                question={currentQuestions[currentIndex]}
                currentIndex={currentIndex}
                totalQuestions={currentQuestions.length}
                selectedAnswer={answers[currentQuestions[currentIndex].id] ?? null}
                onAnswerSelect={handleAnswerSelect}
                onPrev={handlePrev}
                onNext={handleNext}
              />
            </motion.div>
          )}

          {step === "result" && testResult && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.45 }}
            >
              <ResultDisplay
                userName={userName}
                avatarSrc={avatarSrc}
                result={testResult}
                onReset={handleReset}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Humble footer */}
      <footer className="max-w-4xl mx-auto px-4 md:px-0 mt-8 pt-6 border-t border-[#E9E5DE] text-center text-xs text-[#747264] leading-relaxed">
        <p>&copy; 2026 SocionicsLab. Dirakit untuk asisten kejiwaan dan pemrosesan metabolisme informasi batiniah.</p>
        <p className="text-[10px] text-gray-400 mt-1">Dibuat murni berdasarkan algoritma linear scoring dari buku Ekaterina Filatova.</p>
      </footer>
    </div>
  );
}
