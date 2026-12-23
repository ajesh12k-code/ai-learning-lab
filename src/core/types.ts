import React from 'react';

export interface ChapterModule {
  id: string;
  number: string;
  part: string;
  title: string;
  subtitle: string;
  component: React.FC;
}
