import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslatePipe } from '../../core/i18n/i18n.pipes';
import { TranslationKey } from '../../core/i18n/translations.en';
import { Icon } from './icon';

interface PrepTip {
  icon: string;
  title: TranslationKey;
  text: TranslationKey;
}

/** "Preparing for your consultation" checklist — practical, non-clinical visit guidance. */
@Component({
  selector: 'app-visit-prep',
  imports: [TranslatePipe, Icon],
  template: `
    <div class="prep">
      <p class="eyebrow">{{ 'prep.eyebrow' | t }}</p>
      <h2 class="prep__title">{{ 'prep.title' | t }}</h2>
      <ul class="prep__list">
        @for (tip of tips(); track tip.title) {
          <li class="prep__item">
            <span class="prep__icon" aria-hidden="true"><app-icon [name]="tip.icon" /></span>
            <span>
              <span class="prep__item-title">{{ tip.title | t }}</span>
              <span class="prep__item-text">{{ tip.text | t }}</span>
            </span>
          </li>
        }
      </ul>
    </div>
  `,
  styles: `
    @use 'tokens' as *;

    .prep {
      padding: 2rem;
      border-radius: 1.75rem;
      background: $cream;

      @include up($bp-md) {
        padding: 2.5rem;
      }
    }

    .prep__title {
      font-size: clamp(1.5rem, 1.2rem + 1vw, 2rem);
      margin-bottom: 1.75rem;
    }

    .prep__list {
      display: grid;
      gap: 1.5rem 2rem;
      margin: 0;
      padding: 0;
      list-style: none;

      @include up($bp-md) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    .prep__item {
      display: flex;
      gap: 0.9rem;
      align-items: flex-start;

      > span:last-child {
        display: flex;
        flex-direction: column;
        gap: 0.2rem;
      }
    }

    .prep__icon {
      display: grid;
      place-items: center;
      flex-shrink: 0;
      width: 2.6rem;
      height: 2.6rem;
      border-radius: 50%;
      background: $white;
      color: $teal;
      font-size: 1.1rem;
      box-shadow: 0 6px 16px -10px rgba($teal, 0.6);
    }

    .prep__item-title {
      font-weight: 700;
      color: $charcoal;
    }

    .prep__item-text {
      color: $muted;
      font-size: 0.94rem;
      line-height: 1.55;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VisitPrep {
  /** Child-health pages swap the medicines tip for the vaccination card. */
  readonly child = input(false);

  protected readonly tips = computed<PrepTip[]>(() => [
    { icon: 'journal-text', title: 'prep.recordsTitle', text: 'prep.recordsText' },
    this.child()
      ? { icon: 'shield-plus', title: 'prep.cardTitle', text: 'prep.cardText' }
      : { icon: 'clipboard2-pulse', title: 'prep.medicinesTitle', text: 'prep.medicinesText' },
    { icon: 'lightbulb', title: 'prep.questionsTitle', text: 'prep.questionsText' },
    { icon: 'shield-check', title: 'prep.privacyTitle', text: 'prep.privacyText' },
  ]);
}
