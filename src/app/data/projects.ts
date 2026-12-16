import { Project } from '../models/project.model';

// Proyectos de relleno: se sustituirán por los reales (captura, enlaces y texto).
const PLACEHOLDER_IMAGE = 'https://img.daisyui.com/images/stock/photo-1559703248-dcaaec9fab78.webp';
const PLACEHOLDER_SUMMARY =
  'Breve descripción del proyecto en un máximo de tres líneas, explicando el problema que resuelve.';

export const PROJECTS: Project[] = [1, 2, 3].map((n) => ({
  slug: `proyecto-${n}`,
  title: `Nombre del Proyecto ${n}`,
  summary: PLACEHOLDER_SUMMARY,
  tech: ['HTML', 'CSS', 'JavaScript'],
  image: PLACEHOLDER_IMAGE,
  imageAlt: `Captura de pantalla del Proyecto ${n} (pendiente de sustituir)`,
  demoUrl: '#',
  repoUrl: '#',
}));
