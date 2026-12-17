import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideClientHydration, withIncrementalHydration } from '@angular/platform-browser';
import {
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
} from '@angular/router';

import { routes } from './app.routes';
import { ContentRepository, StaticContentRepository } from './data/content.repository';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
    ),
    // Incremental hydration (includes event replay): below-the-fold blocks stay as prerendered
    // HTML and only hydrate when they scroll into view or are interacted with.
    provideClientHydration(withIncrementalHydration()),
    // Phase 2: replace with an API-backed implementation of ContentRepository.
    { provide: ContentRepository, useClass: StaticContentRepository },
  ],
};
