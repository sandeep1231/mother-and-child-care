import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CLINIC } from '../../core/config/clinic.config';
import { LocalizePipe, TranslatePipe } from '../../core/i18n/i18n.pipes';
import { TranslationKey } from '../../core/i18n/translations.en';
import { Icon } from '../../shared/ui/icon';
import { LanguageSwitch } from '../../shared/ui/language-switch';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, TranslatePipe, LocalizePipe, Icon, LanguageSwitch],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'closeMenu()',
    '(document:click)': 'onDocumentClick($event)',
  },
})
export class Header {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  protected readonly clinic = CLINIC;
  protected readonly menuOpen = signal(false);
  protected readonly condensed = signal(false);

  protected readonly links: { path: string; label: TranslationKey; exact?: boolean; mobileOnly?: boolean }[] = [
    { path: '/', label: 'nav.home', exact: true, mobileOnly: true }, // the logo links home on desktop
    { path: '/about', label: 'nav.about' },
    { path: '/doctors', label: 'nav.doctors' },
    { path: '/womens-health', label: 'nav.womensHealth' },
    { path: '/child-health', label: 'nav.childHealth' },
    { path: '/resources', label: 'nav.resources' },
    { path: '/contact', label: 'nav.contact', mobileOnly: true },
  ];

  constructor() {
    const destroyRef = inject(DestroyRef);

    inject(Router)
      .events.pipe(
        filter((e) => e instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.menuOpen.set(false));

    afterNextRender(() => {
      const onScroll = () => this.condensed.set(window.scrollY > 24);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      destroyRef.onDestroy(() => window.removeEventListener('scroll', onScroll));
    });
  }

  protected toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  /** A tap anywhere outside the header closes the open mobile menu. */
  protected onDocumentClick(event: MouseEvent): void {
    if (this.menuOpen() && !this.host.nativeElement.contains(event.target as Node)) this.closeMenu();
  }
}
