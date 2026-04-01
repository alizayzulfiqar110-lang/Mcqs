export interface Topic {
  id: number;
  name: string;
}

export interface Subject {
  id: string;
  name: string;
  weightage: string;
  topics: string[];
}

export interface MCQ {
  question: string;
  options: string[];
  correctAnswer: number; // Index of the correct option
  explanation: string;
  topic: string;
}

export type QuizState = 'idle' | 'loading' | 'quiz' | 'result';
