import { Injectable, signal } from '@angular/core';

const STORAGE_KEY = 'theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly isDark = signal<boolean>(false);

  constructor() {
    this.isDark.set(ThemeService.initialIsDark());
    this.apply(this.isDark());
  }

  toggle() {
    this.isDark.update(v => !v);
    const theme = this.isDark() ? 'dark' : 'light';
    try { localStorage.setItem(STORAGE_KEY, theme); } catch { /* modo privado */ }
    this.apply(this.isDark());
  }

  /** Preferencia guardada > claro: es el tema principal del diseño. */
  private static initialIsDark(): boolean {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'dark';
    } catch {
      return false;
    }
  }

  private apply(isDark: boolean) {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    // Color de la barra del navegador en móvil.
    document.querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', isDark ? '#121614' : '#ffffff');
  }
}
