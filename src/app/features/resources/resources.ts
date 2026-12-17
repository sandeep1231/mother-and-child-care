import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { TranslatePipe } from '../../core/i18n/i18n.pipes';
import { I18nService } from '../../core/i18n/i18n.service';
import { TranslationKey } from '../../core/i18n/translations.en';
import { ArticleCategory } from '../../core/models/content.models';
import { SeoService } from '../../core/seo/seo.service';
import { ContentRepository } from '../../data/content.repository';
import { HOME_CRUMB, PAGE_META } from '../../data/pages.data';
import { ArticleCard } from '../../shared/ui/article-card';
import { FaqAccordion } from '../../shared/ui/faq-accordion';
import { Icon } from '../../shared/ui/icon';
import { PageHero } from '../../shared/ui/page-hero';
import { TopicCard } from '../../shared/ui/topic-card';

type Filter = ArticleCategory | 'all';

@Component({
  selector: 'app-resources',
  imports: [TranslatePipe, PageHero, ArticleCard, FaqAccordion, Icon, TopicCard],
  templateUrl: './resources.html',
  styleUrl: './resources.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Resources {
  private readonly repo = inject(ContentRepository);
  private readonly i18n = inject(I18nService);
  protected readonly breadcrumbs = [HOME_CRUMB, { label: PAGE_META.resources.title }];

  protected readonly articles = this.repo.articles();
  protected readonly faqs = this.repo.faqs();
  protected readonly topicGroups: { label: TranslationKey; tone: 'blush' | 'sage'; topics: ReturnType<ContentRepository['topics']> }[] = [
    { label: 'nav.womensHealth', tone: 'blush', topics: this.repo.topics('sanghamitra-satpathy') },
    { label: 'nav.childHealth', tone: 'sage', topics: this.repo.topics('biswajit-mishra') },
  ];
  protected readonly query = signal('');
  protected readonly filter = signal<Filter>('all');

  protected readonly filters = computed(() => {
    const present = new Set(this.articles.map((a) => a.category));
    const all: Filter[] = ['all', 'pregnancy', 'newborn', 'child-health', 'womens-health'];
    return all
      .filter((f) => f === 'all' || present.has(f))
      .map((f) => ({ id: f, label: (f === 'all' ? 'resources.filterAll' : `resources.cat.${f}`) as TranslationKey }));
  });

  protected readonly results = computed(() => {
    const words = this.query().toLowerCase().split(/\s+/).filter(Boolean);
    const filter = this.filter();
    this.i18n.lang(); // re-run when the language changes
    return this.articles.filter((a) => {
      if (filter !== 'all' && a.category !== filter) return false;
      if (!words.length) return true;
      const haystack = [a.title.en, a.title.or, a.summary.en, a.summary.or, ...a.sections.map((s) => s.heading.en + ' ' + s.heading.or)]
        .join(' ')
        .toLowerCase();
      return words.every((w) => haystack.includes(w));
    });
  });

  constructor() {
    inject(SeoService).setPage({ ...PAGE_META.resources, path: '/resources', breadcrumbs: this.breadcrumbs });
  }
}
