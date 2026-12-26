import { Injectable, computed, inject } from '@angular/core';
import { AppLanguage, Language } from './language';

/** Textos de interfaz. El contenido de proyectos vive en `data/projects.ts`. */
const es = {
  nav: {
    projects: 'Proyectos', skills: 'Stack', about: 'Perfil',
    timeline: 'Trayectoria', certificates: 'Certificados', contact: 'Contacto',
    aria_main: 'Navegación principal',
    aria_home: 'Fabricio Lopez, inicio',
    aria_lang: 'Cambiar idioma',
    aria_theme_light: 'Cambiar a modo claro',
    aria_theme_dark: 'Cambiar a modo oscuro',
    aria_menu_open: 'Abrir menú',
    aria_menu_close: 'Cerrar menú',
    aria_back_to_top: 'Volver arriba',
    skip_to_content: 'Saltar al contenido',
  },
  hero: {
    line1: 'Soy Fabricio Lopez.',
    line2: 'Llevo software y modelos de IA a producción en Azure.',
    lead: 'Me enfoco en DevOps, ingeniería de IA y backend. Diseñé y opero la infraestructura de Wawa Qhali, una app de salud: despliegue continuo sin contraseñas guardadas y reentrenamiento programado del modelo. En Mandu - Visma valido cada versión antes de que llegue a producción, mientras estudio Ingeniería de Software en la UPC.',
    cta_projects: 'Ver proyectos', cta_cv: 'Descargar CV',
    caption: 'Lima, Perú',
    stat_projects: 'proyectos', stat_ai: 'con IA integrada',
    stat_mandu: 'meses en Mandu - Visma', stat_certs: 'certificados',
  },
  projects: {
    title: 'Proyectos',
    intro: 'Casi todos los hice en equipo. En el primero cuento qué parte me tocó.',
    my_part: 'Mi parte:',
    pipeline: 'Cómo vuelve a entrenarse el modelo',
    repo: 'Código', live: 'Ver sitio',
    status_live: 'En línea', status_wip: 'En desarrollo', status_done: 'Completado',
  },
  skills: {
    title: 'Stack',
    intro: 'Lo de arriba es a lo que me quiero dedicar. Lo demás también lo he usado.',
    backend: 'Backend', devops: 'DevOps y cloud', ai: 'Ingeniería de IA',
    data: 'Datos', qa: 'QA y seguridad', frontend: 'Frontend y móvil',
  },
  about: {
    title: 'Perfil',
    lead: 'Me gusta la parte de llevar un proyecto a la nube: armar el pipeline, pelearme con los permisos y ver que por fin responde.',
    p1_title: 'Hacia dónde voy',
    p1: 'Quiero trabajar en DevOps. Después me interesa la ingeniería de IA, y el backend es la base con la que llego a las dos. Ahora estoy aprendiendo Terraform, Bicep y Kubernetes.',
    p2_title: 'Mi trabajo en QA',
    p2: 'En Mandu corro los pipelines de pruebas en Azure DevOps y valido cada versión antes de que salga a producción. Se me quedó la costumbre: en Wawa Qhali, si la API no responde después de un despliegue, el pipeline falla y nos enteramos.',
    p3_title: 'Cómo trabajo',
    p3: 'Intento tener algo desplegado pronto, aunque sea pequeño, y mejorarlo desde ahí.',
    p4_title: 'Fuera del trabajo',
    p4: 'Gym, café helado, lectura, anime y cartas de Pokémon.',
    now_work_k: 'Trabajo', now_work_v: 'QA Trainee, Mandu - Visma',
    now_study_k: 'Estudio', now_study_v: 'Terraform, Bicep y Kubernetes',
    now_lang_k: 'Idiomas', now_lang_v: 'Español nativo, inglés intermedio',
  },
  timeline: {
    title: 'Trayectoria',
    intro: 'Trabajo, estudios y proyectos, de lo más reciente a lo más antiguo.',
    education: 'Educación', project: 'Proyecto', cert: 'Certificación', work: 'Experiencia',
    link_view: 'Ver',
    month_one: 'mes', month_many: 'meses', month_less: 'menos de 1 mes', present: 'presente',
  },
  certificates: {
    title: 'Certificados',
    intro: 'Cada uno enlaza a su verificación oficial.',
    verify: 'Verificar', cat_others: 'Otros certificados',
  },
  contact: {
    title: 'Contacto',
    intro: 'Busco oportunidades en DevOps, ingeniería de IA o backend. Escríbeme y te respondo por correo.',
    form_title: 'Envíame un mensaje',
    name: 'Tu nombre', email: 'Tu email', subject: 'Asunto', message: 'Mensaje',
    send: 'Enviar mensaje', sending: 'Enviando…',
    success: 'Mensaje enviado.', error: 'No se pudo enviar. Escríbeme directamente por email.',
    required: 'Completa nombre, email y mensaje.',
    invalid_email: 'Revisa el formato del email.',
    cv: 'CV (PDF, en inglés)',
    rights: 'Todos los derechos reservados.',
  },
  splash: { role: 'DevOps, IA y backend', skip: 'Toca para continuar' },
};

export type Translations = typeof es;

const en: Translations = {
  nav: {
    projects: 'Projects', skills: 'Stack', about: 'Profile',
    timeline: 'Journey', certificates: 'Certificates', contact: 'Contact',
    aria_main: 'Main navigation',
    aria_home: 'Fabricio Lopez, home',
    aria_lang: 'Change language',
    aria_theme_light: 'Switch to light mode',
    aria_theme_dark: 'Switch to dark mode',
    aria_menu_open: 'Open menu',
    aria_menu_close: 'Close menu',
    aria_back_to_top: 'Back to top',
    skip_to_content: 'Skip to content',
  },
  hero: {
    line1: 'I’m Fabricio Lopez.',
    line2: 'I take software and AI models to production on Azure.',
    lead: 'I focus on DevOps, AI engineering and backend. I designed and operate the infrastructure of Wawa Qhali, a health app: continuous deployment with no stored passwords and scheduled model retraining. At Mandu - Visma I validate each release before it reaches production, while studying Software Engineering at UPC.',
    cta_projects: 'View projects', cta_cv: 'Download CV',
    caption: 'Lima, Peru',
    stat_projects: 'projects', stat_ai: 'with built-in AI',
    stat_mandu: 'months at Mandu - Visma', stat_certs: 'certificates',
  },
  projects: {
    title: 'Projects',
    intro: 'Most were team projects. For the first one I explain which part was mine.',
    my_part: 'My part:',
    pipeline: 'How the model gets retrained',
    repo: 'Code', live: 'Visit site',
    status_live: 'Live', status_wip: 'In development', status_done: 'Completed',
  },
  skills: {
    title: 'Stack',
    intro: 'The top three are what I want to work in. I have used the rest too.',
    backend: 'Backend', devops: 'DevOps & cloud', ai: 'AI engineering',
    data: 'Data', qa: 'QA & security', frontend: 'Frontend & mobile',
  },
  about: {
    title: 'Profile',
    lead: 'I like the part where a project reaches the cloud: setting up the pipeline, fighting with permissions and finally seeing it respond.',
    p1_title: 'Where I am heading',
    p1: 'I want to work in DevOps. AI engineering comes next, and backend is the base I bring to both. Right now I am learning Terraform, Bicep and Kubernetes.',
    p2_title: 'My work in QA',
    p2: 'At Mandu I run the test pipelines in Azure DevOps and validate each release before it reaches production. The habit stuck: in Wawa Qhali, if the API does not respond after a deploy, the pipeline fails and we find out.',
    p3_title: 'How I work',
    p3: 'I try to get something deployed early, even if it is small, and improve it from there.',
    p4_title: 'Outside work',
    p4: 'Gym, iced coffee, reading, anime and Pokémon cards.',
    now_work_k: 'Work', now_work_v: 'QA Trainee, Mandu - Visma',
    now_study_k: 'Studying', now_study_v: 'Terraform, Bicep and Kubernetes',
    now_lang_k: 'Languages', now_lang_v: 'Native Spanish, intermediate English',
  },
  timeline: {
    title: 'Journey',
    intro: 'Work, studies and projects, most recent first.',
    education: 'Education', project: 'Project', cert: 'Certification', work: 'Experience',
    link_view: 'View',
    month_one: 'month', month_many: 'months', month_less: 'less than 1 month', present: 'present',
  },
  certificates: {
    title: 'Certificates',
    intro: 'Each one links to its official verification page.',
    verify: 'Verify', cat_others: 'Other certificates',
  },
  contact: {
    title: 'Contact',
    intro: 'I am looking for opportunities in DevOps, AI engineering or backend. Write to me and I will reply by email.',
    form_title: 'Send me a message',
    name: 'Your name', email: 'Your email', subject: 'Subject', message: 'Message',
    send: 'Send message', sending: 'Sending…',
    success: 'Message sent.', error: 'Could not send it. Please email me directly.',
    required: 'Please fill in name, email and message.',
    invalid_email: 'Please check the email format.',
    cv: 'CV (PDF)',
    rights: 'All rights reserved.',
  },
  splash: { role: 'DevOps, AI and backend', skip: 'Tap to continue' },
};

const TRANSLATIONS: Record<AppLanguage, Translations> = { es, en };

@Injectable({ providedIn: 'root' })
export class TranslationService {
  readonly lang = inject(Language).current;
  readonly t = computed(() => TRANSLATIONS[this.lang()]);
}
