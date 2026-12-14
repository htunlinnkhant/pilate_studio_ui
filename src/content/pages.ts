import { images, type Img } from '@/lib/images';
import { pending, type Copy } from './types';

/** Title banner content for each inner page. Labels and titles are page names, not marketing copy. */
export interface PageHeading {
  eyebrow: string;
  title: string;
  accent?: string;
  intro: Copy;
  image: Img;
}

export const pages = {
  about: { eyebrow: 'About', title: 'About', accent: 'Ellebarre', intro: pending('a one-line introduction'), image: images.gallery[0] },
  classes: { eyebrow: 'Classes', title: 'Our', accent: 'classes', intro: pending('a one-line introduction to the classes'), image: images.aboutMain },
  packages: { eyebrow: 'Packages', title: 'Packages and', accent: 'pricing', intro: pending('a one-line introduction to the packages'), image: images.cta },
  gallery: { eyebrow: 'Gallery', title: 'Inside the', accent: 'studio', intro: pending('a one-line introduction to the gallery'), image: images.gallery[2] },
  contact: { eyebrow: 'Contact', title: 'Visit the', accent: 'studio', intro: pending('a one-line introduction for visitors'), image: images.contact },
} satisfies Record<string, PageHeading>;
