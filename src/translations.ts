export type Locale = 'es' | 'en';

export const translations = {
  es: {
    meta: {
      title: 'Óscar García — Full-Stack Developer',
      description:
        'Portfolio de Óscar García, desarrollador full-stack con experiencia en Fintech. Trabajo con TypeScript y desarrollo proyectos propios en Rust y Python con FastAPI.',
    },
    nav: {
      projects: 'Proyectos',
      experience: 'Experiencia',
      about: 'Sobre mí',
      contact: 'Contacto',
      switchTo: 'EN',
      status: 'Móstoles, ES',
    },
    hero: {
      title: 'Desarrollador full-stack',
      description:
        'Mi día a día gira en torno a TypeScript, pero la curiosidad me lleva a probar cosas nuevas. Así empecé a escribir mi propia terminal en Rust.',
      contactMe: 'Escríbeme',
      viewProjects: 'Ver proyectos',
      carbonTitle: 'Carbono · Elemento 06',
      carbonNote:
        'Base esencial de casi todo lo que nos rodea y usamos a diario. Como el buen software.',
      carbonQuote:
        '«El carbono es abundante en el cosmos. Forma moléculas maravillosamente complejas, ideales para la vida.»',
      carbonQuoteAuthor: 'Carl Sagan, Cosmos',
    },
    projects: {
      index: '01',
      title: 'Proyectos',
      viewProject: 'Ver proyecto',
      tryViewer: 'Probar visor',
      sourceCode: 'Código fuente',
    },
    experience: {
      index: '02',
      title: 'Experiencia',
      items: [
        {
          company: 'gibobs allbanks',
          position: 'Desarrollador full-stack',
          period: 'Enero 2026 — actualidad',
          description: [
            'Desarrollo la interfaz de la plataforma hipotecaria con el equipo de producto e integro los servicios del backend',
            'Reorganicé el frontend para que los estilos y las variables de entorno se puedan cambiar en Vercel sin recompilar la aplicación',
          ],
          technologies: ['TypeScript', 'Next.js', 'React', 'Vercel'],
        },
        {
          company: 'GAHN Logística y Gestión',
          position: 'Desarrollador full-stack',
          period: 'Noviembre 2024 — Enero 2026',
          description: [
            'Desarrollé el núcleo del sistema logístico en Java y conecté la aplicación a bases de datos relacionales con Hibernate',
            'Creé y mantuve la interfaz web de gestión con Angular y JavaScript',
          ],
          technologies: ['Angular', 'Java', 'Spring Boot', 'Hibernate', 'SQL'],
        },
        {
          company: 'Softtek',
          position: 'Desarrollador full-stack (prácticas)',
          period: 'Abril 2024 — Junio 2024',
          description: [
            'Durante las prácticas trabajé con el equipo en las dos partes de una aplicación web, desde la interfaz en Angular hasta el backend en Spring Boot con PostgreSQL',
          ],
          technologies: ['Angular 17', 'Java', 'Spring Boot', 'PostgreSQL'],
        },
      ],
    },
    about: {
      index: '03',
      title: 'Sobre mí',
      paragraph1:
        'En GAHN desarrollé software de logística con Java y Angular. Ahora trabajo con TypeScript en el sector hipotecario y estudio Ingeniería Informática en la VIU.',
      paragraph2:
        'En gibobs teníamos que recompilar la aplicación hasta para cambiar los colores de un cliente. Coordiné el cambio para que la aplicación leyera la configuración de cada cliente al abrirse.',
    },
    skills: {
      title: 'Tecnologías',
      categories: [
        {
          title: 'Frontend',
          skills: [
            'TypeScript',
            'Next.js',
            'React',
            'Angular 17',
            'HTML5/CSS3',
            'Tailwind',
          ],
        },
        {
          title: 'Backend y bases de datos',
          skills: [
            'Node.js',
            'Rust',
            'Python',
            'FastAPI',
            'Java',
            'Spring Boot',
            'PostgreSQL',
            'SQL',
          ],
        },
        {
          title: 'Arquitectura y herramientas',
          skills: [
            'Clean Code',
            'Clean Architecture',
            'SaaS',
            'Multitenant',
            'Git',
            'Vercel',
          ],
        },
      ],
    },
    education: {
      officialEducation: 'Formación',
      languages: 'Idiomas',
      courses: 'certificaciones y cursos',
      educationItems: [
        {
          title: 'Grado en Ingeniería Informática',
          institution: 'Universidad Internacional de Valencia (VIU)',
          period: 'En curso',
        },
        {
          title: 'Técnico Superior en Desarrollo de Aplicaciones Web (DAW)',
          institution: 'IES Arquitecto Ventura Rodríguez',
          period: '2022 — 2024',
        },
      ],
      certifications: [
        { title: 'B2 First Certificate', platform: 'Cambridge English' },
        {
          title: 'JavaScript: Web API, Componentes y Testing',
          platform: 'Especialización',
        },
        {
          title: 'Dominando Vue: Fundamentos a estado global',
          platform: 'Especialización',
        },
      ],
      languagesList: [
        { language: 'Español', level: 'Nativo' },
        { language: 'Inglés', level: 'B2 · Cambridge' },
      ],
    },
    contact: {
      index: '04',
      title: 'Contacto',
      intro:
        '¿Tienes una propuesta de trabajo o una pregunta sobre daX o Kyrven PDF? Escríbeme por correo o por LinkedIn.',
      availability: 'Ubicación y movilidad',
      labels: {
        email: 'Email',
        phone: 'Teléfono',
        linkedin: 'LinkedIn',
        github: 'GitHub',
      },
      availabilityItems: [
        'Móstoles, Madrid',
        'Carnet de conducir y vehículo propio',
      ],
      copyright: '© 2026 Óscar García',
    },
  },
  en: {
    meta: {
      title: 'Óscar García — Full-Stack Developer',
      description:
        'Portfolio of Óscar García, full-stack developer with Fintech experience. I work with TypeScript and build personal projects in Rust and Python with FastAPI.',
    },
    nav: {
      projects: 'Projects',
      experience: 'Experience',
      about: 'About',
      contact: 'Contact',
      switchTo: 'ES',
      status: 'Móstoles, ES',
    },
    hero: {
      title: 'Full-Stack Developer',
      description:
        'I work mostly with TypeScript, but I’m always curious to try something new. That’s how I ended up writing my own terminal in Rust.',
      contactMe: 'Get in touch',
      viewProjects: 'View projects',
      carbonTitle: 'Carbon · Element 06',
      carbonNote:
        'The foundational element behind almost everything around us and in daily use. Just like good software.',
      carbonQuote:
        '“Carbon is abundant in the cosmos. It makes marvelously complex molecules, good for life.”',
      carbonQuoteAuthor: 'Carl Sagan, Cosmos',
    },
    projects: {
      index: '01',
      title: 'Projects',
      viewProject: 'View project',
      tryViewer: 'Try viewer',
      sourceCode: 'Source code',
    },
    experience: {
      index: '02',
      title: 'Experience',
      items: [
        {
          company: 'gibobs allbanks',
          position: 'Full-Stack Developer',
          period: 'January 2026 — Present',
          description: [
            'I work with the product team on the mortgage platform’s interface and connect it to backend services',
            'I restructured the frontend so we can change styles and environment variables on Vercel without rebuilding the app',
          ],
          technologies: ['TypeScript', 'Next.js', 'React', 'Vercel'],
        },
        {
          company: 'GAHN Logística y Gestión',
          position: 'Full-Stack Developer',
          period: 'November 2024 — January 2026',
          description: [
            'I built the core of the logistics system in Java and used Hibernate to connect it to relational databases',
            'I built and maintained the web interface in Angular and JavaScript',
          ],
          technologies: ['Angular', 'Java', 'Spring Boot', 'Hibernate', 'SQL'],
        },
        {
          company: 'Softtek',
          position: 'Full-Stack Developer (Internship)',
          period: 'April 2024 — June 2024',
          description: [
            'I helped build a web app with Angular, Spring Boot and PostgreSQL, working on both the interface and the backend',
          ],
          technologies: ['Angular 17', 'Java', 'Spring Boot', 'PostgreSQL'],
        },
      ],
    },
    about: {
      index: '03',
      title: 'About me',
      paragraph1:
        'At GAHN, I built logistics software with Java and Angular. Now I work in TypeScript on mortgage software while studying Computer Engineering at VIU.',
      paragraph2:
        'At gibobs, even changing a client’s colors meant rebuilding the app. I led the switch to loading each client’s settings and styles when the app opens.',
    },
    skills: {
      title: 'Technologies',
      categories: [
        {
          title: 'Frontend',
          skills: [
            'TypeScript',
            'Next.js',
            'React',
            'Angular 17',
            'HTML5/CSS3',
            'Tailwind',
          ],
        },
        {
          title: 'Backend and databases',
          skills: [
            'Node.js',
            'Rust',
            'Python',
            'FastAPI',
            'Java',
            'Spring Boot',
            'PostgreSQL',
            'SQL',
          ],
        },
        {
          title: 'Architecture and tools',
          skills: [
            'Clean Code',
            'Clean Architecture',
            'SaaS',
            'Multitenant',
            'Git',
            'Vercel',
          ],
        },
      ],
    },
    education: {
      officialEducation: 'Education',
      languages: 'Languages',
      courses: 'courses and certifications',
      educationItems: [
        {
          title: 'Bachelor’s Degree in Computer Engineering',
          institution: 'Universidad Internacional de Valencia (VIU)',
          period: 'In progress',
        },
        {
          title: 'Higher Technician in Web Application Development',
          institution: 'IES Arquitecto Ventura Rodríguez',
          period: '2022 — 2024',
        },
      ],
      certifications: [
        { title: 'B2 First Certificate', platform: 'Cambridge English' },
        {
          title: 'JavaScript: Web API, Components and Testing',
          platform: 'Specialization',
        },
        {
          title: 'Dominando Vue: Fundamentals to Global State',
          platform: 'Specialization',
        },
      ],
      languagesList: [
        { language: 'Spanish', level: 'Native' },
        { language: 'English', level: 'B2 · Cambridge' },
      ],
    },
    contact: {
      index: '04',
      title: "Contact",
      intro:
        'Have a job opportunity or a question about daX or Kyrven PDF? Send me an email or a message on LinkedIn.',
      availability: 'Location and transport',
      labels: {
        email: 'Email',
        phone: 'Phone',
        linkedin: 'LinkedIn',
        github: 'GitHub',
      },
      availabilityItems: [
        'Móstoles, Madrid',
        "Driver's license and own vehicle",
      ],
      copyright: '© 2026 Óscar García',
    },
  },
} as const;
