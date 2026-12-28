export type Difficulty = 'Junior' | 'Senior' | 'Staff';
export type RoleTrack = 'fullstack_ai' | 'ai_security' | 'robotics_systems';
export type QuizMode = 'drill' | 'mock' | 'missed';

export interface QuizQuestion {
  id: string;
  chapterNum: string;
  part: string;
  difficulty: Difficulty;
  scenario: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  recruiterSignal: string;
  whyRight: string;
  whyWrong: string;
}

export type RawQuestionTuple = [
  chapterNum: string,
  difficulty: Difficulty,
  scenario: string,
  options: [string, string, string, string],
  correctIndex: 0 | 1 | 2 | 3,
  recruiterSignal: string,
  whyRight: string,
  whyWrong: string
];

export interface QuestionProgress {
  attempts: number;
  correct: number;
  streak: number;
  needsReview: boolean;
}

export type ProgressMap = Record<string, QuestionProgress>;

export function expandQuestions(part: string, tuples: RawQuestionTuple[]): QuizQuestion[] {
  const counts: Record<string, number> = {};
  return tuples.map(([chapterNum, difficulty, scenario, options, correctIndex, recruiterSignal, whyRight, whyWrong]) => {
    counts[chapterNum] = (counts[chapterNum] ?? 0) + 1;
    const seq = String(counts[chapterNum]).padStart(2, '0');
    return {
      id: `CH${chapterNum}-Q${seq}`,
      chapterNum,
      part,
      difficulty,
      scenario,
      options,
      correctIndex,
      recruiterSignal,
      whyRight,
      whyWrong,
    };
  });
}
