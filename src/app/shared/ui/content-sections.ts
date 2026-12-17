import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { LocalizePipe } from '../../core/i18n/i18n.pipes';
import { ContentSection } from '../../core/models/content.models';
import { Icon } from './icon';

/** Renders structured content (headings, paragraphs, bullet lists, callouts) as readable prose. */
@Component({
  selector: 'app-content-sections',
  imports: [LocalizePipe, Icon],
  template: `
    <div class="prose">
      @for (section of sections(); track $index) {
        <section>
          <h2>{{ section.heading | loc }}</h2>
          @for (p of section.paragraphs ?? []; track $index) {
            <p>{{ p | loc }}</p>
          }
          @if (section.bullets?.length) {
            <ul>
              @for (b of section.bullets; track $index) {
                <li>{{ b | loc }}</li>
              }
            </ul>
          }
          @if (section.callout) {
            <div class="callout my-3">
              <app-icon name="exclamation-triangle" />
              <p>{{ section.callout | loc }}</p>
            </div>
          }
        </section>
      }
    </div>
  `,
  styles: `
    section:first-child h2 {
      margin-top: 0;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContentSections {
  readonly sections = input.required<ContentSection[]>();
}
