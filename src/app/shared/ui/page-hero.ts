import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { BreadcrumbItem } from '../../core/models/content.models';
import { Breadcrumbs } from './breadcrumbs';
import { Icon } from './icon';

/** Header band for inner pages: breadcrumbs, eyebrow, title, intro and an arched motif. */
@Component({
  selector: 'app-page-hero',
  imports: [Breadcrumbs, Icon],
  template: `
    <header class="page-hero" [class]="'page-hero--' + tone()">
      <div class="container position-relative">
        <app-breadcrumbs [items]="breadcrumbs()" />
        <div class="row align-items-end g-4">
          <div class="col-lg-8">
            @if (eyebrow()) {
              <p class="eyebrow">{{ eyebrow() }}</p>
            }
            <h1 class="display-title page-hero__title">{{ title() }}</h1>
            @if (intro()) {
              <p class="lead-text mt-3 mb-0">{{ intro() }}</p>
            }
            <ng-content />
          </div>
          @if (icon()) {
            <div class="col-lg-4 d-none d-lg-flex justify-content-end">
              <div class="page-hero__motif" aria-hidden="true">
                <app-icon [name]="icon()" />
              </div>
            </div>
          }
        </div>
      </div>
    </header>
  `,
  styleUrl: './page-hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PageHero {
  readonly eyebrow = input('');
  readonly title = input.required<string>();
  readonly intro = input('');
  readonly icon = input('');
  readonly tone = input<'sage' | 'blush' | 'cream'>('cream');
  readonly breadcrumbs = input.required<BreadcrumbItem[]>();
}
