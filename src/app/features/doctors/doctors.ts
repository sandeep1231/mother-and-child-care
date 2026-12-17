import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslatePipe } from '../../core/i18n/i18n.pipes';
import { SeoService } from '../../core/seo/seo.service';
import { physicianSchema } from '../../core/seo/structured-data';
import { ContentRepository } from '../../data/content.repository';
import { HOME_CRUMB, PAGE_META } from '../../data/pages.data';
import { CtaBand } from '../../shared/ui/cta-band';
import { DoctorCard } from '../../shared/ui/doctor-card';
import { PageHero } from '../../shared/ui/page-hero';

@Component({
  selector: 'app-doctors',
  imports: [TranslatePipe, PageHero, DoctorCard, CtaBand],
  template: `
    <app-page-hero
      tone="sage"
      icon="people"
      [eyebrow]="'doctors.eyebrow' | t"
      [title]="'doctors.title' | t"
      [intro]="'doctors.intro' | t"
      [breadcrumbs]="breadcrumbs"
    />
    <section class="section">
      <div class="container">
        <div class="row g-4">
          @for (doctor of doctors; track doctor.slug) {
            <div class="col-xl-6">
              <app-doctor-card [doctor]="doctor" />
            </div>
          }
        </div>
      </div>
    </section>
    <app-cta-band [title]="'doctor.contactTitle' | t" [text]="'contact.noBooking' | t" />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Doctors {
  protected readonly doctors = inject(ContentRepository).doctors();
  protected readonly breadcrumbs = [HOME_CRUMB, { label: PAGE_META.doctors.title }];

  constructor() {
    inject(SeoService).setPage({
      ...PAGE_META.doctors,
      path: '/doctors',
      breadcrumbs: this.breadcrumbs,
      structuredData: this.doctors.map(physicianSchema),
    });
  }
}
