import { Component, inject } from '@angular/core';
import { TranslationService } from '../../services/translation.service';
import { MANDU_START, monthsSince } from '../../utils/experience';
import { Reveal } from '../../directives/reveal';
import { L10n } from '../../data/projects';

interface TimelineItem {
  period: string;
  type: 'education' | 'project' | 'cert' | 'work';
  title: L10n;
  place: string;
  text: L10n;
  link?: string;
  /** Si está presente, se muestra la antigüedad y se recalcula sola. */
  since?: Date;
  /** Añade "– presente" / "– present" según el idioma activo. */
  ongoing?: boolean;
}

@Component({
  selector: 'app-timeline',
  standalone: true,
  imports: [Reveal],
  templateUrl: './timeline.html',
  styleUrl: './timeline.css'
})
export class Timeline {
  ts = inject(TranslationService);

  /** De lo más reciente a lo más antiguo. */
  readonly items: TimelineItem[] = [
    {
      period: '03/2026', ongoing: true, type: 'work', since: MANDU_START,
      title: { es: 'QA Trainee', en: 'QA Trainee' }, place: 'Mandu - Visma',
      text: {
        es: 'Corro y vigilo los pipelines de pruebas en Azure DevOps, valido cada versión en integración, canary y stage, y mantengo pruebas E2E con Playwright y TypeScript.',
        en: 'I run and monitor test pipelines in Azure DevOps, validate each release in integration, canary and stage, and maintain E2E tests with Playwright and TypeScript.',
      },
    },
    {
      period: '11/2026', type: 'project', place: 'FastAPI, Azure, TensorFlow',
      title: { es: 'Wawa Qhali', en: 'Wawa Qhali' }, link: 'https://github.com/WawaQhali',
      text: {
        es: 'Despliegue continuo en Azure y un servicio que reentrena el modelo con fotos revisadas por un médico.',
        en: 'Continuous deployment to Azure and a service that retrains the model with doctor-reviewed photos.',
      },
    },
    {
      period: '11/2026', type: 'project', place: 'Spring Boot, MQTT, Azure',
      title: { es: 'EMSafe pasa a microservicios', en: 'EMSafe moves to microservices' },
      link: 'https://github.com/Aquitectura-Emergente',
      text: {
        es: 'La ingesta de sensores y la predicción con IA salen del monolito como servicios propios.',
        en: 'Sensor ingestion and AI forecasting leave the monolith as separate services.',
      },
    },
    {
      period: '08/2026', type: 'education', place: 'Instituto Tecnológico de Buenos Aires (ITBA)',
      title: { es: 'Misión académica en Argentina', en: 'Academic mission in Argentina' },
      link: 'https://view.pok.tech/c/7b856d6f-f3b8-415c-bb27-c88b9534dae0',
      text: {
        es: 'Certificación Profesional en Ciberseguridad con IA, de 30 horas: operación de un SOC, plataformas SIEM y modelos de lenguaje para detectar y responder a incidentes. Incluyó un hackathon de SOAR y la visita a una empresa del sector.',
        en: 'Professional Certification in Cybersecurity with AI, 30 hours: running a SOC, SIEM platforms and language models for detecting and responding to incidents. It included a SOAR hackathon and a visit to a company in the field.',
      },
    },
    {
      period: '11/2025 – 12/2025', type: 'cert', place: 'Google, Coursera',
      title: { es: 'Cursos de ciberseguridad de Google', en: 'Google cybersecurity courses' },
      link: 'https://www.coursera.org/verify/TEZN8JZRYLK3',
      text: {
        es: 'Riesgos, redes, Linux, SQL, detección y respuesta, y automatización con Python.',
        en: 'Risk, networks, Linux, SQL, detection and response, and automation with Python.',
      },
    },
    {
      period: '11/2023', type: 'cert', place: 'Rutgers University, Coursera',
      title: { es: 'Supply Chain Analytics Specialization', en: 'Supply Chain Analytics Specialization' },
      link: 'https://www.coursera.org/verify/29TXXN27EK2X',
      text: {
        es: 'Analítica de demanda, inventarios y cadena de suministro.',
        en: 'Demand, inventory and supply chain analytics.',
      },
    },
    {
      period: '06/2023', type: 'cert', place: 'SCRUMstudy',
      title: { es: 'Scrum Fundamentals Certified', en: 'Scrum Fundamentals Certified' },
      link: 'https://www.scrumstudy.com/certification/verify?type=SFC&number=982605',
      text: { es: 'Roles, eventos y artefactos de Scrum.', en: 'Scrum roles, events and artifacts.' },
    },
    {
      period: '2022', ongoing: true, type: 'education', place: 'Universidad Peruana de Ciencias Aplicadas (UPC)',
      title: { es: 'Ingeniería de Software', en: 'Software Engineering' },
      text: {
        es: 'Carrera de cinco años: arquitectura de software, bases de datos, cloud y metodologías ágiles.',
        en: 'Five-year degree: software architecture, databases, cloud and agile methodologies.',
      },
    },
  ];

  period(item: TimelineItem): string {
    return item.ongoing ? `${item.period} – ${this.ts.t().timeline.present}` : item.period;
  }

  /** "9 meses" / "1 mes": calculado desde la fecha de inicio. */
  duration(item: TimelineItem): string {
    if (!item.since) return '';
    const n = monthsSince(item.since);
    const t = this.ts.t().timeline;
    if (n < 1) return t.month_less;
    return `${n} ${n === 1 ? t.month_one : t.month_many}`;
  }
}
