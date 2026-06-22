export enum SocionicsFunction {
  P = "Practical Thinking (P)",
  L = "Structural Thinking (L)",
  E = "Emotional Feeling (E)",
  R = "Relational Feeling (R)",
  F = "Volitional Sensation (F)",
  S = "Self-perceptive Sensation (S)",
  I = "Potentiality Intuition (I)",
  T = "Temporal Intuition (T)",
}

export type DichotomyPole = "E" | "I" | "Rational" | "Irrational" | "Feeling" | "Thinking" | "Sensation" | "Intuition";

export interface Question {
  id: string; // e.g. "col1_q1"
  column: number; // 1 to 10
  line: number; // 1 to 4
  questionText: string;
  optionA: {
    text: string;
    description: string;
  };
  optionB: {
    text: string;
    description: string;
  };
}

export interface ModelJChannel {
  channelNumber: number; // 1 to 4 (dominant, creative, role/vulnerable, suggestible)
  functionSymbol: "P" | "L" | "E" | "R" | "F" | "S" | "I" | "T";
  name: string;
  description: string;
  roleDescription: string;
}

export interface TypeProfile {
  typeId: string; // e.g., "TSE", "STI", "FII"
  code: string; // e.g., "P S", "S P", "R I"
  nameIndonesian: string;
  characteristicName: string; // e.g., "The Professional", "The Romantic"
  indonesianNickname: string; // e.g., "Sang Profesional", "Sang Romantis"
  mindsetGroup: "PRAGMATICS" | "RESEARCHERS" | "SOCIALISTS" | "HUMANISTS";
  quadra: "Alpha" | "Beta" | "Gamma" | "Delta";
  dominantPole: string; // "Extravert" or "Introvert"
  rationalIrrational: "Rational" | "Irrational";
  primaryDichotomies: string;
  generalDescription: string;
  strengths: string[];
  weaknesses: string[];
  modelJ: ModelJChannel[];
  dualTypeId: string; // e.g., "FII" for LII
  dualName: string;
  jobOptions: string[];
  famousFigures: string[];
}

export interface TestResult {
  scores: {
    line1: number; // E vs I
    line2: number; // Rational vs Irrational
    line3: number; // Feeling vs Thinking
    line4: number; // Sensation vs Intuition
  };
  typeProfile: TypeProfile;
  subType: "Primary" | "Secondary";
}
