import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslatePipe } from '../../core/i18n/i18n.pipes';
import { SeoService } from '../../core/seo/seo.service';
import { ContentRepository } from '../../data/content.repository';
import { HOME_CRUMB, PAGE_META } from '../../data/pages.data';
import { GalleryLightbox } from '../../shared/ui/gallery-lightbox';
import { PageHero } from '../../shared/ui/page-hero';

@Component({
  selector: 'app-gallery',
  imports: [TranslatePipe, PageHero, GalleryLightbox],
  template: `
    <app-page-hero
      tone="blush"
      icon="image"
      [eyebrow]="'gallery.eyebrow' | t"
      [title]="'gallery.title' | t"
      [intro]="'gallery.intro' | t"
      [breadcrumbs]="breadcrumbs"
    />
    <section class="section">
      <div class="container">
        <app-gallery-lightbox [images]="images" />
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Gallery {
  protected readonly images = inject(ContentRepository).gallery();
  protected readonly breadcrumbs = [HOME_CRUMB, { label: PAGE_META.gallery.title }];

  constructor() {
    inject(SeoService).setPage({ ...PAGE_META.gallery, path: '/gallery', breadcrumbs: this.breadcrumbs });
  }
}
