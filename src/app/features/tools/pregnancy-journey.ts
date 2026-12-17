import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LocalizePipe, TranslatePipe } from '../../core/i18n/i18n.pipes';
import { ContentRepository } from '../../data/content.repository';
import { EDUCATION_APPROVAL } from '../../data/education.data';
import { DueDateCalculator } from '../../shared/tools/due-date-calculator';
import { Icon } from '../../shared/ui/icon';
import { TopicLayout } from '../topics/topic-layout';

@Component({
  selector: 'app-pregnancy-journey',
  imports: [TopicLayout, DueDateCalculator, TranslatePipe, LocalizePipe, Icon],
  template: `
    <app-topic-layout topicId="pregnancy-journey" [hasTools]="true">
      <div class="tool-block">
        <app-due-date-calculator />
      </div>

      @if (trimesters.length) {
        <div class="tool-block">
          <div class="d-flex flex-wrap align-items-center gap-2 mb-4">
            <h2 class="tool-block__title mb-0">{{ 'calc.trimestersTitle' | t }}</h2>

          </div>
          <ol class="trimesters list-unstyled mb-0">
            @for (tri of trimesters; track tri.id; let i = $index) {
              <li class="trimester">
                <span class="trimester__num" aria-hidden="true">0{{ i + 1 }}</span>
                <h3 class="trimester__title">{{ tri.label | loc }}</h3>
                <span class="trimester__weeks">{{ tri.weeks | loc }}</span>
                <ul class="trimester__list">
                  @for (point of tri.points; track $index) {
                    <li><app-icon name="check2-circle" /> {{ point | loc }}</li>
                  }
                </ul>
              </li>
            }
          </ol>
        </div>
      }
    </app-topic-layout>
  `,
  styleUrl: './tools-pages.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PregnancyJourney {
  protected readonly trimesters = inject(ContentRepository).trimesters();
  protected readonly approval = EDUCATION_APPROVAL;
}
