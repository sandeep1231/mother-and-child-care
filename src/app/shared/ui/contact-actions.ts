import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { ContactLinksService } from '../../core/contact/contact-links.service';
import { TranslatePipe } from '../../core/i18n/i18n.pipes';
import { Icon } from './icon';

/**
 * Verified contact buttons (Call / WhatsApp / Directions). Renders nothing until a
 * detail is approved in clinic.config.ts — no unverified tel:/wa.me links.
 */
@Component({
  selector: 'app-contact-actions',
  imports: [TranslatePipe, Icon],
  template: `
    @if (links.hasActions()) {
      <div class="d-flex flex-wrap gap-2" [class.justify-content-center]="center()">
        @for (action of links.actions(); track action.id; let first = $first) {
          <a
            class="btn"
            [class.btn-primary]="first && !onDark()"
            [class.btn-light]="first && onDark()"
            [class.btn-outline-primary]="!first"
            [href]="action.href"
            [attr.target]="action.external ? '_blank' : null"
            [attr.rel]="action.external ? 'noopener noreferrer' : null"
          >
            <app-icon [name]="action.icon" />
            {{ action.label | t }}
          </a>
        }
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactActions {
  protected readonly links = inject(ContactLinksService);
  readonly onDark = input(false);
  readonly center = input(false);
}
