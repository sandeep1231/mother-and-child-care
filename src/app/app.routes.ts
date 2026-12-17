import { Routes } from '@angular/router';
import { GALLERY_PUBLISHED } from './data/gallery.data';

/** Every feature route is lazy-loaded. Topic pages share one component, selected by route data. */
export const routes: Routes = [
  { path: '', loadComponent: () => import('./features/home/home').then((m) => m.Home) },
  { path: 'about', loadComponent: () => import('./features/about/about').then((m) => m.About) },
  { path: 'doctors', loadComponent: () => import('./features/doctors/doctors').then((m) => m.Doctors) },
  {
    path: 'doctors/:slug',
    loadComponent: () => import('./features/doctors/doctor-detail').then((m) => m.DoctorDetail),
  },
  ...['womens-health', 'maternity-care', 'child-health', 'newborn-care'].map((topicId) => ({
    path: topicId,
    data: { topicId },
    loadComponent: () => import('./features/topics/topic-page').then((m) => m.TopicPageComponent),
  })),
  {
    path: 'vaccination',
    loadComponent: () => import('./features/tools/vaccination').then((m) => m.Vaccination),
  },
  {
    path: 'pregnancy-journey',
    loadComponent: () => import('./features/tools/pregnancy-journey').then((m) => m.PregnancyJourney),
  },
  {
    path: 'growth-development',
    loadComponent: () => import('./features/tools/growth-development').then((m) => m.GrowthDevelopment),
  },
  { path: 'resources', loadComponent: () => import('./features/resources/resources').then((m) => m.Resources) },
  {
    path: 'resources/:slug',
    loadComponent: () => import('./features/resources/article').then((m) => m.ArticlePage),
  },
  // The Gallery exists only once an approved photograph has been added.
  ...(GALLERY_PUBLISHED
    ? [{ path: 'gallery', loadComponent: () => import('./features/gallery/gallery').then((m) => m.Gallery) }]
    : []),
  { path: 'contact', loadComponent: () => import('./features/contact/contact').then((m) => m.Contact) },
  {
    path: 'privacy',
    data: { kind: 'privacy' },
    loadComponent: () => import('./features/legal/legal').then((m) => m.Legal),
  },
  {
    path: 'disclaimer',
    data: { kind: 'disclaimer' },
    loadComponent: () => import('./features/legal/legal').then((m) => m.Legal),
  },
  { path: '**', loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound) },
];
