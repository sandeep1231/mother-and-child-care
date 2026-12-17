import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LocalizePipe, TranslatePipe } from '../../core/i18n/i18n.pipes';
import { ServiceCategory } from '../../core/models/content.models';
import { Icon } from './icon';

@Component({
  selector: 'app-service-card',
  imports: [RouterLink, LocalizePipe, TranslatePipe, Icon],
  template: `
    <a class="service-card" [class]="'service-card--' + service().tone" [routerLink]="service().route">
      <span class="service-card__index" aria-hidden="true">{{ index() }}</span>
      <span
        class="icon-badge service-card__icon"
        [class.icon-badge--blush]="service().tone === 'blush'"
        [class.icon-badge--peach]="service().tone === 'ivory'"
        aria-hidden="true"
        ><app-icon [name]="service().icon"
      /></span>
      <span class="service-card__title">{{ service().title | loc }}</span>
      <span class="service-card__text">{{ service().description | loc }}</span>
      <span class="service-card__more">
        {{ 'common.learnMore' | t }} <app-icon name="arrow-right" />
      </span>
    </a>
  `,
  styleUrl: './service-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServiceCard {
  readonly service = input.required<ServiceCategory>();
  readonly index = input('');
}
