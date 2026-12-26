import { Component, DestroyRef, HostListener, afterNextRender, effect, inject, signal } from '@angular/core';
import { Language } from '../../services/language';
import { ThemeService } from '../../services/theme.service';
import { TranslationService } from '../../services/translation.service';

type NavKey = 'about' | 'timeline' | 'projects' | 'skills' | 'certificates';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
  private langService = inject(Language);
  private destroyRef = inject(DestroyRef);
  themeService = inject(ThemeService);
  ts = inject(TranslationService);

  /** Secciones en orden de aparición; cada id es un ancla y una clave de `nav`. */
  readonly links: NavKey[] = ['projects', 'skills', 'about', 'timeline', 'certificates'];

  lang = this.langService.current;
  menuOpen = signal(false);
  /** Sección actualmente visible (scroll-spy) para marcar el enlace activo. */
  active = signal<string>('');

  constructor() {
    // Bloquea el scroll del fondo mientras el menú móvil está abierto.
    effect(() => {
      document.body.style.overflow = this.menuOpen() ? 'hidden' : '';
    });

    afterNextRender(() => {
      if (typeof IntersectionObserver === 'undefined') return;

      const ids: string[] = [...this.links, 'contact'];
      const sections = ids
        .map(id => document.getElementById(id))
        .filter((s): s is HTMLElement => s !== null);
      const visible = new Set<string>();

      // Una franja fina en el centro del viewport decide qué sección "manda".
      const observer = new IntersectionObserver((entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        this.active.set(ids.find(id => visible.has(id)) ?? '');
      }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });

      sections.forEach(s => observer.observe(s));
      this.destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  label(key: NavKey): string {
    return this.ts.t().nav[key];
  }

  changeLang(lang: string) { this.langService.setLanguage(lang); }
  toggleMenu() { this.menuOpen.update(v => !v); }
  closeMenu() { this.menuOpen.set(false); }

  @HostListener('document:keydown.escape')
  onEscape() { this.closeMenu(); }
}
