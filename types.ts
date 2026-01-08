
export interface Question {
  id: string;
  questionText: string;
  options: string[]; // Array of 4 strings (A, B, C, D)
  correctOptionIndex: number; // 0-3
  explanation: string; // Knowledge fact explaining the answer
}

export enum QuizState {
  MENU = 'MENU',
  STUDY = 'STUDY',
  CONFIG = 'CONFIG',
  LOADING = 'LOADING',
  PLAYING = 'PLAYING',
  FINISHED = 'FINISHED',
  ERROR = 'ERROR'
}

export interface QuizResult {
  score: number;
  totalQuestions: number;
  totalPoints: number;
  maxStreak: number;
  wrongAnswers: Question[];
  flaggedQuestions: Question[];
}

export type QuestionCount = 5 | 10 | 20;
