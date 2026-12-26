import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-back-to-top',
  standalone: true,
  imports: [],
  template: `
    <button type="button" class="btt" [class.show]="visible()" (click)="top()"
            [attr.aria-label]="ts.t().nav.aria_back_to_top"
            [attr.tabindex]="visible() ? 0 : -1"
            [attr.aria-hidden]="!visible()">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor"
           stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>
      </svg>
    </button>
  `,
  styles: [`
    .btt {
      position: fixed; right: 20px; bottom: 20px; z-index: 900;
      display: inline-flex; align-items: center; justify-content: center;
      width: 44px; height: 44px;
      border: 1px solid var(--ink); background: var(--paper); color: var(--ink);
      cursor: pointer; opacity: 0; pointer-events: none;
      transition: opacity 200ms, background-color 160ms, color 160ms;
    }
    .btt.show { opacity: 1; pointer-events: auto; }
    .btt:hover { background: var(--ink); color: var(--paper); }
  `]
})
export class BackToTop implements OnInit {
  ts = inject(TranslationService);
  private destroyRef = inject(DestroyRef);
  visible = signal(false);
  private queued = false;

  ngOnInit() {
    const onScroll = () => {
      if (this.queued) return;
      this.queued = true;
      requestAnimationFrame(() => {
        this.queued = false;
        this.visible.set(window.scrollY > 640);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    this.destroyRef.onDestroy(() => window.removeEventListener('scroll', onScroll));
  }

  top() {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  }
}
