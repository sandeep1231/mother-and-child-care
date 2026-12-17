import { inject } from '@angular/core';
import { RenderMode, ServerRoute } from '@angular/ssr';
import { ContentRepository } from './data/content.repository';
import { GALLERY_PUBLISHED } from './data/gallery.data';

const STATIC_PAGES = [
  '',
  'about',
  'doctors',
  'womens-health',
  'maternity-care',
  'child-health',
  'newborn-care',
  'vaccination',
  'pregnancy-journey',
  'growth-development',
  'resources',
  ...(GALLERY_PUBLISHED ? ['gallery'] : []),
  'contact',
  'privacy',
  'disclaimer',
];

/**
 * Static prerendering: every public page becomes an HTML file at build time, so the
 * site deploys to any static host with no Node server. Unknown URLs fall back to the
 * client-rendered shell (copied to 404.html by scripts/postbuild.mjs).
 */
export const serverRoutes: ServerRoute[] = [
  ...STATIC_PAGES.map((path): ServerRoute => ({ path, renderMode: RenderMode.Prerender })),
  {
    path: 'doctors/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => inject(ContentRepository).doctors().map((d) => ({ slug: d.slug })),
  },
  {
    path: 'resources/:slug',
    renderMode: RenderMode.Prerender,
    // Only articles visible in this build are prerendered (drafts are excluded in production).
    getPrerenderParams: async () => inject(ContentRepository).articles().map((a) => ({ slug: a.slug })),
  },
  { path: '**', renderMode: RenderMode.Client },
];
