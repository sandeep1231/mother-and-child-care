import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CLINIC } from '../../core/config/clinic.config';
import { LocalizePipe, TranslatePipe } from '../../core/i18n/i18n.pipes';
import { I18nService } from '../../core/i18n/i18n.service';
import { TranslationKey } from '../../core/i18n/translations.en';
import { SeoService } from '../../core/seo/seo.service';
import { ContentRepository } from '../../data/content.repository';
import { HOME_CRUMB, PAGE_META } from '../../data/pages.data';
import { CtaBand } from '../../shared/ui/cta-band';
import { Icon } from '../../shared/ui/icon';
import { PageHero } from '../../shared/ui/page-hero';
import { Portrait } from '../../shared/ui/portrait';
import { Reveal } from '../../shared/ui/reveal.directive';

@Component({
  selector: 'app-about',
  imports: [RouterLink, TranslatePipe, LocalizePipe, PageHero, Icon, Portrait, CtaBand, Reveal],
  templateUrl: './about.html',
  styleUrl: './about.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  protected readonly i18n = inject(I18nService);
  protected readonly clinic = CLINIC;
  protected readonly doctors = inject(ContentRepository).doctors();
  protected readonly breadcrumbs = [HOME_CRUMB, { label: PAGE_META.about.title }];
  protected readonly values: { icon: string; title: TranslationKey; text: TranslationKey }[] = [
    { icon: 'clock', title: 'about.value1Title', text: 'about.value1Text' },
    { icon: 'translate', title: 'about.value2Title', text: 'about.value2Text' },
    { icon: 'shield-check', title: 'about.value3Title', text: 'about.value3Text' },
  ];

  constructor() {
    inject(SeoService).setPage({ ...PAGE_META.about, path: '/about', breadcrumbs: this.breadcrumbs });
  }
}
