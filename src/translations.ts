export type Locale = 'es' | 'en';

export const translations = {
  es: {
    meta: {
      title: 'Óscar García — Full-Stack Developer',
      description:
        'Portfolio de Óscar García, desarrollador full-stack con experiencia en Fintech. TypeScript de punta a punta, Rust y Python (FastAPI) en proyectos propios.',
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
      eyebrow: 'Full-Stack Developer · Fintech & Systems',
      title: 'Full-Stack Developer',
      description:
        'Trabajo con TypeScript en el sector financiero. En mis proyectos personales desarrollo herramientas en Rust y servicios con Python y FastAPI.',
      contactMe: 'Contáctame',
      viewProjects: 'Ver proyectos',
      scrollHint: 'Scroll para explorar',
      carbonTitle: 'Carbono · Elemento 06',
      carbonCaption: 'De lo elemental nace toda arquitectura.',
    },
    projects: {
      index: '01',
      eyebrow: 'Trabajo seleccionado',
      title: 'Proyectos destacados',
      subtitle:
        'Herramientas nativas y componentes de alto rendimiento construidos desde cero.',
      viewProject: 'Ver proyecto',
      tryViewer: 'Probar visor',
      sourceCode: 'Código fuente',
    },
    experience: {
      index: '02',
      eyebrow: 'Trayectoria',
      title: 'Experiencia laboral',
      current: 'Actual',
      items: [
        {
          company: 'gibobs allbanks',
          position: 'Desarrollador Full-Stack',
          period: 'Enero 2026 — Actual',
          description: [
            'Desarrollo y optimización de la plataforma frontend para el sector financiero e hipotecario',
            'Migración de variables de entorno y estilos de build-time a run-time: despliegues sin recompilación y un entorno en Vercel más escalable para el SaaS',
            'Diseño y refactor de la arquitectura frontend priorizando la mantenibilidad',
            'Colaboración con producto para traducir requisitos complejos en soluciones técnicas, integrando servicios backend',
          ],
          technologies: ['TypeScript', 'Next.js', 'React', 'Vercel'],
        },
        {
          company: 'GAHN Logística y Gestión',
          position: 'Desarrollador Full Stack',
          period: 'Noviembre 2024 — Enero 2026',
          description: [
            'Desarrollo del core del sistema logístico con Java, Spring Boot e Hibernate, trabajando con bases de datos relacionales (SQL)',
            'Creación y mantenimiento de la interfaz web para la gestión logística con Angular y JavaScript',
          ],
          technologies: ['Angular', 'Java', 'Spring Boot', 'Hibernate', 'SQL'],
        },
        {
          company: 'Softtek',
          position: 'Desarrollador Full Stack (Prácticas)',
          period: 'Abril 2024 — Junio 2024',
          description: [
            'Desarrollo integral de aplicación web con Angular 17 en el frontend y Java Spring Boot con PostgreSQL en el backend',
            'Trabajo en equipo multidisciplinar en un proyecto full-stack completo',
          ],
          technologies: ['Angular 17', 'Java', 'Spring Boot', 'PostgreSQL'],
        },
      ],
    },
    about: {
      index: '03',
      eyebrow: 'Perfil, stack & formación',
      title: 'Sobre mí',
      paragraph1:
        'Pasé de desarrollar software para logística a trabajar en el sector hipotecario. Ahora compagino el trabajo con el Grado en Ingeniería Informática en la VIU.',
      paragraph2:
        'Antes, para cambiar algo tan sencillo como los colores de un cliente, teníamos que volver a compilar la aplicación. Organicé la migración para que esos ajustes se cargaran al abrirla.',
    },
    skills: {
      title: 'Stack técnico',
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
          title: 'Backend & DB',
          skills: [
            'Node.js',
            'Python',
            'FastAPI',
            'Java',
            'Spring Boot',
            'PostgreSQL',
            'SQL',
          ],
        },
        {
          title: 'Arquitectura & Workflow',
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
      officialEducation: 'Formación oficial',
      languages: 'Idiomas',
      courses: 'Certificaciones & cursos',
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
      eyebrow: 'Contacto',
      title: 'Hablemos',
      intro:
        'Si quieres hablar de desarrollo, arquitectura o de alguno de mis proyectos, escríbeme.',
      availability: 'Ubicación & disponibilidad',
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
        'Portfolio of Óscar García, full-stack developer with Fintech experience. TypeScript end to end, Rust and Python (FastAPI) on personal projects.',
    },
    nav: {
      projects: 'Projects',
      experience: 'Experience',
      about: 'About',
      contact: 'Contact',
      switchTo: 'ES',
      status: 'Madrid, ES',
    },
    hero: {
      eyebrow: 'Full-Stack Developer · Fintech & Systems',
      title: 'Full-Stack Developer',
      description:
        'I work with TypeScript in fintech. In my own projects, I build Rust tools and backend services with Python and FastAPI.',
      contactMe: 'Contact Me',
      viewProjects: 'View Projects',
      scrollHint: 'Scroll to explore',
      carbonTitle: 'Carbon · Element 06',
      carbonCaption: 'Every architecture begins with the elemental.',
    },
    projects: {
      index: '01',
      eyebrow: 'Selected work',
      title: 'Featured Projects',
      subtitle:
        'Native tools and high-performance browser components engineered from scratch.',
      viewProject: 'View project',
      tryViewer: 'Try viewer',
      sourceCode: 'Source code',
    },
    experience: {
      index: '02',
      eyebrow: 'Career',
      title: 'Work Experience',
      current: 'Current',
      items: [
        {
          company: 'gibobs allbanks',
          position: 'Full-Stack Developer',
          period: 'January 2026 — Present',
          description: [
            'Development and optimization of the frontend platform for the financial and mortgage sector',
            'Migrated environment variables and styles from build-time to run-time: deployments without rebuilds and a more scalable Vercel setup for the SaaS',
            'Designed and refactored the frontend architecture with maintainability as the priority',
            'Worked with product to turn complex requirements into technical solutions, integrating backend services',
          ],
          technologies: ['TypeScript', 'Next.js', 'React', 'Vercel'],
        },
        {
          company: 'GAHN Logística y Gestión',
          position: 'Full Stack Developer',
          period: 'November 2024 — January 2026',
          description: [
            'Developed the core of the logistics system with Java, Spring Boot and Hibernate, working with relational databases (SQL)',
            'Built and maintained the web interface for logistics management with Angular and JavaScript',
          ],
          technologies: ['Angular', 'Java', 'Spring Boot', 'Hibernate', 'SQL'],
        },
        {
          company: 'Softtek',
          position: 'Full Stack Developer (Internship)',
          period: 'April 2024 — June 2024',
          description: [
            'End-to-end web application development with Angular 17 on the frontend and Java Spring Boot with PostgreSQL on the backend',
            'Worked in a multidisciplinary team on a complete full-stack project',
          ],
          technologies: ['Angular 17', 'Java', 'Spring Boot', 'PostgreSQL'],
        },
      ],
    },
    about: {
      index: '03',
      eyebrow: 'Profile, stack & education',
      title: 'About Me',
      paragraph1:
        'I went from building logistics software to working on mortgage applications. I’m now studying Computer Engineering at VIU alongside my job.',
      paragraph2:
        'We used to have to rebuild the app just to change a client’s colors. I led the move to a shared build that loads each client’s settings and styles at runtime.',
    },
    skills: {
      title: 'Tech Stack',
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
          title: 'Backend & DB',
          skills: [
            'Node.js',
            'Python',
            'FastAPI',
            'Java',
            'Spring Boot',
            'PostgreSQL',
            'SQL',
          ],
        },
        {
          title: 'Architecture & Workflow',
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
      officialEducation: 'Official Education',
      languages: 'Languages',
      courses: 'Courses & Certifications',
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
      eyebrow: 'Contact',
      title: "Let's Talk",
      intro:
        'If you want to talk about development, architecture or any of my projects, get in touch.',
      availability: 'Location & availability',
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
