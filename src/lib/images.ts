/**
 * Temporary stock photos (Wikimedia Commons, free licences) so the layout can be judged with real
 * imagery. They are NOT Ellebarre's photos. Credits and licences: /public/images/stock/CREDITS.md, also
 * shown in the footer while these are in use. Replace with the studio's photography before launch, then
 * write a real `alt` for each and remove the credit line.
 */
export interface Img {
  src: string;
  /** Empty while the picture is decorative stock. Describe the real photo when it replaces it. */
  alt: string;
}

const stock = (name: string): Img => ({ src: `/images/stock/${name}.jpg`, alt: '' });

export const images = {
  hero: stock('reformer'),
  aboutMain: stock('reformer-class'),
  aboutDetail: stock('plank'),
  classes: [stock('reformer'), stock('class-inversion'), stock('plank')],
  gallery: [stock('studio-reformers'), stock('reformer-class'), stock('studio-lobby'), stock('class-inversion'), stock('studio-lounge'), stock('plank'), stock('studio-reception')],
  cta: stock('studio-reformers'),
  contact: stock('studio-reception'),
} as const;

/** True while any stock photo is still in use: the footer then shows the credit notice. */
export const usingStockPhotos = true;
