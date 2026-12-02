export interface EducationItem {
  period: string
  title: string
  institution: string
  description: string
}

export interface StackCategory {
  title: string
  subtitle: string
  items: string[]
}

export const PROFILE = {
  name: 'Rubén Fuego',
  fullName: 'Rubén Fuego Sánchez',
  initials: 'RF',
  role: 'Desarrollador de Aplicaciones Web',
  tagline: 'Construyendo productos web Full-Stack de principio a fin',
  availability: 'Buscando prácticas · Grado Superior DAW',
  location: 'Jerez de la Frontera, Cádiz',
  contactEmail: 'rubendev40@gmail.com',
  githubUrl: 'https://github.com/ruben40dev',
  githubHandle: '@ruben40dev',
  avatarUrl: '/avatar.jpg',
  cvUrl: '/cv-ruben-fuego.pdf',
  cvDownloadName: 'CV-Ruben-Fuego-Sanchez.pdf',
  languages: 'Español (Nativo) · Inglés (Intermedio-alto)',
  bio: 'Estudiante del Grado Superior en Desarrollo de Aplicaciones Web (DAW) en Jerez de la Frontera, actualmente buscando prácticas para completar el ciclo. Me enfoco en crear aplicaciones web full-stack completas y reales: desde interfaces cuidadas con React y TypeScript hasta APIs en Node.js, bases de datos PostgreSQL y despliegue en la nube.',
  experience: [
    {
      period: 'Jun — Sep 2026',
      title: 'Creador de contenidos E-Learning',
      company: 'Ceumark',
      description:
        'Elaboración y estructuración de contenidos digitales interactivos orientados a formación online.',
    },
  ],
  education: [
    {
      period: 'En curso · Buscando prácticas',
      title: 'Grado Superior en Desarrollo de Aplicaciones Web (DAW)',
      institution: 'Formación Profesional Superior',
      description:
        'Actualmente cursando el ciclo superior y buscando empresa para realizar las prácticas y finalizar la titulación. Desarrollo cliente-servidor, diseño web responsivo, bases de datos SQL, APIs REST y control de versiones con Git.',
    },
    {
      period: '60 horas · Completado',
      title: 'Marketing Digital',
      institution: 'Cámara de Comercio de Jerez',
      description:
        'Estrategia digital, posicionamiento web, analítica y presencia orientada a producto y conversión.',
    },
    {
      period: 'Completado',
      title: 'Bachillerato de Ciencias',
      institution: 'IES La Granja · Jerez de la Frontera',
      description:
        'Etapa científico-tecnológica con base sólida en matemáticas, lógica analítica y resolución de problemas técnicos.',
    },
  ] as EducationItem[],
  stack: [
    {
      title: 'Frontend & Experiencia de Usuario',
      subtitle: 'Interfaces rápidas, responsivas y con micro-interacciones fluidas',
      items: [
        'React',
        'TypeScript',
        'Tailwind CSS',
        'Vite',
        'Motion',
        'Zustand',
        'HTML5 & CSS3',
      ],
    },
    {
      title: 'Backend & Persistencia',
      subtitle: 'APIs seguras, autenticación y modelado de datos relacionales',
      items: [
        'Node.js',
        'Express',
        'PostgreSQL',
        'APIs REST',
        'JWT & bcrypt',
        'Nodemailer',
      ],
    },
    {
      title: 'Cloud & Herramientas',
      subtitle: 'Control de versiones, contenedores y despliegue continuo',
      items: [
        'Git & GitHub',
        'GitHub CLI',
        'Docker',
        'Vercel',
        'Render',
        'Neon Postgres',
      ],
    },
  ] as StackCategory[],
}
