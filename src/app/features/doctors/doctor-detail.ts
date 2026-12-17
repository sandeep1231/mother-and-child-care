import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { isVisible, visibleField } from '../../core/content/content-visibility';
import { LocalizePipe, TranslatePipe } from '../../core/i18n/i18n.pipes';
import { SeoService } from '../../core/seo/seo.service';
import { physicianSchema } from '../../core/seo/structured-data';
import { ContentRepository } from '../../data/content.repository';
import { HOME_CRUMB, PAGE_META } from '../../data/pages.data';
import { ContactActions } from '../../shared/ui/contact-actions';
import { DoctorCard } from '../../shared/ui/doctor-card';
import { TopicCard } from '../../shared/ui/topic-card';
import { Icon } from '../../shared/ui/icon';
import { Breadcrumbs } from '../../shared/ui/breadcrumbs';
import { Portrait } from '../../shared/ui/portrait';
import { NotFound } from '../not-found/not-found';

@Component({
  selector: 'app-doctor-detail',
  imports: [
    RouterLink,
    TranslatePipe,
    LocalizePipe,
    Breadcrumbs,
    Portrait,
    Icon,
    ContactActions,
    DoctorCard,
    TopicCard,
    NotFound,
  ],
  templateUrl: './doctor-detail.html',
  styleUrl: './doctor-detail.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DoctorDetail {
  private readonly repo = inject(ContentRepository);
  /** Bound from the :slug route parameter. */
  readonly slug = input.required<string>();

  protected readonly doctor = computed(() => this.repo.doctor(this.slug()));
  protected readonly other = computed(() => this.repo.doctors().filter((d) => d.slug !== this.slug()));
  /** Care pages this doctor leads — public page titles and intros only. */
  protected readonly areas = computed(() => this.repo.topics(this.slug()));
  protected readonly title = computed(() => visibleField(this.doctor()?.displayTitle));
  protected readonly summary = computed(() => visibleField(this.doctor()?.summary));
  protected readonly biography = computed(() => visibleField(this.doctor()?.biography));
  protected readonly qualifications = computed(() => visibleField(this.doctor()?.qualifications));
  protected readonly expertise = computed(() => visibleField(this.doctor()?.expertise));
  protected readonly registration = computed(() => visibleField(this.doctor()?.registration));
  protected readonly languages = computed(() => visibleField(this.doctor()?.languages));
  protected readonly experience = computed(() => visibleField(this.doctor()?.experience));
  protected readonly training = computed(() =>
    (this.doctor()?.training ?? []).filter((a) => isVisible(a.approval)),
  );
  protected readonly affiliations = computed(() =>
    (this.doctor()?.affiliations ?? []).filter((a) => isVisible(a.approval)),
  );
  protected readonly breadcrumbs = computed(() => [
    HOME_CRUMB,
    { label: PAGE_META.doctors.title, route: '/doctors' },
    { label: { en: this.doctor()?.name ?? '', or: this.doctor()?.name ?? '' } },
  ]);

  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const doctor = this.doctor();
      if (!doctor) {
        seo.setPage({ ...PAGE_META.notFound, path: `/doctors/${this.slug()}`, noindex: true });
        return;
      }
      const title = doctor.displayTitle.value;
      seo.setPage({
        title: { en: `${doctor.name}, ${title.en}`, or: `${doctor.name}, ${title.or}` },
        description: doctor.summary.approval.status === 'approved'
          ? doctor.summary.value
          : {
              en: `${doctor.name}, ${title.en} at Mother & Child Care, Saheed Nagar, Bhubaneswar.`,
              or: `${doctor.name}, ${title.or}, Mother & Child Care, ସହିଦ ନଗର, ଭୁବନେଶ୍ୱର।`,
            },
        path: `/doctors/${doctor.slug}`,
        breadcrumbs: this.breadcrumbs(),
        structuredData: [physicianSchema(doctor)],
      });
    });
  }
}
