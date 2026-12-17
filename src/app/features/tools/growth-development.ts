import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LocalizePipe, TranslatePipe } from '../../core/i18n/i18n.pipes';
import { ContentRepository } from '../../data/content.repository';
import { EDUCATION_APPROVAL } from '../../data/education.data';
import { GrowthNotes } from '../../shared/tools/growth-notes';
import { Icon } from '../../shared/ui/icon';
import { TopicLayout } from '../topics/topic-layout';

@Component({
  selector: 'app-growth-development',
  imports: [TopicLayout, GrowthNotes, TranslatePipe, LocalizePipe, Icon],
  template: `
    <app-topic-layout topicId="growth-development" [hasTools]="true">
      @if (milestones.length) {
        <div class="tool-block">
          <div class="d-flex flex-wrap align-items-center gap-2 mb-2">
            <h2 class="tool-block__title mb-0">{{ 'growth.milestonesTitle' | t }}</h2>

          </div>
          <p class="text-muted-soft mb-4">{{ 'growth.milestonesNote' | t }}</p>
          <ul class="milestones list-unstyled mb-0">
            @for (m of milestones; track $index) {
              <li class="milestone">
                <h3 class="milestone__age">{{ m.age | loc }}</h3>
                <ul class="milestone__list">
                  @for (item of m.items; track $index) {
                    <li><app-icon name="stars" /> {{ item | loc }}</li>
                  }
                </ul>
              </li>
            }
          </ul>
        </div>
      }

      <div class="tool-block">
        <app-growth-notes />
      </div>
    </app-topic-layout>
  `,
  styleUrl: './tools-pages.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GrowthDevelopment {
  protected readonly milestones = inject(ContentRepository).milestones();
  protected readonly approval = EDUCATION_APPROVAL;
}
