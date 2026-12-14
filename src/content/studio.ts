import { pending, type Copy } from './types';

/**
 * Studio introduction and brand identity (PRD WEB-01). Every entry is a placeholder until the studio
 * supplies approved wording. Nothing here is invented.
 */
export const studio = {
  /** Hero: one or two sentences introducing the studio. */
  intro: pending('studio introduction') as Copy,
  /** Short line under the About heading on the home page. */
  aboutIntro: pending('short studio introduction') as Copy,
  story: {
    intro: pending('how the studio began') as Copy,
    paragraphs: [pending('the studio story and what members can expect')] as Copy[],
  },
  founder: {
    quote: pending('a quote from the founder') as Copy,
    name: pending('founder name') as Copy,
    role: 'Founder' as Copy,
  },
  /** Brand values or teaching principles, three items. */
  principles: [
    { title: pending('principle 1') as Copy, text: pending('principle 1 description') as Copy },
    { title: pending('principle 2') as Copy, text: pending('principle 2 description') as Copy },
    { title: pending('principle 3') as Copy, text: pending('principle 3 description') as Copy },
  ],
  /** Key facts shown under the hero. Labels are fixed; values come from the studio. */
  facts: [
    { label: 'Class size', value: pending('maximum class size') as Copy },
    { label: 'Session length', value: pending('session length') as Copy },
    { label: 'Instructors', value: pending('number or description of instructors') as Copy },
    { label: 'Location', value: pending('area or neighbourhood') as Copy },
  ],
  space: pending('a description of the studio space') as Copy,
  footer: {
    line1: pending('closing line') as Copy,
    line2: pending('second closing line') as Copy,
    brandLine: pending('brand line') as Copy,
  },
} as const;
