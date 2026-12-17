import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LocalizePipe, TranslatePipe } from '../../core/i18n/i18n.pipes';
import { I18nService } from '../../core/i18n/i18n.service';
import { TranslationKey } from '../../core/i18n/translations.en';
import { Approval } from '../../core/models/content.models';
import { SeoService } from '../../core/seo/seo.service';
import { ContentRepository } from '../../data/content.repository';
import { HOME_CRUMB, PAGE_META } from '../../data/pages.data';
import { ContentSections } from '../../shared/ui/content-sections';
import { CtaBand } from '../../shared/ui/cta-band';
import { EmergencyNote } from '../../shared/ui/emergency-note';
import { Icon } from '../../shared/ui/icon';
import { PageHero } from '../../shared/ui/page-hero';
import { NotFound } from '../not-found/not-found';

@Component({
  selector: 'app-article',
  imports: [
    RouterLink,
    TranslatePipe,
    LocalizePipe,
    PageHero,
    ContentSections,
    EmergencyNote,
    CtaBand,
    Icon,
    NotFound,
  ],
  templateUrl: './article.html',
  styles: `
    .review {
      display: grid;
      gap: 1rem;
      padding: 1.5rem;
      border-radius: 1.5rem;
      background: #fff;
      border: 1px solid rgba(38, 59, 59, 0.1);
      position: sticky;
      top: 6rem;
    }
    .review dt {
      font-size: 0.78rem;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #245d57;
    }
    .review dd {
      margin: 0.2rem 0 0;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ArticlePage {
  private readonly repo = inject(ContentRepository);
  private readonly i18n = inject(I18nService);
  readonly slug = input.required<string>();

  protected readonly article = computed(() => this.repo.article(this.slug()));
  protected readonly approval = computed<Approval | null>(() => {
    const a = this.article();
    return a ? { status: a.review.status, source: a.review.source } : null;
  });
  protected readonly categoryKey = computed(
    () => `resources.cat.${this.article()?.category ?? 'pregnancy'}` as TranslationKey,
  );
  protected readonly statusKey = computed(
    () => `article.status.${this.article()?.review.status ?? 'draft'}` as TranslationKey,
  );
  protected readonly reviewedOn = computed(() => {
    const date = this.article()?.review.lastReviewed;
    return date
      ? new Intl.DateTimeFormat(this.i18n.locale(), { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`))
      : null;
  });
  protected readonly breadcrumbs = computed(() => [
    HOME_CRUMB,
    { label: PAGE_META.resources.title, route: '/resources' },
    { label: this.article()?.title ?? PAGE_META.notFound.title },
  ]);

  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const a = this.article();
      if (!a) {
        seo.setPage({ ...PAGE_META.notFound, path: `/resources/${this.slug()}`, noindex: true });
        return;
      }
      seo.setPage({
        title: a.title,
        description: a.summary,
        path: `/resources/${a.slug}`,
        breadcrumbs: this.breadcrumbs(),
        noindex: a.review.status !== 'approved',
      });
    });
  }
}
