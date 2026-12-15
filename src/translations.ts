export type Locale = 'es' | 'en';

export const translations = {
  es: {
    meta: {
      title: 'Óscar García - Full-Stack Developer',
      description:
        'Portfolio de Óscar García, desarrollador full-stack con experiencia en Fintech. TypeScript de punta a punta y Python (FastAPI) en proyectos propios.',
    },
    nav: {
      about: 'Sobre mí',
      experience: 'Experiencia',
      projects: 'Proyectos',
      contact: 'Contacto',
      switchTo: 'EN',
    },
    hero: {
      title: 'Full-Stack Developer',
      description:
        'Trabajo con TypeScript en el sector financiero. En mis proyectos personales desarrollo herramientas en Rust y servicios con Python y FastAPI.',
      contactMe: 'Contáctame',
      viewProjects: 'Ver proyectos',
    },
    about: {
      title: 'Sobre mí',
      paragraph1:
        'Pasé de desarrollar software para logística a trabajar en el sector hipotecario. Ahora compagino mi trabajo en gibobs allbanks con el Grado en Ingeniería Informática en la VIU.',
      paragraph2:
        'En gibobs, algo tan sencillo como cambiar los colores de un cliente implicaba volver a compilar la aplicación. Organicé la migración para que esos ajustes se cargaran al abrirla.',
      highlights: [
        {
          title: 'Ingeniería Informática',
          text: 'Grado en curso en la Universidad Internacional de Valencia.',
        },
        {
          title: 'daX',
          text: 'Hice una terminal en Rust donde puedo abrir el README en otra pestaña sin salir de la consola.',
        },
        {
          title: 'Kyrven PDF',
          text: 'Creé un componente de React para leer PDF sin tener que subirlos a un servidor.',
        },
      ],
    },
    experience: {
      title: 'Experiencia laboral',
      current: 'Actual',
      items: [
        {
          company: 'gibobs allbanks',
          position: 'Desarrollador Full-Stack',
          period: 'Enero 2026 - Actual',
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
          period: 'Noviembre 2024 - Enero 2026',
          description: [
            'Desarrollo del core del sistema logístico con Java, Spring Boot e Hibernate, trabajando con bases de datos relacionales (SQL)',
            'Creación y mantenimiento de la interfaz web para la gestión logística con Angular y JavaScript',
          ],
          technologies: ['Angular', 'Java', 'Spring Boot', 'Hibernate', 'SQL'],
        },
        {
          company: 'Softtek',
          position: 'Desarrollador Full Stack (Prácticas)',
          period: 'Abril 2024 - Junio 2024',
          description: [
            'Desarrollo integral de aplicación web con Angular 17 en el frontend y Java Spring Boot con PostgreSQL en el backend',
            'Trabajo en equipo multidisciplinar en un proyecto full-stack completo',
          ],
          technologies: ['Angular 17', 'Java', 'Spring Boot', 'PostgreSQL'],
        },
      ],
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
          title: 'Workflow',
          skills: ['Git', 'Vercel'],
        },
        {
          title: 'Arquitectura',
          skills: ['Clean Code', 'Clean Architecture', 'SaaS', 'Multitenant'],
        },
      ],
    },
    projects: {
      title: 'Proyectos destacados',
      viewProject: 'Ver proyecto',
    },
    education: {
      title: 'Formación',
      officialEducation: 'Formación oficial',
      languages: 'Idiomas',
      courses: 'Cursos y certificaciones',
      educationItems: [
        {
          title: 'Grado en Ingeniería Informática',
          institution: 'Universidad Internacional de Valencia (VIU)',
          period: 'En curso',
        },
        {
          title: 'Técnico Superior en Desarrollo de Aplicaciones Web (DAW)',
          institution: 'IES Arquitecto Ventura Rodríguez',
          period: '2022 - 2024',
        },
      ],
      certifications: [
        { title: 'B2 First Certificate', platform: 'Cambridge English' },
        {
          title: 'JavaScript: Web API, Componentes y Testing',
          platform: 'Curso de especialización',
        },
        {
          title: 'Dominando Vue: Fundamentos a gestión de estado global',
          platform: 'Curso de especialización',
        },
      ],
      languagesList: [
        { language: 'Español', level: 'Nativo' },
        { language: 'Inglés', level: 'B2 - Cambridge' },
      ],
    },
    contact: {
      title: 'Contacto',
      letsTalk: 'Hablemos',
      intro:
        'Si quieres hablar de desarrollo, arquitectura o de alguno de mis proyectos, escríbeme.',
      availability: 'Ubicación',
      contactInfo: 'Información de contacto',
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
      title: 'Óscar García - Full-Stack Developer',
      description:
        'Portfolio of Óscar García, full-stack developer with Fintech experience. TypeScript end to end and Python (FastAPI) on personal projects.',
    },
    nav: {
      about: 'About',
      experience: 'Experience',
      projects: 'Projects',
      contact: 'Contact',
      switchTo: 'ES',
    },
    hero: {
      title: 'Full-Stack Developer',
      description:
        'I work with TypeScript in fintech. In my own projects, I build Rust tools and backend services with Python and FastAPI.',
      contactMe: 'Contact Me',
      viewProjects: 'View Projects',
    },
    about: {
      title: 'About Me',
      paragraph1:
        'I went from building logistics software to working on mortgage applications. I now work at gibobs allbanks while studying Computer Engineering at VIU.',
      paragraph2:
        'At gibobs, even changing a client’s colors used to require rebuilding the app. I led the move to a shared build that loads each client’s settings and styles at runtime.',
      highlights: [
        {
          title: 'Computer Engineering',
          text: 'Undergraduate student at Universidad Internacional de Valencia.',
        },
        {
          title: 'daX',
          text: 'I built a terminal in Rust that lets me read a README in a tab alongside my shell.',
        },
        {
          title: 'Kyrven PDF',
          text: 'I built a React component that renders PDFs locally in the browser.',
        },
      ],
    },
    experience: {
      title: 'Work Experience',
      current: 'Current',
      items: [
        {
          company: 'gibobs allbanks',
          position: 'Full-Stack Developer',
          period: 'January 2026 - Present',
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
          period: 'November 2024 - January 2026',
          description: [
            'Developed the core of the logistics system with Java, Spring Boot and Hibernate, working with relational databases (SQL)',
            'Built and maintained the web interface for logistics management with Angular and JavaScript',
          ],
          technologies: ['Angular', 'Java', 'Spring Boot', 'Hibernate', 'SQL'],
        },
        {
          company: 'Softtek',
          position: 'Full Stack Developer (Internship)',
          period: 'April 2024 - June 2024',
          description: [
            'End-to-end web application development with Angular 17 on the frontend and Java Spring Boot with PostgreSQL on the backend',
            'Worked in a multidisciplinary team on a complete full-stack project',
          ],
          technologies: ['Angular 17', 'Java', 'Spring Boot', 'PostgreSQL'],
        },
      ],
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
          title: 'Workflow',
          skills: ['Git', 'Vercel'],
        },
        {
          title: 'Architecture',
          skills: ['Clean Code', 'Clean Architecture', 'SaaS', 'Multitenant'],
        },
      ],
    },
    projects: {
      title: 'Featured Projects',
      viewProject: 'View Project',
    },
    education: {
      title: 'Education',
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
          period: '2022 - 2024',
        },
      ],
      certifications: [
        { title: 'B2 First Certificate', platform: 'Cambridge English' },
        {
          title: 'JavaScript: Web API, Components and Testing',
          platform: 'Specialization Course',
        },
        {
          title: 'Dominando Vue: Fundamentals to Global State Management',
          platform: 'Specialization Course',
        },
      ],
      languagesList: [
        { language: 'Spanish', level: 'Native' },
        { language: 'English', level: 'B2 - Cambridge' },
      ],
    },
    contact: {
      title: 'Contact',
      letsTalk: "Let's Talk",
      intro:
        'If you want to talk about development, architecture or any of my projects, get in touch.',
      availability: 'Location',
      contactInfo: 'Contact Information',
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
