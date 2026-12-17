import { Pipe, PipeTransform, inject } from '@angular/core';
import { LocalizedText } from '../models/content.models';
import { I18nService, TranslationParams } from './i18n.service';
import { TranslationKey } from './translations.en';

/**
 * `{{ 'nav.home' | t }}` — translates an interface key.
 * Impure so the view updates when the language signal changes; the lookup is a cheap map read.
 */
@Pipe({ name: 't', pure: false })
export class TranslatePipe implements PipeTransform {
  private readonly i18n = inject(I18nService);

  transform(key: TranslationKey, params?: TranslationParams): string {
    return this.i18n.t(key, params);
  }
}

/** `{{ item.title | loc }}` — picks the current language from localized content. */
@Pipe({ name: 'loc', pure: false })
export class LocalizePipe implements PipeTransform {
  private readonly i18n = inject(I18nService);

  transform(text: LocalizedText | null | undefined, params?: TranslationParams): string {
    return this.i18n.loc(text, params);
  }
}
