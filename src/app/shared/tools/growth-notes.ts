import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TranslatePipe } from '../../core/i18n/i18n.pipes';
import { TranslationKey } from '../../core/i18n/translations.en';
import { Icon } from '../ui/icon';

export interface GrowthEntry {
  id: number;
  ageMonths: number;
  heightCm: number;
  weightKg: number;
}

export type GrowthField = 'age' | 'height' | 'weight';

const LIMITS: Record<GrowthField, { min: number; max: number; key: TranslationKey }> = {
  age: { min: 0, max: 216, key: 'growth.errorAge' },
  height: { min: 30, max: 220, key: 'growth.errorHeight' },
  weight: { min: 1, max: 150, key: 'growth.errorWeight' },
};

/** Validates raw input; returns the parsed values or the fields that are out of range. */
export function validateGrowthInput(raw: Record<GrowthField, string>):
  | { ok: true; values: Record<GrowthField, number> }
  | { ok: false; errors: Partial<Record<GrowthField, TranslationKey>> } {
  const errors: Partial<Record<GrowthField, TranslationKey>> = {};
  const values = {} as Record<GrowthField, number>;
  for (const field of Object.keys(LIMITS) as GrowthField[]) {
    const text = raw[field].trim().replace(',', '.');
    const value = text === '' ? NaN : Number(text);
    const { min, max, key } = LIMITS[field];
    if (!Number.isFinite(value) || value < min || value > max) errors[field] = key;
    else values[field] = value;
  }
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, values };
}

let nextId = 0;

/**
 * Demonstration only: records measurements in component memory. No percentiles,
 * no interpretation, no storage — everything is discarded when the page is left.
 */
@Component({
  selector: 'app-growth-notes',
  imports: [TranslatePipe, Icon],
  templateUrl: './growth-notes.html',
  styleUrl: './growth-notes.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GrowthNotes {
  protected readonly uid = `gn${nextId++}`;
  protected readonly fields: { id: GrowthField; label: TranslationKey; step: string }[] = [
    { id: 'age', label: 'growth.ageLabel', step: '1' },
    { id: 'height', label: 'growth.heightLabel', step: '0.1' },
    { id: 'weight', label: 'growth.weightLabel', step: '0.1' },
  ];
  protected readonly raw = signal<Record<GrowthField, string>>({ age: '', height: '', weight: '' });
  protected readonly errors = signal<Partial<Record<GrowthField, TranslationKey>>>({});
  protected readonly entries = signal<GrowthEntry[]>([]);
  private counter = 0;

  protected update(field: GrowthField, value: string): void {
    this.raw.update((r) => ({ ...r, [field]: value }));
  }

  protected add(event: Event, form: HTMLFormElement): void {
    event.preventDefault();
    const result = validateGrowthInput(this.raw());
    if (!result.ok) {
      this.errors.set(result.errors);
      const first = Object.keys(result.errors)[0];
      form.querySelector<HTMLInputElement>(`#${this.uid}-${first}`)?.focus();
      return;
    }
    this.errors.set({});
    this.entries.update((list) =>
      [
        ...list,
        {
          id: ++this.counter,
          ageMonths: result.values.age,
          heightCm: result.values.height,
          weightKg: result.values.weight,
        },
      ].sort((a, b) => a.ageMonths - b.ageMonths),
    );
    this.raw.set({ age: '', height: '', weight: '' });
    form.reset();
  }

  protected remove(id: number): void {
    this.entries.update((list) => list.filter((e) => e.id !== id));
  }

  protected resetAll(form: HTMLFormElement): void {
    this.entries.set([]);
    this.errors.set({});
    this.raw.set({ age: '', height: '', weight: '' });
    form.reset();
  }
}
