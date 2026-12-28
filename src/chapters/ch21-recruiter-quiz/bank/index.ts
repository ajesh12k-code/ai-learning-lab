import { QuizQuestion } from '../types';
import { ALL_PART1_QUESTIONS } from './bankPart1FoundationsPartB';
import { PART2_QUESTIONS } from './bankPart2Robotics';
import { PART3_QUESTIONS } from './bankPart3Harnesses';
import { PART4_QUESTIONS } from './bankPart4Security';
import { PART5_QUESTIONS } from './bankPart5Guardrails';
import { PART6_QUESTIONS } from './bankPart6Governance';

export const ALL_QUIZ_QUESTIONS: QuizQuestion[] = [
  ...ALL_PART1_QUESTIONS,
  ...PART2_QUESTIONS,
  ...PART3_QUESTIONS,
  ...PART4_QUESTIONS,
  ...PART5_QUESTIONS,
  ...PART6_QUESTIONS,
];
