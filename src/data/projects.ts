export interface PortfolioProject {
  id: string
  title: string
  category: string
  year: string
  featured?: boolean
  summary: string
  description: string
  image: string
  liveUrl: string
  repoUrl: string
  stack: string[]
  highlights: string[]
}

// Para añadir nuevos proyectos al portfolio, simplemente agrega un nuevo objeto a este array
export const PROJECTS: PortfolioProject[] = [
  {
    id: 'de-word-a-scorm',
    title: 'De Word a SCORM',
    category: 'EdTech · Conversor & Emulador Moodle',
    year: '2026',
    featured: true,
    summary:
      'Creada a partir de mi experiencia en E-Learning, donde pasar temarios de Word a SCORM era muy tedioso y los editores existentes resultaban toscos: estudio visual estilo Google Docs con emulador Moodle en vivo.',
    description:
      'Nació de un problema real en mi anterior trabajo como creador de contenidos E-Learning: convertir manuales y temarios de Word a SCORM era lento y repetitivo, y los pocos editores SCORM disponibles eran toscos y difíciles de usar. De Word a SCORM transforma el flujo completo en un estudio visual 100% client-side con edición continua tipo Word/Docs, conversión a recursos interactivos (carrusel, acordeón, pestañas, flashcards, quizzes), importación de temas .css/.zip descargados y emulación real de Moodle (Boost, Classic y App móvil) antes de exportar el .zip.',
    image: '/projects/de-word-a-scorm.jpg',
    liveUrl: 'https://ruben40dev.github.io/de-word-a-scorm/',
    repoUrl: 'https://github.com/ruben40dev/de-word-a-scorm',
    stack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Motion',
      'Vite',
      'Mammoth',
      'JSZip',
      'DOMPurify',
      'SCORM 1.2 / 2004',
    ],
    highlights: [
      'Originada en producción E-Learning para reemplazar editores SCORM toscos por un flujo ágil .docx / .zip → Moodle',
      'Editor continuo estilo Word/Google Docs con barra flotante, tablas editables, Ctrl+F global e historial Undo/Redo',
      'Emulador Moodle en vivo (Boost, Classic y Móvil 390px) con consola LMS real (cmi.core/suspend_data) e inspector .zip',
      'Auditoría pre-Moodle con correcciones en 1 clic y 9 suites automatizadas de integridad XML, CSS y límite 4096 B',
    ],
  },
  {
    id: 'atelier-cacao',
    title: 'Atelier Cacao',
    category: 'E-Commerce Full-Stack',
    year: '2026',
    featured: true,
    summary:
      'Tienda artesanal de chocolatería Bean-to-Bar con preludio animado, carta descargable en PDF, vitrina 16:9, maridajes interactivos, autenticación JWT y pedidos en PostgreSQL.',
    description:
      'Aplicación full-stack diseñada con estética de alta chocolatería de autor: preludio inicial animado con emblema minimalista en SVG, tipografía editorial, descarga instantánea de la carta en PDF y vitrina 16:9. Conecta React + TypeScript con una API REST en Express y PostgreSQL en la nube, incluyendo verificación de sesión, recuperación de contraseña y envío de correos HTML.',
    image: '/projects/atelier-cacao.jpg',
    liveUrl: 'https://atelier-cacao.vercel.app',
    repoUrl: 'https://github.com/ruben40dev/atelier-cacao',
    stack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Motion',
      'Zustand',
      'jsPDF',
      'Node.js',
      'Express',
      'PostgreSQL',
    ],
    highlights: [
      'Preludio de entrada fluido con emblema SVG minimalista y navegación editorial',
      'Exportación directa de toda la carta de cosechas y notas de cata a PDF (jsPDF)',
      'Catálogo filtrable 16:9 y maridajes interactivos servidos desde PostgreSQL (Neon)',
      'Autenticación JWT, verificación de sesión, pedidos y despliegue continuo Vercel + Render',
    ],
  },
  {
    id: 'what-should-i-play-now',
    title: 'What Should I Play Now?',
    category: 'Motor de Recomendación · Frontend SPA',
    year: '2026',
    featured: true,
    summary:
      'Motor de recomendación interactivo de videojuegos con estética Obsidian Studio, test rápido de 6 pasos sobre +400 títulos de Steam, catálogo completo explorable, visor 3D Coverflow y póster PNG/PDF.',
    description:
      'Aplicación web interactiva diseñada con estética Obsidian Studio: portada asimétrica con escaparate vertical en bucle descendente, cursor circular de seguimiento suave, catálogo completo de +400 títulos filtrable y cuestionario de 6 pasos con calibración animada e iluminación ambiental dinámica.',
    image: '/projects/what-do-i-play-now.jpg',
    liveUrl: 'https://what-do-i-play-now.vercel.app',
    repoUrl: 'https://github.com/ruben40dev/what-do-i-play-now',
    stack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Motion',
      'Vite',
      'Canvas PNG',
    ],
    highlights: [
      'Algoritmo determinista de afinidad calibrada sobre +400 títulos reales verificados de Steam',
      'Catálogo completo explorable con búsqueda instantánea, filtros y lista persistente en localStorage',
      'Visor 3D Coverflow, portada en bucle descendente y cursor circular fluido con Motion/RAF',
      'Exportación del Top 5 en póster PNG HD (Canvas), ficha PDF imprimible y texto',
    ],
  },
]
