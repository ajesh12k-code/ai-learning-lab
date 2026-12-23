import { ChapterModule } from './types';
import { OverviewChapter } from '../chapters/ch00-overview';

export const CHAPTERS: ChapterModule[] = [
  {
    id: 'overview',
    number: '00',
    part: 'Start Here',
    title: 'Curriculum & Architecture',
    subtitle: 'How this modular lab is structured',
    component: OverviewChapter,
  },
];
