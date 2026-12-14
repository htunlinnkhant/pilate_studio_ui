import { pending, type Copy } from './types';

/** First-visit questions and answers. The studio writes both; none are invented here. */
export const faq: ReadonlyArray<{ question: Copy; answer: Copy }> = [1, 2, 3, 4].map((n) => ({
  question: pending(`question ${n}`),
  answer: pending(`answer ${n}`),
}));

export const faqIntro: Copy = pending('a short line introducing the questions');
