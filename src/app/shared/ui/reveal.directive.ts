import { Directive, ElementRef, afterNextRender, inject, DestroyRef } from '@angular/core';

/**
 * Gentle fade-up as sections scroll into view. Browser-only; content is fully
 * visible in prerendered HTML, and elements already on screen are never hidden.
 * Motion is skipped entirely for visitors who prefer reduced motion (see styles.scss).
 */
@Directive({ selector: '[appReveal]' })
export class Reveal {
  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (typeof IntersectionObserver === 'undefined') return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.9) return; // already visible — don't hide it

      el.classList.add('reveal');
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              el.classList.add('is-visible');
              observer.disconnect();
            }
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
      );
      observer.observe(el);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
