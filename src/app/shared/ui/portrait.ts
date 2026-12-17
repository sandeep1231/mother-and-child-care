import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { isApproved } from '../../core/content/content-visibility';
import { DoctorProfile } from '../../core/models/content.models';

/**
 * Doctor portrait in an arched frame. Until an approved photograph is supplied it shows a
 * neutral monogram — never an invented portrait.
 */
@Component({
  selector: 'app-portrait',
  template: `
    <figure class="portrait" [class.portrait--child]="doctor().speciality === 'child-health'" [class.portrait--compact]="compact()">
      @if (photo(); as src) {
        <img [src]="src" [alt]="doctor().name" width="600" height="720" loading="lazy" decoding="async" />
      } @else {
        <div class="portrait__placeholder" role="img" [attr.aria-label]="doctor().name">
          <span class="portrait__initials" aria-hidden="true">{{ doctor().initials }}</span>
        </div>
      }
    </figure>
  `,
  styleUrl: './portrait.scss',
  // lets parents size the monogram placeholder differently from a real photo
  host: { '[class.is-placeholder]': '!photo()' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Portrait {
  readonly doctor = input.required<DoctorProfile>();
  readonly compact = input(false);
  protected readonly photo = computed(() => {
    const p = this.doctor().portrait;
    return isApproved(p) ? p.value : null;
  });
}
