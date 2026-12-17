import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CLINIC } from '../../core/config/clinic.config';
import { TranslatePipe } from '../../core/i18n/i18n.pipes';
import { SeoService } from '../../core/seo/seo.service';
import { clinicSchema } from '../../core/seo/structured-data';
import { HOME_CRUMB, PAGE_META } from '../../data/pages.data';
import { ClinicDetails } from '../../shared/ui/clinic-details';
import { ContactActions } from '../../shared/ui/contact-actions';
import { EmergencyNote } from '../../shared/ui/emergency-note';
import { Icon } from '../../shared/ui/icon';
import { PageHero } from '../../shared/ui/page-hero';

@Component({
  selector: 'app-contact',
  imports: [RouterLink, TranslatePipe, PageHero, ContactActions, ClinicDetails, EmergencyNote, Icon],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {
  protected readonly clinic = CLINIC;
  protected readonly breadcrumbs = [HOME_CRUMB, { label: PAGE_META.contact.title }];

  constructor() {
    inject(SeoService).setPage({
      ...PAGE_META.contact,
      path: '/contact',
      breadcrumbs: this.breadcrumbs,
      structuredData: [clinicSchema()],
    });
  }
}
