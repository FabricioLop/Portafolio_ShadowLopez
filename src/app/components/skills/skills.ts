import { Component, inject } from '@angular/core';
import { TranslationService } from '../../services/translation.service';
import { Reveal } from '../../directives/reveal';

type SkillKey = 'backend' | 'devops' | 'ai' | 'data' | 'qa' | 'frontend';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [Reveal],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills {
  ts = inject(TranslationService);

  /** `core`: las tres áreas de enfoque, que se muestran más grandes. */
  readonly groups: { key: SkillKey; core?: boolean; items: string[] }[] = [
    { key: 'devops', core: true, items: ['GitHub Actions', 'Azure DevOps', 'Docker', 'Azure Container Apps', 'Key Vault', 'AWS', 'Linux', 'Jenkins', 'Railway', 'Vercel'] },
    { key: 'ai', core: true, items: ['RAG', 'pgvector', 'Azure OpenAI', 'Gemini', 'TensorFlow', 'TensorFlow Lite', 'n8n'] },
    { key: 'backend', core: true, items: ['Java', 'Spring Boot', 'Python', 'FastAPI', 'Django', 'Kotlin', 'REST', 'DDD', 'JWT', 'MQTT', 'Swagger'] },
    { key: 'data', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Supabase', 'Flyway', 'Alembic', 'Excel'] },
    { key: 'qa', items: ['Selenium', 'Playwright', 'Postman', 'pytest', 'DevSecOps', 'Scrum'] },
    { key: 'frontend', items: ['Angular', 'TypeScript', 'Next.js', 'Vue', 'Flutter', 'Tailwind CSS', 'Figma'] },
  ];
}
