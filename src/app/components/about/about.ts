import { Component, computed, inject } from '@angular/core';
import { TranslationService } from '../../services/translation.service';
import { Reveal } from '../../directives/reveal';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [Reveal],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  ts = inject(TranslationService);

  readonly now = computed(() => {
    const a = this.ts.t().about;
    return [
      { key: a.now_work_k, value: a.now_work_v },
      { key: a.now_study_k, value: a.now_study_v },
      { key: a.now_lang_k, value: a.now_lang_v },
    ];
  });

  readonly principles = computed(() => {
    const a = this.ts.t().about;
    return [
      { title: a.p1_title, text: a.p1 },
      { title: a.p2_title, text: a.p2 },
      { title: a.p3_title, text: a.p3 },
      { title: a.p4_title, text: a.p4 },
    ];
  });
}
