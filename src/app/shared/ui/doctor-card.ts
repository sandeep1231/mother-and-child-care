import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { visibleField } from '../../core/content/content-visibility';
import { LocalizePipe, TranslatePipe } from '../../core/i18n/i18n.pipes';
import { DoctorProfile } from '../../core/models/content.models';
import { ContentRepository } from '../../data/content.repository';
import { Icon } from './icon';
import { Portrait } from './portrait';

@Component({
  selector: 'app-doctor-card',
  imports: [RouterLink, TranslatePipe, LocalizePipe, Portrait, Icon],
  template: `
    <article class="doctor-card" [class.doctor-card--child]="doctor().speciality === 'child-health'">
      <app-portrait class="doctor-card__portrait" [doctor]="doctor()" />
      <div class="doctor-card__body">
        @if (title(); as t) {
          <p class="doctor-card__role">{{ t.value | loc }}</p>
        }
        <h3 class="doctor-card__name">
          <a [routerLink]="['/doctors', doctor().slug]">{{ doctor().name }}</a>
        </h3>
        @if (qualifications(); as q) {
          <p class="doctor-card__quals">{{ q.value | loc }}</p>
        }
        @if (experience(); as e) {
          <p class="doctor-card__exp">
            <app-icon name="patch-check" /> {{ e.value | loc }} {{ 'doctor.experienceSuffix' | t }}
          </p>
        }
        @if (summary(); as s) {
          <p class="doctor-card__summary">{{ s.value | loc }}</p>
        }
        @if (areas().length) {
          <p class="doctor-card__areas-label">{{ 'doctor.areasEyebrow' | t }}</p>
          <ul class="doctor-card__areas">
            @for (topic of areas(); track topic.id) {
              <li>
                <a class="chip" [class.chip--blush]="topic.tone === 'blush'" [routerLink]="'/' + topic.id">{{ topic.eyebrow | loc }}</a>
              </li>
            }
          </ul>
        }
        <div class="doctor-card__actions">
          <a class="btn btn-primary" [routerLink]="['/doctors', doctor().slug]">
            {{ 'common.viewProfile' | t }}
          </a>
          <a class="btn btn-outline-primary" routerLink="/contact">
            {{ 'common.contactClinic' | t }}
          </a>
        </div>
      </div>
    </article>
  `,
  styleUrl: './doctor-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DoctorCard {
  private readonly repo = inject(ContentRepository);
  readonly doctor = input.required<DoctorProfile>();
  /** The care pages this doctor leads, as quick links. */
  protected readonly areas = computed(() => this.repo.topics(this.doctor().slug));
  protected readonly title = computed(() => visibleField(this.doctor().displayTitle));
  protected readonly qualifications = computed(() => visibleField(this.doctor().qualifications));
  protected readonly summary = computed(() => visibleField(this.doctor().summary));
  protected readonly experience = computed(() => visibleField(this.doctor().experience));
}
