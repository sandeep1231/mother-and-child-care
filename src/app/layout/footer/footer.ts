import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CLINIC } from '../../core/config/clinic.config';
import { ContactLinksService } from '../../core/contact/contact-links.service';
import { visibleField } from '../../core/content/content-visibility';
import { Icon } from '../../shared/ui/icon';
import { LocalizePipe, TranslatePipe } from '../../core/i18n/i18n.pipes';
import { TranslationKey } from '../../core/i18n/translations.en';
import { GALLERY_PUBLISHED } from '../../data/gallery.data';

interface FooterLink {
  path: string;
  label: TranslationKey;
}

@Component({
  selector: 'app-footer',
  imports: [RouterLink, TranslatePipe, LocalizePipe, Icon],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly clinic = CLINIC;
  protected readonly year = new Date().getFullYear();
  protected readonly address = visibleField(CLINIC.address);
  /** Main line and first mobile — the full list is on the Contact page. */
  protected readonly phones = inject(ContactLinksService).phones.slice(0, 2);

  protected readonly columns: { title: TranslationKey; links: FooterLink[] }[] = [
    {
      title: 'nav.womensHealth',
      links: [
        { path: '/womens-health', label: 'nav.womensHealth' },
        { path: '/maternity-care', label: 'nav.maternity' },
        { path: '/pregnancy-journey', label: 'nav.pregnancyJourney' },
      ],
    },
    {
      title: 'nav.childHealth',
      links: [
        { path: '/child-health', label: 'nav.childHealth' },
        { path: '/newborn-care', label: 'nav.newborn' },
        { path: '/vaccination', label: 'nav.vaccination' },
        { path: '/growth-development', label: 'nav.growth' },
      ],
    },
    {
      title: 'footer.clinicTitle',
      links: [
        { path: '/about', label: 'nav.about' },
        { path: '/doctors', label: 'nav.doctors' },
        { path: '/resources', label: 'nav.resources' },
        ...(GALLERY_PUBLISHED ? [{ path: '/gallery', label: 'nav.gallery' } as FooterLink] : []),
        { path: '/contact', label: 'nav.contact' },
      ],
    },
    {
      title: 'footer.legalTitle',
      links: [
        { path: '/privacy', label: 'nav.privacy' },
        { path: '/disclaimer', label: 'nav.disclaimer' },
      ],
    },
  ];
}
