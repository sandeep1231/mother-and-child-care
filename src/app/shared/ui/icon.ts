import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Decorative icon from the local Bootstrap Icons sprite (see scripts/build-icons.mjs). */
@Component({
  selector: 'app-icon',
  template: `<svg class="icon" aria-hidden="true" focusable="false"><use [attr.href]="'/assets/icons/sprite.svg#' + name()" /></svg>`,
  host: { style: 'display: inline-flex' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Icon {
  readonly name = input.required<string>();
}
