import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { LocalizePipe } from '../../core/i18n/i18n.pipes';
import { SeoService } from '../../core/seo/seo.service';
import { DISCLAIMER_SECTIONS, PRIVACY_SECTIONS } from '../../data/legal.data';
import { HOME_CRUMB, PAGE_META } from '../../data/pages.data';
import { ContentSections } from '../../shared/ui/content-sections';
import { PageHero } from '../../shared/ui/page-hero';

/** Privacy notice and medical disclaimer (route data `kind`). */
@Component({
  selector: 'app-legal',
  imports: [LocalizePipe, PageHero, ContentSections],
  template: `
    <app-page-hero
      tone="cream"
      [icon]="kind() === 'privacy' ? 'shield-check' : 'info-circle'"
      [title]="meta().title | loc"
      [intro]="meta().description | loc"
      [breadcrumbs]="breadcrumbs()"
    />
    <section class="section">
      <div class="container">
        <app-content-sections [sections]="sections()" />
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Legal {
  readonly kind = input.required<'privacy' | 'disclaimer'>();
  protected readonly meta = computed(() => PAGE_META[this.kind()]);
  protected readonly sections = computed(() => (this.kind() === 'privacy' ? PRIVACY_SECTIONS : DISCLAIMER_SECTIONS));
  protected readonly breadcrumbs = computed(() => [HOME_CRUMB, { label: this.meta().title }]);

  constructor() {
    const seo = inject(SeoService);
    effect(() => seo.setPage({ ...this.meta(), path: `/${this.kind()}`, breadcrumbs: this.breadcrumbs() }));
  }
}
