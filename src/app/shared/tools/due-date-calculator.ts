import {
  ChangeDetectionStrategy,
  Component,
  afterNextRender,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { TranslatePipe } from '../../core/i18n/i18n.pipes';
import { I18nService } from '../../core/i18n/i18n.service';
import { TranslationKey } from '../../core/i18n/translations.en';
import { Icon } from '../ui/icon';
import {
  DueDateError,
  DueDateResult,
  estimateDueDate,
  formatCalendarDate,
  localToday,
  toIsoDate,
} from './due-date';

const ERROR_KEYS: Record<DueDateError, TranslationKey> = {
  required: 'calc.errorRequired',
  invalid: 'calc.errorInvalid',
  future: 'calc.errorFuture',
  'too-old': 'calc.errorTooOld',
};

let nextId = 0;

/** Due-date estimate from the LMP. Input lives in memory only: never stored or sent. */
@Component({
  selector: 'app-due-date-calculator',
  imports: [TranslatePipe, Icon],
  templateUrl: './due-date-calculator.html',
  styleUrl: './due-date-calculator.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DueDateCalculator {
  private readonly i18n = inject(I18nService);
  /** Compact variant for the homepage. */
  readonly compact = input(false);

  protected readonly uid = `ddc${nextId++}`;
  protected readonly lmp = signal('');
  protected readonly error = signal<DueDateError | null>(null);
  protected readonly result = signal<DueDateResult | null>(null);
  protected readonly maxDate = signal(toIsoDate(localToday()));

  constructor() {
    // Prerendered HTML carries the build date; use the visitor's own "today".
    afterNextRender(() => this.maxDate.set(toIsoDate(localToday())));
  }

  protected readonly errorKey = computed(() => {
    const e = this.error();
    return e ? ERROR_KEYS[e] : null;
  });

  protected readonly dueDateLabel = computed(() => {
    const r = this.result();
    return r ? formatCalendarDate(r.dueDate, this.i18n.locale()) : '';
  });

  protected onInput(value: string): void {
    this.lmp.set(value);
    if (this.error()) this.error.set(null);
  }

  protected submit(event: Event): void {
    event.preventDefault();
    const today = localToday();
    this.maxDate.set(toIsoDate(today));
    const outcome = estimateDueDate(this.lmp(), today);
    if (outcome.ok) {
      this.error.set(null);
      this.result.set(outcome.result);
    } else {
      this.result.set(null);
      this.error.set(outcome.error);
    }
  }

  protected reset(input: HTMLInputElement): void {
    this.lmp.set('');
    input.value = '';
    this.error.set(null);
    this.result.set(null);
    input.focus();
  }
}
