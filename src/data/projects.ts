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
      'Motor de recomendación interactivo de videojuegos con estética Obsidian Studio, test rápido con atajos de teclado sobre 300 títulos de Steam, catálogo completo explorable, visor 3D Coverflow y póster PNG/PDF.',
    description:
      'Aplicación web interactiva diseñada con estética Obsidian Studio: portada asimétrica con escaparate vertical en bucle descendente, cursor circular de seguimiento suave, catálogo completo de 300 títulos filtrable y cuestionario de 6 decisiones navegable por teclado con iluminación ambiental dinámica.',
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
      'Algoritmo determinista de afinidad calibrada sobre 300 títulos reales verificados de Steam',
      'Catálogo completo explorable con búsqueda instantánea, filtros y lista persistente en localStorage',
      'Visor 3D Coverflow, portada en bucle descendente y cursor circular fluido con Motion/RAF',
      'Exportación del Top 5 en póster PNG HD (Canvas), ficha PDF imprimible y texto',
    ],
  },
]
