import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input, signal } from '@angular/core';

type RevealVariant = '' | 'up' | 'left' | 'right' | 'scale';

/**
 * Un único IntersectionObserver compartido por todos los elementos con `appReveal`:
 * más barato que crear uno por elemento y suficiente para una landing.
 */
let sharedObserver: IntersectionObserver | null = null;
const onEnter = new Map<Element, () => void>();

function observe(el: Element, cb: () => void): () => void {
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        onEnter.get(entry.target)?.();
        sharedObserver!.unobserve(entry.target);
        onEnter.delete(entry.target);
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -8% 0px' });
  }
  onEnter.set(el, cb);
  sharedObserver.observe(el);
  return () => {
    sharedObserver?.unobserve(el);
    onEnter.delete(el);
  };
}

/**
 * Revela el elemento con una transición al entrar en el viewport.
 *
 *   <div appReveal>                             — fade + sube
 *   <div appReveal="left" [revealDelay]="120">  — entra desde la izquierda, 120 ms después
 *
 * Con `prefers-reduced-motion` o sin IntersectionObserver el contenido se muestra
 * de inmediato: nunca puede quedar oculto.
 */
@Directive({
  selector: '[appReveal]',
  standalone: true,
  host: {
    'class': 'reveal',
    '[class.reveal-left]':    'variant() === "left"',
    '[class.reveal-right]':   'variant() === "right"',
    '[class.reveal-scale]':   'variant() === "scale"',
    '[class.is-visible]':     'visible()',
    '[style.--reveal-delay]': 'delay() + "ms"',
  },
})
export class Reveal {
  readonly variant = input<RevealVariant>('', { alias: 'appReveal' });
  readonly delay   = input(0, { alias: 'revealDelay' });
  readonly visible = signal(false);

  constructor() {
    const el = inject(ElementRef<HTMLElement>).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (reduced || typeof IntersectionObserver === 'undefined') {
        this.visible.set(true);
        return;
      }
      destroyRef.onDestroy(observe(el, () => this.visible.set(true)));
    });
  }
}
