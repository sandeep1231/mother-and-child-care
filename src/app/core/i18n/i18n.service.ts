import { DOCUMENT, Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Lang, LocalizedText } from '../models/content.models';
import { EN, TranslationKey } from './translations.en';
import { OR } from './translations.or';

const DICTIONARIES: Record<Lang, Record<TranslationKey, string>> = { en: EN, or: OR };
/** Only the language preference is stored — never health information. */
const STORAGE_KEY = 'cnc-lang';

export type TranslationParams = Record<string, string | number>;

@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly current = signal<Lang>('en');

  readonly lang = this.current.asReadonly();
  /** BCP 47 locale for dates and numbers. */
  readonly locale = computed(() => (this.current() === 'or' ? 'or-IN' : 'en-IN'));

  /** Applies the visitor's saved preference. Called once in the browser after hydration. */
  restorePreference(): void {
    if (!this.isBrowser) return;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'or') this.setLang(saved, false);
    } catch {
      // Storage may be unavailable (private mode); English remains the default.
    }
  }

  setLang(lang: Lang, persist = true): void {
    this.current.set(lang);
    this.document.documentElement.lang = lang;
    if (persist && this.isBrowser) {
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch {
        // Ignore storage failures; the switch still works for this visit.
      }
    }
  }

  t(key: TranslationKey, params?: TranslationParams): string {
    const text = DICTIONARIES[this.current()][key] ?? EN[key];
    return params ? interpolate(text, params) : text;
  }

  loc(text: LocalizedText | null | undefined, params?: TranslationParams): string {
    if (!text) return '';
    const value = text[this.current()] || text.en;
    return params ? interpolate(value, params) : value;
  }
}

export function interpolate(text: string, params: TranslationParams): string {
  return text.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in params ? String(params[name]) : match,
  );
}
