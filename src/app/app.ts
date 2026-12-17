import { ChangeDetectionStrategy, Component, afterNextRender, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslatePipe } from './core/i18n/i18n.pipes';
import { I18nService } from './core/i18n/i18n.service';
import { Footer } from './layout/footer/footer';
import { Header } from './layout/header/header';
import { MobileContactBar } from './layout/mobile-contact-bar/mobile-contact-bar';
import { FaqAssistant } from './shared/assistant/faq-assistant';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, MobileContactBar, FaqAssistant, TranslatePipe],
  template: `
    <a class="skip-link" href="#main" (click)="skipToMain($event)">{{ 'common.skipToContent' | t }}</a>
    <app-header />
    <main id="main" tabindex="-1">
      <router-outlet />
    </main>
    @defer (on viewport; hydrate on viewport) {
      <app-footer />
    } @placeholder {
      <div style="min-height: 40rem; background: #1a4642"></div>
    }
    <app-mobile-contact-bar />
    @defer (on idle; hydrate on interaction) {
      <app-faq-assistant />
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  constructor() {
    const i18n = inject(I18nService);
    afterNextRender(() => i18n.restorePreference());
  }

  /** With <base href="/">, a plain "#main" link would navigate home — move focus instead. */
  protected skipToMain(event: Event): void {
    event.preventDefault();
    const main = document.getElementById('main');
    main?.focus();
    main?.scrollIntoView();
  }
}
