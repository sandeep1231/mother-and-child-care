import { ChangeDetectionStrategy, Component, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../../core/i18n/i18n.pipes';
import { SeoService } from '../../core/seo/seo.service';
import { PAGE_META } from '../../data/pages.data';
import { Icon } from '../../shared/ui/icon';

/** Branded 404. Also embedded by detail pages when a slug doesn't exist. */
@Component({
  selector: 'app-not-found',
  imports: [RouterLink, TranslatePipe, Icon],
  template: `
    <section class="nf">
      <div class="container">
        <div class="nf__arch" aria-hidden="true">
          <img src="/assets/brand/logo-mark.svg" alt="" width="96" height="96" />
        </div>
        <p class="eyebrow justify-content-center">{{ 'notFound.eyebrow' | t }}</p>
        <h1 class="display-title nf__title">{{ 'notFound.title' | t }}</h1>
        <p class="lead-text">{{ 'notFound.text' | t }}</p>
        <div class="d-flex flex-wrap gap-2 justify-content-center mt-4">
          <a class="btn btn-primary btn-lg" routerLink="/"><app-icon name="arrow-left" /> {{ 'common.backHome' | t }}</a>
          <a class="btn btn-outline-primary btn-lg" routerLink="/contact">{{ 'common.contactClinic' | t }}</a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .nf {
      padding: clamp(3rem, 2rem + 5vw, 7rem) 0;
      text-align: center;
    }
    .nf__arch {
      display: grid;
      place-items: center;
      width: 11rem;
      height: 13rem;
      margin: 0 auto 2rem;
      border-radius: 999px 999px 1.5rem 1.5rem;
      background: #f7e7e4;
    }
    .nf__title {
      font-size: clamp(2rem, 1.4rem + 2.4vw, 3.25rem);
      max-width: 18ch;
      margin-inline: auto;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFound {
  /** False when embedded inside another page that manages its own SEO. */
  readonly standalone = input(true);

  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      if (this.standalone()) seo.setPage({ ...PAGE_META.notFound, path: '/404', noindex: true });
    });
  }
}
