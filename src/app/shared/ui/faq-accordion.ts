import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LocalizePipe } from '../../core/i18n/i18n.pipes';
import { Faq } from '../../core/models/content.models';
import { Icon } from './icon';

let nextId = 0;

/** Accessible accordion: real buttons, aria-expanded/controls, collapsed panels are inert. */
@Component({
  selector: 'app-faq-accordion',
  imports: [RouterLink, LocalizePipe, Icon],
  template: `
    <div class="faq">
      @for (faq of faqs(); track faq.id) {
        @let open = isOpen(faq.id);
        <div class="faq__item" [class.is-open]="open">
          <h3 class="faq__heading">
            <button
              type="button"
              class="faq__trigger"
              [id]="uid + '-q-' + faq.id"
              [attr.aria-expanded]="open"
              [attr.aria-controls]="uid + '-a-' + faq.id"
              (click)="toggle(faq.id)"
            >
              <span>{{ faq.question | loc }}</span>
              <span class="faq__sign" aria-hidden="true"><app-icon name="chevron-down" /></span>
            </button>
          </h3>
          <div
            class="faq__panel"
            role="region"
            [id]="uid + '-a-' + faq.id"
            [attr.aria-labelledby]="uid + '-q-' + faq.id"
            [attr.inert]="open ? null : ''"
          >
            <div class="faq__panel-inner">
              <p>{{ faq.answer | loc }}</p>
              @if (faq.link; as link) {
                <a class="link-arrow" [routerLink]="link.route">{{ link.label | loc }} <app-icon name="arrow-right" /></a>
              }
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styleUrl: './faq-accordion.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FaqAccordion {
  readonly faqs = input.required<Faq[]>();
  protected readonly uid = `faq${nextId++}`;
  private readonly openIds = signal<ReadonlySet<string>>(new Set());

  protected isOpen(id: string): boolean {
    return this.openIds().has(id);
  }

  protected toggle(id: string): void {
    this.openIds.update((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }
}
