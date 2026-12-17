import { isVisible } from '../core/content/content-visibility';
import { Approval, GalleryImage } from '../core/models/content.models';

const AWAITING: Approval = {
  status: 'pending',
  source: 'Planned photograph',
  note: 'Supply an approved photograph (WebP/AVIF, with width and height) and set src.',
};

/**
 * Gallery slots. Only approved facility photographs (with `src` set) are published.
 * While none are approved, the Gallery page and its links are hidden entirely.
 */
export const GALLERY: GalleryImage[] = [
  {
    id: 'entrance',
    src: null,
    width: 1200,
    height: 900,
    alt: { en: 'Clinic entrance', or: 'କ୍ଲିନିକର ପ୍ରବେଶ ଦ୍ୱାର' },
    caption: { en: 'Clinic entrance', or: 'କ୍ଲିନିକର ପ୍ରବେଶ ଦ୍ୱାର' },
    approval: AWAITING,
  },
  {
    id: 'reception',
    src: null,
    width: 1200,
    height: 900,
    alt: { en: 'Reception and waiting area', or: 'ସ୍ୱାଗତ କକ୍ଷ ଓ ଅପେକ୍ଷା ସ୍ଥାନ' },
    caption: { en: 'Reception and waiting area', or: 'ସ୍ୱାଗତ କକ୍ଷ ଓ ଅପେକ୍ଷା ସ୍ଥାନ' },
    approval: AWAITING,
  },
  {
    id: 'consultation',
    src: null,
    width: 1200,
    height: 900,
    alt: { en: 'Consultation room', or: 'ପରାମର୍ଶ କକ୍ଷ' },
    caption: { en: 'Consultation room', or: 'ପରାମର୍ଶ କକ୍ଷ' },
    approval: AWAITING,
  },
  {
    id: 'children',
    src: null,
    width: 1200,
    height: 900,
    alt: { en: 'Children’s waiting corner', or: 'ପିଲାଙ୍କ ଅପେକ୍ଷା କୋଣ' },
    caption: { en: 'Children’s waiting corner', or: 'ପିଲାଙ୍କ ଅପେକ୍ଷା କୋଣ' },
    approval: AWAITING,
  },
];

/** True once at least one approved photograph exists — controls the Gallery page and links. */
export const GALLERY_PUBLISHED = GALLERY.some((g) => isVisible(g.approval) && !!g.src);
