import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslatePipe } from '../../core/i18n/i18n.pipes';
import { I18nService } from '../../core/i18n/i18n.service';
import { Lang } from '../../core/models/content.models';

@Component({
  selector: 'app-language-switch',
  imports: [TranslatePipe],
  template: `
    <div class="lang" role="group" [attr.aria-label]="'lang.switchLabel' | t">
      @for (option of options; track option.lang) {
        <button
          type="button"
          class="lang__btn"
          [attr.lang]="option.lang"
          [attr.aria-pressed]="i18n.lang() === option.lang"
          (click)="i18n.setLang(option.lang)"
        >
          {{ option.short }}<span class="visually-hidden"> — {{ option.name }}</span>
        </button>
      }
    </div>
  `,
  styles: `
    .lang {
      display: inline-flex;
      padding: 3px;
      border-radius: 999px;
      background: rgba(36, 93, 87, 0.08);
    }
    .lang__btn {
      min-width: 44px;
      min-height: 32px;
      padding: 0.2rem 0.8rem;
      border: 0;
      border-radius: 999px;
      background: transparent;
      color: #245d57;
      font: 600 0.82rem/1 'DM Sans', 'Noto Sans Oriya', sans-serif;
      cursor: pointer;
      transition: background-color 0.2s, color 0.2s;
    }
    .lang__btn[lang='or'] {
      font-family: 'Noto Sans Oriya', sans-serif;
    }
    .lang__btn[aria-pressed='true'] {
      background: #245d57;
      color: #fff;
    }
    .lang__btn:not([aria-pressed='true']):hover {
      background: rgba(36, 93, 87, 0.12);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LanguageSwitch {
  protected readonly i18n = inject(I18nService);
  protected readonly options: { lang: Lang; short: string; name: string }[] = [
    { lang: 'en', short: 'EN', name: 'English' },
    { lang: 'or', short: 'ଓଡ଼ିଆ', name: 'Odia' },
  ];
}
