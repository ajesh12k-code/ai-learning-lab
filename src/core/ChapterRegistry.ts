import { ChapterModule } from './types';
import { OverviewChapter } from '../chapters/ch00-overview';
import { SearchAlgorithmsChapter } from '../chapters/ch01-search-algorithms';

export const CHAPTERS: ChapterModule[] = [
  {
    id: 'overview',
    number: '00',
    part: 'Start Here',
    title: 'Curriculum & Architecture',
    subtitle: 'How this modular lab is structured',
    component: OverviewChapter,
  },
  {
    id: 'search-algorithms',
    number: '01',
    part: 'Part I: Foundations',
    title: 'Search Algorithms & Planning',
    subtitle: 'BFS, DFS, Greedy & A* pathfinding',
    component: SearchAlgorithmsChapter,
  },
];
