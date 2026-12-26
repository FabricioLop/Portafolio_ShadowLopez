import { AppLanguage } from '../services/language';

/** Texto en los dos idiomas del sitio. */
export type L10n = Record<AppLanguage, string>;

export type Discipline = 'DevOps' | 'AI' | 'Backend' | 'IoT' | 'Frontend';
export type ProjectStatus = 'live' | 'wip' | 'done';

export interface Project {
  name: string;
  year: string;
  status: ProjectStatus;
  disciplines: Discipline[];
  summary: L10n;
  stack: string[];
  repo: string;
  live?: string;
}

export interface CaseStudy extends Project {
  /** Qué hizo Fabricio dentro del equipo. */
  role: L10n;
  pillars: { title: L10n; text: L10n }[];
  pipeline: { title: L10n; text: L10n }[];
}

export const FEATURED: CaseStudy = {
  name: 'Wawa Qhali',
  year: '2026',
  status: 'live',
  disciplines: ['DevOps', 'AI', 'Backend'],
  summary: {
    es: 'App Android que orienta a las familias cuando un niño de 1 a 4 años tiene ronchas. El modelo de visión corre en el celular, las recomendaciones salen de un RAG sobre guías clínicas y un médico etiqueta las fotos donadas para reentrenar el modelo. Orienta, no diagnostica.',
    en: 'Android app that guides families when a child aged 1 to 4 has hives. The vision model runs on the phone, recommendations come from RAG over clinical guidelines, and a doctor labels donated photos to retrain the model. It guides; it does not diagnose.',
  },
  role: {
    es: 'la infraestructura en Azure y el despliegue continuo, el servicio de reentrenamiento completo, la calibración del RAG y la actualización del modelo dentro de la app. Proyecto en equipo.',
    en: 'the Azure infrastructure and continuous deployment, the entire retraining service, RAG calibration and in-app model updates. Team project.',
  },
  pillars: [
    {
      title: { es: 'DevOps', en: 'DevOps' },
      text: {
        es: 'De GitHub Actions a Azure por OIDC, sin contraseñas de Azure en GitHub. Cada despliegue migra la base, lee los secretos de Key Vault y verifica que la API responda.',
        en: 'GitHub Actions to Azure over OIDC, with no Azure passwords in GitHub. Every deploy migrates the database, reads secrets from Key Vault and checks that the API responds.',
      },
    },
    {
      title: { es: 'IA', en: 'AI' },
      text: {
        es: 'Umbral del RAG calibrado con datos: pasan los fragmentos clínicos y ningún texto de otro tema. Si la respuesta del LLM no cumple las reglas, la app usa su respaldo local.',
        en: 'RAG threshold calibrated on data: clinical passages get through, off-topic text does not. If the LLM answer breaks the rules, the app uses its local fallback.',
      },
    },
    {
      title: { es: 'Backend', en: 'Backend' },
      text: {
        es: 'Monolito modular en FastAPI con PostgreSQL y pgvector. El CI comprueba que los módulos no se importen entre sí y corre más de 150 pruebas.',
        en: 'Modular monolith in FastAPI with PostgreSQL and pgvector. CI checks that modules never import each other and runs over 150 tests.',
      },
    },
  ],
  pipeline: [
    {
      title: { es: 'Foto', en: 'Photo' },
      text: { es: 'TensorFlow Lite la clasifica en el celular.', en: 'TensorFlow Lite classifies it on the phone.' },
    },
    {
      title: { es: 'Donación', en: 'Donation' },
      text: { es: 'Con permiso, sale cifrada con AES-256-GCM.', en: 'With consent, it leaves encrypted with AES-256-GCM.' },
    },
    {
      title: { es: 'Verificación', en: 'Verification' },
      text: { es: 'Un contenedor programado descarta rostros y duplicados.', en: 'A scheduled container discards faces and duplicates.' },
    },
    {
      title: { es: 'Revisión', en: 'Review' },
      text: { es: 'Un médico pone la etiqueta final.', en: 'A doctor sets the final label.' },
    },
    {
      title: { es: 'Entrenamiento', en: 'Training' },
      text: { es: 'Ajuste fino semanal de MobileNetV3.', en: 'Weekly MobileNetV3 fine-tuning.' },
    },
    {
      title: { es: 'Compuerta', en: 'Gate' },
      text: { es: 'No se publica si detecta menos que el modelo vigente.', en: 'Not published if it detects less than the current model.' },
    },
  ],
  stack: ['GitHub Actions', 'Docker', 'Azure Container Apps', 'Key Vault', 'Azure OpenAI', 'TensorFlow', 'pgvector', 'Python', 'FastAPI', 'PostgreSQL', 'Flutter', 'Vue'],
  repo: 'https://github.com/WawaQhali',
  live: 'https://wawaqhali.github.io/information/',
};

export const PROJECTS: Project[] = [
  {
    name: 'EMSafe',
    year: '2025 – 2026',
    status: 'live',
    disciplines: ['DevOps', 'AI', 'Backend', 'IoT'],
    summary: {
      es: 'Monitoreo de exposición electromagnética en hogares e industria, desde el sensor ESP32 hasta el portal web. El backend en Spring Boot separa la ingesta MQTT y la predicción con IA como microservicios, y un outbox con reintentos evita perder eventos si un servicio cae. Proyecto en equipo.',
      en: 'Electromagnetic exposure monitoring for homes and industry, from the ESP32 sensor to the web portal. The Spring Boot backend splits MQTT ingestion and AI forecasting into microservices, and an outbox with retries keeps events safe when a service goes down. Team project.',
    },
    stack: ['Java', 'Spring Boot', 'MQTT', 'MySQL', 'Gemini', 'Flask', 'Angular', 'Docker', 'Azure'],
    repo: 'https://github.com/Aquitectura-Emergente',
    live: 'https://front-end-beige-nu.vercel.app',
  },
  {
    name: 'RingenSoft',
    year: '2025',
    status: 'done',
    disciplines: ['Backend'],
    summary: {
      es: 'Optimización de rutas para la pesca de anchoveta. API REST con arquitectura DDD y un algoritmo de trazado adaptado a cómo trabajan los pescadores.',
      en: 'Route optimization for anchovy fishing. REST API with a DDD architecture and a routing algorithm adapted to how fishermen actually work.',
    },
    stack: ['FastAPI', 'Python', 'MySQL', 'Angular', 'Docker'],
    repo: 'https://github.com/RingenSoft',
  },
  {
    name: 'HogarFin',
    year: '2025',
    status: 'live',
    disciplines: ['Backend', 'Frontend'],
    summary: {
      es: 'Simulador de créditos hipotecarios con cálculo del Bono Mivivienda, autenticación y datos en tiempo real sobre Supabase.',
      en: 'Mortgage simulator that calculates the Bono Mivivienda housing subsidy, with authentication and real-time data on Supabase.',
    },
    stack: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind'],
    repo: 'https://github.com/Finanzas-e-Ingeneria-Economica/HogarFin-Web-App',
    live: 'https://hogar-fin-web-app.vercel.app/',
  },
];

export const ALL_PROJECTS: Project[] = [FEATURED, ...PROJECTS];
