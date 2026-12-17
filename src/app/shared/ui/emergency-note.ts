import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ContactLinksService } from '../../core/contact/contact-links.service';
import { TranslatePipe } from '../../core/i18n/i18n.pipes';
import { Icon } from './icon';

/** Urgent-care guidance. Shown wherever someone might be looking for help. */
@Component({
  selector: 'app-emergency-note',
  imports: [TranslatePipe, Icon],
  template: `
    <aside class="callout" role="note">
      <app-icon name="exclamation-triangle" />
      <div>
        <p class="fw-semibold mb-1">{{ 'emergency.title' | t }}</p>
        <p>{{ 'emergency.text' | t }}</p>
        @if (links.emergencyPhones.length) {
          <p class="en-line">
            <span class="fw-semibold">{{ 'emergency.clinicLine' | t }}:</span>{{ ' ' }}
            @for (p of links.emergencyPhones; track p.href; let last = $last) {
              <a [href]="p.href">{{ p.display }}</a>{{ last ? '' : ' · ' }}
            }
          </p>
        }
      </div>
    </aside>
  `,
  styles: `
    .en-line {
      margin-top: 0.5rem !important;
    }
    .en-line a {
      color: #8a3f37;
      font-weight: 600;
      white-space: nowrap;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmergencyNote {
  protected readonly links = inject(ContactLinksService);
}
