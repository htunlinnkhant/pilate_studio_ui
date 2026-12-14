import { pending, type Copy } from './types';

/**
 * Studio contact details (PRD WEB-04), shown as plain text only: never as phone, email, messaging or
 * map links, and never with a form.
 */
export const contact = {
  addressLines: [pending('street address')] as Copy[],
  phone: pending('phone number') as Copy,
  email: pending('email address') as Copy,
  hours: [
    { days: 'Weekdays', hours: pending('opening hours') as Copy },
    { days: 'Weekends', hours: pending('opening hours') as Copy },
  ],
  /** One line about the location, shown on the pink panel. */
  locationLine: pending('a line about the location') as Copy,
  /** Short street label on the panel. */
  street: pending('street name') as Copy,
  intro: pending('a short note for visitors') as Copy,
} as const;
