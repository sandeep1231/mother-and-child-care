import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LocalizePipe, TranslatePipe } from '../../core/i18n/i18n.pipes';
import { TopicPage } from '../../core/models/content.models';
import { SeoService } from '../../core/seo/seo.service';
import { ContentRepository } from '../../data/content.repository';
import { HOME_CRUMB } from '../../data/pages.data';
import { ContentSections } from '../../shared/ui/content-sections';
import { CtaBand } from '../../shared/ui/cta-band';
import { FaqAccordion } from '../../shared/ui/faq-accordion';
import { Icon } from '../../shared/ui/icon';
import { PageHero } from '../../shared/ui/page-hero';
import { VisitPrep } from '../../shared/ui/visit-prep';

/**
 * Shared layout for the care pages: hero, optional tool (projected content),
 * reviewed sections, specialist, FAQs and related links.
 */
@Component({
  selector: 'app-topic-layout',
  imports: [
    RouterLink,
    TranslatePipe,
    LocalizePipe,
    PageHero,
    ContentSections,
    FaqAccordion,
    CtaBand,
    Icon,
    VisitPrep,
  ],
  templateUrl: './topic-layout.html',
  styleUrl: './topic-layout.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TopicLayout {
  private readonly repo = inject(ContentRepository);
  private readonly seo = inject(SeoService);
  readonly topicId = input.required<string>();
  /** True when the page projects its own tool content into the main column. */
  readonly hasTools = input(false);

  protected readonly topic = computed(() => this.repo.topic(this.topicId()) as TopicPage);
  protected readonly sectionsVisible = computed(() => this.repo.topicSectionsVisible(this.topic()));
  /** The approved service card that matches this page, shown as "What this covers". */
  protected readonly service = computed(() => this.repo.services().find((s) => s.route === `/${this.topicId()}`));
  protected readonly doctor = computed(() => this.repo.doctor(this.topic().doctorSlug));
  protected readonly faqs = computed(() => {
    const t = this.topic().faqTopic;
    return t ? this.repo.faqs(t) : [];
  });
  protected readonly breadcrumbs = computed(() => {
    const t = this.topic();
    const parent =
      t.id === 'maternity-care' || t.id === 'pregnancy-journey'
        ? [{ label: { en: 'Women’s Health', or: 'ମହିଳା ସ୍ୱାସ୍ଥ୍ୟ' }, route: '/womens-health' }]
        : t.id === 'newborn-care' || t.id === 'vaccination' || t.id === 'growth-development'
          ? [{ label: { en: 'Child Health', or: 'ଶିଶୁ ସ୍ୱାସ୍ଥ୍ୟ' }, route: '/child-health' }]
          : [];
    return [HOME_CRUMB, ...parent, { label: t.eyebrow }];
  });

  constructor() {
    effect(() => {
      const t = this.topic();
      this.seo.setPage({
        title: t.eyebrow,
        description: t.intro,
        path: `/${t.id}`,
        breadcrumbs: this.breadcrumbs(),
      });
    });
  }
}
