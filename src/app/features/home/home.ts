import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContactLinksService } from '../../core/contact/contact-links.service';
import { TranslatePipe } from '../../core/i18n/i18n.pipes';
import { TranslationKey } from '../../core/i18n/translations.en';
import { SeoService } from '../../core/seo/seo.service';
import { clinicSchema } from '../../core/seo/structured-data';
import { ContentRepository } from '../../data/content.repository';
import { PAGE_META } from '../../data/pages.data';
import { DueDateCalculator } from '../../shared/tools/due-date-calculator';
import { ArticleCard } from '../../shared/ui/article-card';
import { ClinicDetails } from '../../shared/ui/clinic-details';
import { ContactActions } from '../../shared/ui/contact-actions';
import { DoctorCard } from '../../shared/ui/doctor-card';
import { EmergencyNote } from '../../shared/ui/emergency-note';
import { FaqAccordion } from '../../shared/ui/faq-accordion';
import { GalleryLightbox } from '../../shared/ui/gallery-lightbox';
import { Icon } from '../../shared/ui/icon';
import { Reveal } from '../../shared/ui/reveal.directive';
import { SectionHeading } from '../../shared/ui/section-heading';
import { ServiceCard } from '../../shared/ui/service-card';

@Component({
  selector: 'app-home',
  imports: [
    RouterLink,
    TranslatePipe,
    Icon,
    Reveal,
    SectionHeading,
    DoctorCard,
    ServiceCard,
    ArticleCard,
    FaqAccordion,
    GalleryLightbox,
    DueDateCalculator,
    ContactActions,
    ClinicDetails,
    EmergencyNote,
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  private readonly repo = inject(ContentRepository);
  protected readonly contact = inject(ContactLinksService);

  protected readonly doctors = this.repo.doctors();
  protected readonly services = this.repo.services();
  protected readonly articles = this.repo.articles().slice(0, 3);
  protected readonly faqs = [...this.repo.faqs('clinic'), ...this.repo.faqs('visit')].slice(0, 5);
  protected readonly gallery = this.repo.gallery();

  protected readonly trust: { icon: string; label: TranslationKey }[] = [
    { icon: 'heart-pulse', label: 'home.trust1' },
    { icon: 'patch-check', label: 'home.trust2' },
    { icon: 'house-heart', label: 'home.trust3' },
  ];

  protected readonly journey: { title: TranslationKey; text: TranslationKey; icon: string }[] = [
    { title: 'home.journey1Title', text: 'home.journey1Text', icon: 'search' },
    { title: 'home.journey2Title', text: 'home.journey2Text', icon: 'people' },
    { title: 'home.journey3Title', text: 'home.journey3Text', icon: 'chat-heart' },
    { title: 'home.journey4Title', text: 'home.journey4Text', icon: 'clipboard2-pulse' },
  ];

  protected readonly specialities = [
    {
      route: '/womens-health',
      tone: 'blush',
      icon: 'flower1',
      title: 'nav.womensHealth' as TranslationKey,
      text: 'home.womenCardText' as TranslationKey,
      cta: 'home.exploreWomen' as TranslationKey,
      doctor: this.doctors.find((d) => d.speciality === 'womens-health'),
      topics: ['nav.maternity', 'nav.pregnancyJourney'] as TranslationKey[],
      topicRoutes: ['/maternity-care', '/pregnancy-journey'],
    },
    {
      route: '/child-health',
      tone: 'sage',
      icon: 'balloon-heart',
      title: 'nav.childHealth' as TranslationKey,
      text: 'home.childCardText' as TranslationKey,
      cta: 'home.exploreChild' as TranslationKey,
      doctor: this.doctors.find((d) => d.speciality === 'child-health'),
      topics: ['nav.newborn', 'nav.vaccination', 'nav.growth'] as TranslationKey[],
      topicRoutes: ['/newborn-care', '/vaccination', '/growth-development'],
    },
  ];

  constructor() {
    inject(SeoService).setPage({
      ...PAGE_META.home,
      path: '/',
      structuredData: [clinicSchema()],
    });
  }
}
