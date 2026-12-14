import { pending, type Amount, type Copy } from './types';

/**
 * A studio-approved package (PRD WEB-03): name, price, credits and validity only. Information only:
 * the website has no purchase action. Packages are bought outside the website and app.
 */
export interface PackageInfo {
  name: Copy;
  /** Price in Myanmar kyat (the studio currency). */
  price: Amount;
  credits: Amount;
  /** Days the package stays valid after activation. */
  validityDays: Amount;
}

export const CURRENCY = 'MMK';

const placeholderPackage = (n: number): PackageInfo => ({
  name: pending(`package name ${n}`),
  price: pending('price'),
  credits: pending('credits'),
  validityDays: pending('validity'),
});

/** Replace with the studio's approved packages (any number; the grid adapts). */
export const packages: readonly PackageInfo[] = [1, 2, 3].map(placeholderPackage);

export const packagesIntro: Copy = pending('an overview of the packages');

/** Shown under the package cards. A fact from the PRD, not marketing copy. */
export const packagesNotice = 'This website is for information only. Packages are arranged with the studio directly.';

/** Package terms: topics are fixed, the studio writes the wording. */
export const packageTerms: ReadonlyArray<{ topic: string; text: Copy }> = [
  { topic: 'Credits', text: pending('how credits work') },
  { topic: 'Validity', text: pending('how validity works') },
  { topic: 'Cancellations', text: pending('the cancellation policy') },
  { topic: 'Studio policies', text: pending('other studio policies') },
];
