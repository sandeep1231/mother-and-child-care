import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TopicLayout } from './topic-layout';

/** Route component for women's health, maternity care, child health and newborn care. */
@Component({
  selector: 'app-topic-page',
  imports: [TopicLayout],
  template: `<app-topic-layout [topicId]="topicId()" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TopicPageComponent {
  /** Bound from the route's `data.topicId`. */
  readonly topicId = input.required<string>();
}
