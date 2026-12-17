import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ContactLinksService } from '../../core/contact/contact-links.service';
import { TranslatePipe } from '../../core/i18n/i18n.pipes';
import { Icon } from '../../shared/ui/icon';

/** Phone-only bottom bar: Call / WhatsApp / Directions. Renders only verified actions. */
@Component({
  selector: 'app-mobile-contact-bar',
  imports: [TranslatePipe, Icon],
  template: `
    @if (links.hasActions()) {
      <nav class="mcb" [attr.aria-label]="'mobileBar.label' | t">
        @for (action of links.actions(); track action.id) {
          <a
            class="mcb__item"
            [href]="action.href"
            [attr.target]="action.external ? '_blank' : null"
            [attr.rel]="action.external ? 'noopener noreferrer' : null"
          >
            <app-icon [name]="action.icon" />
            <span>{{ action.shortLabel | t }}</span>
          </a>
        }
      </nav>
      <div class="mcb-spacer" aria-hidden="true"></div>
    }
  `,
  styles: `
    .mcb {
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 1035;
      display: flex;
      padding: 0.5rem 0.75rem calc(0.5rem + env(safe-area-inset-bottom));
      background: rgba(250, 247, 243, 0.96);
      backdrop-filter: blur(10px);
      border-top: 1px solid rgba(38, 59, 59, 0.1);
      box-shadow: 0 -10px 30px -20px rgba(38, 59, 59, 0.5);
    }
    .mcb__item {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.2rem;
      min-height: 52px;
      justify-content: center;
      border-radius: 0.9rem;
      color: #245d57;
      font-size: 0.78rem;
      font-weight: 600;
      text-decoration: none;
    }
    .mcb__item app-icon {
      font-size: 1.25rem;
    }
    .mcb__item:active {
      background: #e8f0eb;
    }
    .mcb-spacer {
      height: 72px;
    }
    @media (min-width: 992px) {
      .mcb,
      .mcb-spacer {
        display: none;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MobileContactBar {
  protected readonly links = inject(ContactLinksService);
}
