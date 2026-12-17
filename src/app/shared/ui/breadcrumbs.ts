import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LocalizePipe, TranslatePipe } from '../../core/i18n/i18n.pipes';
import { BreadcrumbItem } from '../../core/models/content.models';
import { Icon } from './icon';

@Component({
  selector: 'app-breadcrumbs',
  imports: [RouterLink, TranslatePipe, LocalizePipe, Icon],
  template: `
    <nav [attr.aria-label]="'common.breadcrumb' | t" class="crumbs">
      <ol>
        @for (item of items(); track $index; let last = $last) {
          <li>
            @if (!last && item.route !== undefined) {
              <a [routerLink]="item.route">{{ item.label | loc }}</a>
              <app-icon name="chevron-right" />
            } @else {
              <span aria-current="page">{{ item.label | loc }}</span>
            }
          </li>
        }
      </ol>
    </nav>
  `,
  styles: `
    .crumbs ol {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.35rem;
      margin: 0 0 1.5rem;
      padding: 0;
      list-style: none;
      font-size: 0.875rem;
    }
    li {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      color: #536463;
    }
    a {
      color: #245d57;
      font-weight: 500;
    }
    app-icon {
      font-size: 0.7rem;
      opacity: 0.6;
    }
    [aria-current] {
      color: #263b3b;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Breadcrumbs {
  readonly items = input.required<BreadcrumbItem[]>();
}
