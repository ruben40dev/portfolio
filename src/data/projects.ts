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
      'Tienda artesanal de chocolatería Bean-to-Bar con catálogo dinámico, carrito, maridajes interactivos, autenticación JWT y pedidos persistentes en PostgreSQL.',
    description:
      'Aplicación full-stack completa diseñada con estética editorial de lujo. Conecta un frontend animado en React + TypeScript con una API REST en Node.js/Express y PostgreSQL en la nube, incluyendo creación automática de esquema, semilla de productos y envío de correos HTML transaccionales.',
    image: '/projects/atelier-cacao.jpg',
    liveUrl: 'https://atelier-cacao.vercel.app',
    repoUrl: 'https://github.com/ruben40dev/atelier-cacao',
    stack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Motion',
      'Zustand',
      'Node.js',
      'Express',
      'PostgreSQL',
    ],
    highlights: [
      'Catálogo filtrable y ordenable servido desde PostgreSQL (Neon)',
      'Registro, login, recuperación de contraseña y pedidos con JWT + bcryptjs',
      'Despliegue continuo: Frontend en Vercel y Backend Express en Render',
      'Optimización de imágenes y animaciones fluidas con Motion',
    ],
  },
  {
    id: 'what-should-i-play-now',
    title: 'What Should I Play Now?',
    category: 'Motor de Recomendación · Frontend SPA',
    year: '2026',
    featured: true,
    summary:
      'Recomendador interactivo de videojuegos con cuestionario de 6 pasos, algoritmo multicriterio sobre 160 títulos de Steam, visor 3D Coverflow y descarga en póster PNG/PDF.',
    description:
      'Aplicación web completa con estética dual: portada oscura cinematográfica con eslóganes dinámicos y flujo editorial luminoso. Integra un motor determinista de scoring ponderado en TypeScript que cruza estado de ánimo, duración de sesión, modo social, dificultad, género y hardware en tiempo real.',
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
      'Algoritmo de afinidad multicriterio en TypeScript sobre 160 juegos reales de Steam',
      'Carrusel 3D Coverflow con gestos táctiles, navegación por teclado y porcentaje de match',
      'Exportación del Top 5 fechado en póster PNG HD (Canvas), ficha PDF imprimible y texto',
      'Sustitución inteligente ("Ya lo jugué · Cambiar") y guardados persistentes en localStorage',
    ],
  },
]
