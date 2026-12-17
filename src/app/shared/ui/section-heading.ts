import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Eyebrow + editorial title + optional intro, used at the top of each section. */
@Component({
  selector: 'app-section-heading',
  template: `
    <div class="section-head" [class.section-head--center]="center()">
      @if (eyebrow()) {
        <p class="eyebrow">{{ eyebrow() }}</p>
      }
      <h2 class="section-title" [attr.id]="headingId() || null">{{ title() }}</h2>
      @if (intro()) {
        <p class="lead-text mt-3 mb-0">{{ intro() }}</p>
      }
      <ng-content />
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SectionHeading {
  readonly eyebrow = input<string>('');
  readonly title = input.required<string>();
  readonly intro = input<string>('');
  readonly center = input(false);
  readonly headingId = input<string>('');
}
