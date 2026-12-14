import { pending, type Copy } from './types';

/** One class type or service (PRD WEB-02). */
export interface ClassType {
  name: Copy;
  category: Copy;
  description: Copy;
  duration: Copy;
  level: Copy;
  focus: Copy;
}

const placeholderClass = (n: number): ClassType => ({
  name: pending(`class name ${n}`),
  category: pending('category'),
  description: pending('class description'),
  duration: pending('duration'),
  level: pending('level'),
  focus: pending('focus'),
});

/** Replace with the studio's real class list (any number of entries; the grid adapts). */
export const classes: readonly ClassType[] = [1, 2, 3, 4].map(placeholderClass);

export const classesIntro: Copy = pending('an overview of the classes and services');

/** "Before your first class": topics are fixed, the studio writes the answers. */
export const firstVisit: ReadonlyArray<{ topic: string; text: Copy }> = [
  { topic: 'What to wear', text: pending('what to wear') },
  { topic: 'What to bring', text: pending('what to bring') },
  { topic: 'When to arrive', text: pending('when to arrive') },
  { topic: 'Experience level', text: pending('who the classes suit') },
];
