import { ChapterModule } from './types';
import { OverviewChapter } from '../chapters/ch00-overview';
import { SearchAlgorithmsChapter } from '../chapters/ch01-search-algorithms';
import { NeuralNetworksChapter } from '../chapters/ch02-neural-networks';

export const CHAPTERS: ChapterModule[] = [
  { id: 'overview', number: '00', part: 'Start Here', title: 'Curriculum & Architecture', subtitle: 'How this modular lab works', component: OverviewChapter },
  { id: 'search-algorithms', number: '01', part: 'Part I: Foundations', title: 'Search Algorithms & Planning', subtitle: 'BFS, DFS, Greedy & A* pathfinding', component: SearchAlgorithmsChapter },
  { id: 'neural-networks', number: '02', part: 'Part I: Foundations', title: 'Neural Networks & Learning', subtitle: 'Weights, ReLU, gradient descent', component: NeuralNetworksChapter },
];
