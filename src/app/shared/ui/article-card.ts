import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LocalizePipe, TranslatePipe } from '../../core/i18n/i18n.pipes';
import { Approval, Article } from '../../core/models/content.models';
import { TranslationKey } from '../../core/i18n/translations.en';
import { Icon } from './icon';

@Component({
  selector: 'app-article-card',
  imports: [RouterLink, LocalizePipe, TranslatePipe, Icon],
  template: `
    <article class="article-card">
      <div class="d-flex flex-wrap gap-2 align-items-center mb-3">
        <span class="chip" [class.chip--blush]="article().category === 'pregnancy' || article().category === 'womens-health'">
          {{ categoryKey() | t }}
        </span>

      </div>
      <h3 class="article-card__title">
        <a [routerLink]="['/resources', article().slug]">{{ article().title | loc }}</a>
      </h3>
      <p class="article-card__summary">{{ article().summary | loc }}</p>
      <p class="article-card__meta">
        <app-icon name="clock" /> {{ 'common.minRead' | t: { minutes: article().readingMinutes } }}
      </p>
    </article>
  `,
  styleUrl: './article-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ArticleCard {
  readonly article = input.required<Article>();
  protected readonly categoryKey = computed(() => `resources.cat.${this.article().category}` as TranslationKey);
  protected readonly approval = computed<Approval>(() => ({
    status: this.article().review.status,
    source: this.article().review.source,
  }));
}
