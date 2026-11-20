export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  { id: 'lecture', name: 'Lecture Kit', image: 'lecture' },
  { id: 'snacks', name: 'Study Breaks', image: 'snacks' },
  { id: 'study', name: 'Desk Gear', image: 'study' },
  { id: 'bottles', name: 'Bottle Bar', image: 'bottles' },
  { id: 'dorm', name: 'Dorm Corner', image: 'dorm' },
];
