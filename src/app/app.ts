import { Component, computed, inject, signal } from '@angular/core';
import { Navbar }         from './components/navbar/navbar';
import { Splash }         from './components/splash/splash';
import { About }          from './components/about/about';
import { Timeline }       from './components/timeline/timeline';
import { Projects }       from './components/projects/projects';
import { Skills }         from './components/skills/skills';
import { Certificates, TOTAL_CERTS } from './components/certificates/certificates';
import { Footer }         from './components/footer/footer';
import { BackToTop }      from './components/back-to-top/back-to-top';
import { TranslationService } from './services/translation.service';
import { ALL_PROJECTS }   from './data/projects';
import { MANDU_START, monthsSince } from './utils/experience';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    Navbar, Splash,
    About, Timeline, Projects, Skills, Certificates, Footer, BackToTop
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  ts = inject(TranslationService);

  /** El splash es un overlay: el contenido se renderiza debajo desde el primer frame. */
  showSplash = signal(Splash.shouldShow());

  /** Todas las cifras se calculan de los datos: no hay números que mantener a mano. */
  readonly facts = computed(() => {
    const t = this.ts.t().hero;
    return [
      { value: ALL_PROJECTS.length, label: t.stat_projects },
      { value: ALL_PROJECTS.filter(p => p.disciplines.includes('AI')).length, label: t.stat_ai },
      { value: monthsSince(MANDU_START), label: t.stat_mandu },
      { value: TOTAL_CERTS, label: t.stat_certs },
    ];
  });

  onSplashDone() {
    this.showSplash.set(false);
  }
}
