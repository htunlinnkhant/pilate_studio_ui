import { images, type Img } from '@/lib/images';
import { pending, type Copy } from './types';

/** Studio photographs (PRD WEB-04). Temporary stock photos until the studio supplies approved ones. */
export const gallery: ReadonlyArray<{ image: Img }> = images.gallery.map((image) => ({ image }));

export const galleryIntro: Copy = pending('a line about the studio photos');
