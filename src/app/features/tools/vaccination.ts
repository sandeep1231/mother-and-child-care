import { ChangeDetectionStrategy, Component, ElementRef, inject, signal, viewChildren } from '@angular/core';
import { EDUCATION_APPROVAL } from '../../data/education.data';
import { LocalizePipe, TranslatePipe } from '../../core/i18n/i18n.pipes';
import { ContentRepository } from '../../data/content.repository';
import { Icon } from '../../shared/ui/icon';
import { TopicLayout } from '../topics/topic-layout';

/** Vaccination education with accessible age-group tabs. No schedule until doctor-approved. */
@Component({
  selector: 'app-vaccination',
  imports: [TopicLayout, TranslatePipe, LocalizePipe, Icon],
  templateUrl: './vaccination.html',
  styleUrl: './tools-pages.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Vaccination {
  protected readonly stages = inject(ContentRepository).vaccinationStages();
  protected readonly approval = EDUCATION_APPROVAL;
  protected readonly active = signal(0);
  private readonly tabs = viewChildren<ElementRef<HTMLButtonElement>>('tab');

  protected select(index: number): void {
    this.active.set(index);
  }

  /** WAI-ARIA tabs pattern: arrow keys, Home and End move between tabs. */
  protected onKey(event: KeyboardEvent): void {
    const count = this.stages.length;
    const moves: Record<string, number> = {
      ArrowRight: (this.active() + 1) % count,
      ArrowDown: (this.active() + 1) % count,
      ArrowLeft: (this.active() - 1 + count) % count,
      ArrowUp: (this.active() - 1 + count) % count,
      Home: 0,
      End: count - 1,
    };
    if (!(event.key in moves)) return;
    event.preventDefault();
    this.active.set(moves[event.key]);
    this.tabs()[this.active()]?.nativeElement.focus();
  }
}
