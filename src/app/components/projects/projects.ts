import { Component, inject } from '@angular/core';
import { TranslationService } from '../../services/translation.service';
import { Reveal } from '../../directives/reveal';
import { FEATURED, PROJECTS, Project, ProjectStatus } from '../../data/projects';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [Reveal],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  ts = inject(TranslationService);
  readonly featured = FEATURED;
  readonly projects = PROJECTS;

  /** Solo «AI» cambia entre idiomas. */
  disciplines(p: Project): string {
    return p.disciplines.map(d => d === 'AI' && this.ts.lang() === 'es' ? 'IA' : d).join(', ');
  }

  status(s: ProjectStatus): string {
    const t = this.ts.t().projects;
    return { live: t.status_live, wip: t.status_wip, done: t.status_done }[s];
  }
}
