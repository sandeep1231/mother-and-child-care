import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LocalizePipe, TranslatePipe } from '../../core/i18n/i18n.pipes';
import { TopicPage } from '../../core/models/content.models';
import { Icon } from './icon';

/** Linked card for a care page — uses only the page's public title, intro and icon. */
@Component({
  selector: 'app-topic-card',
  imports: [RouterLink, LocalizePipe, TranslatePipe, Icon],
  template: `
    <a class="topic-card" [class.topic-card--blush]="topic().tone === 'blush'" [routerLink]="'/' + topic().id">
      <span class="topic-card__icon" aria-hidden="true"><app-icon [name]="topic().icon" /></span>
      <span class="topic-card__body">
        <span class="topic-card__title">{{ topic().eyebrow | loc }}</span>
        <span class="topic-card__text">{{ topic().intro | loc }}</span>
        <span class="topic-card__more">{{ 'common.learnMore' | t }} <app-icon name="arrow-right" /></span>
      </span>
    </a>
  `,
  styles: `
    @use 'tokens' as *;

    :host {
      display: block;
      height: 100%;
    }

    .topic-card {
      display: flex;
      gap: 1.1rem;
      height: 100%;
      padding: 1.5rem;
      border-radius: 1.5rem;
      background: $white;
      border: 1px solid $line;
      color: $charcoal;
      text-decoration: none;
      transition:
        transform 0.35s $ease,
        box-shadow 0.35s $ease,
        border-color 0.35s $ease;

      &:hover {
        color: $charcoal;
        text-decoration: none;
        border-color: rgba($teal, 0.25);
        box-shadow: $shadow-soft;

        .topic-card__more .icon {
          transform: translateX(4px);
        }
      }

      @include motion-safe {
        &:hover {
          transform: translateY(-3px);
        }
      }
    }

    .topic-card__icon {
      display: grid;
      place-items: center;
      flex-shrink: 0;
      width: 3rem;
      height: 3rem;
      border-radius: 50%;
      background: $sage-soft;
      color: $teal;
      font-size: 1.25rem;
    }

    .topic-card--blush .topic-card__icon {
      background: $blush-soft;
    }

    .topic-card__body {
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
      min-width: 0;
    }

    .topic-card__title {
      font-family: $font-display;
      font-size: 1.25rem;
      line-height: 1.25;
    }

    :host-context(html[lang='or']) .topic-card__title {
      font-family: $font-odia;
      font-weight: 600;
      font-size: 1.1rem;
    }

    .topic-card__text {
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
      color: $muted;
      font-size: 0.94rem;
      line-height: 1.55;
    }

    .topic-card__more {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      margin-top: auto;
      padding-top: 0.4rem;
      color: $teal;
      font-weight: 600;
      font-size: 0.9rem;

      .icon {
        transition: transform 0.25s $ease;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TopicCard {
  readonly topic = input.required<TopicPage>();
}
