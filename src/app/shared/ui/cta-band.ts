import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../../core/i18n/i18n.pipes';
import { Icon } from './icon';

/** Closing call-to-action: "Contact Clinic" (never "Book"). */
@Component({
  selector: 'app-cta-band',
  imports: [RouterLink, TranslatePipe, Icon],
  template: `
    <section class="cta-band" aria-labelledby="cta-title">
      <div class="container">
        <div class="cta-band__inner">
          <div class="cta-band__copy">
            <h2 id="cta-title" class="section-title">{{ title() }}</h2>
            @if (text()) {
              <p class="mb-0">{{ text() }}</p>
            }
          </div>
          <div class="cta-band__actions">
            <a class="btn btn-light btn-lg" routerLink="/contact">
              <app-icon name="chat-heart" />
              {{ 'common.enquire' | t }}
            </a>
            <a class="btn btn-link cta-band__secondary" routerLink="/doctors">
              {{ 'common.meetDoctors' | t }} <app-icon name="arrow-right" />
            </a>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrl: './cta-band.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CtaBand {
  readonly title = input.required<string>();
  readonly text = input('');
}
