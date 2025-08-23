export interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
}

export interface PracticeQuestion {
  number: number;
  question: string;
  options: string[];
  correct: number;
  difficulty: string;
  subject: string;
  explanation: string;
}

export interface MockTest {
  title: string;
  type: string;
  description: string;
  questions: number;
  duration: number;
}

export interface TestResult {
  testName: string;
  score: number;
  totalScore: number;
  accuracy: number;
  timeSpent: string;
  date: string;
  subjects: { [key: string]: number };
}

export interface Achievement {
  icon: string;
  title: string;
  description: string;
  date: string;
  rarity: string;
}