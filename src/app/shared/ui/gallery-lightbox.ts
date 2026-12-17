import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { LocalizePipe, TranslatePipe } from '../../core/i18n/i18n.pipes';
import { GalleryImage } from '../../core/models/content.models';
import { Icon } from './icon';

/**
 * Gallery grid + lightbox built on the native <dialog> element, which provides a focus
 * trap, Escape-to-close and an inert background. Arrow keys move between images.
 */
@Component({
  selector: 'app-gallery-lightbox',
  imports: [LocalizePipe, TranslatePipe, Icon],
  templateUrl: './gallery-lightbox.html',
  styleUrl: './gallery-lightbox.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryLightbox {
  readonly images = input.required<GalleryImage[]>();
  /** Limit the grid (e.g. on the homepage); the lightbox still cycles through these only. */
  readonly limit = input<number | null>(null);

  protected readonly shown = computed(() => {
    const limit = this.limit();
    return limit ? this.images().slice(0, limit) : this.images();
  });
  protected readonly index = signal(0);
  protected readonly current = computed(() => this.shown()[this.index()]);

  private readonly dialog = viewChild<ElementRef<HTMLDialogElement>>('dialog');
  private opener: HTMLElement | null = null;

  protected open(i: number, event: Event): void {
    this.opener = event.currentTarget as HTMLElement;
    this.index.set(i);
    this.dialog()?.nativeElement.showModal();
  }

  protected close(): void {
    this.dialog()?.nativeElement.close();
  }

  /** Native dialog fires "close" for Escape too — restore focus to the thumbnail. */
  protected onClosed(): void {
    this.opener?.focus();
    this.opener = null;
  }

  protected step(delta: number): void {
    const total = this.shown().length;
    this.index.update((i) => (i + delta + total) % total);
  }

  protected onKey(event: KeyboardEvent): void {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.step(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.step(-1);
    }
  }

  /** Clicking the backdrop (outside the frame) closes the dialog. */
  protected onBackdrop(event: MouseEvent): void {
    if (event.target === this.dialog()?.nativeElement) this.close();
  }
}
