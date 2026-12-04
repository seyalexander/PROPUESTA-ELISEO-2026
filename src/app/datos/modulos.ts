export interface Modulo {
  id: string;
  nombre: string;
  icono: string;
  categoria: string;
  descripcion: string;
  activo: boolean;
}

export interface Categoria {
  nombre: string;
  modulos: Modulo[];
}

export const MODULOS: Categoria[] = [
  {
    nombre: "Menú Principal",
    modulos: [
      {
        id: "dashboard",
        nombre: "Dashboard",
        icono: "dashboard",
        categoria: "principal",
        descripcion: "Visión general del sistema",
        activo: true
      }
    ]
  },
  {
    nombre: "Gestión Académica",
    modulos: [
      {
        id: "docentes",
        nombre: "Docentes",
        icono: "users",
        categoria: "academica",
        descripcion: "CRUD de docentes",
        activo: true
      },
      {
        id: "cursos",
        nombre: "Cursos",
        icono: "courses",
        categoria: "academica",
        descripcion: "Gestión de cursos",
        activo: true
      },
      {
        id: "alumnos",
        nombre: "Alumnos",
        icono: "students",
        categoria: "academica",
        descripcion: "Fichas de alumnos",
        activo: true
      }
    ]
  },
  {
    nombre: "Operaciones Diarias",
    modulos: [
      {
        id: "asistencia",
        nombre: "Asistencia",
        icono: "attendance",
        categoria: "operacional",
        descripcion: "Registro de asistencia",
        activo: true
      },
      {
        id: "notas",
        nombre: "Notas",
        icono: "notes",
        categoria: "operacional",
        descripcion: "Control de notas",
        activo: true
      },
      {
        id: "material",
        nombre: "Material de Clase",
        icono: "materials",
        categoria: "operacional",
        descripcion: "Gestión de archivos",
        activo: true
      }
    ]
  },
  {
    nombre: "Información Técnica",
    modulos: [
      {
        id: "tecnologias",
        nombre: "Tecnologías",
        icono: "tech",
        categoria: "tecnica",
        descripcion: "Stack tecnológico",
        activo: true
      },
      {
        id: "flujos",
        nombre: "Flujos del Sistema",
        icono: "flows",
        categoria: "tecnica",
        descripcion: "Diagramas de flujo",
        activo: true
      },
      {
        id: "permisos",
        nombre: "Permisos y Roles",
        icono: "permissions",
        categoria: "tecnica",
        descripcion: "Control de acceso",
        activo: true
      },
      {
        id: "almacenamiento",
        nombre: "Almacenamiento",
        icono: "storage",
        categoria: "tecnica",
        descripcion: "Gestión de archivos",
        activo: true
      },
      {
        id: "timeline",
        nombre: "Timeline",
        icono: "timeline",
        categoria: "tecnica",
        descripcion: "Cronograma",
        activo: true
      },
      {
        id: "despliegue",
        nombre: "Despliegue",
        icono: "cloud",
        categoria: "tecnica",
        descripcion: "Infraestructura cloud",
        activo: true
      }
    ]
  }
];

export const ICONOS_SVG: { [key: string]: string } = {
  dashboard: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-3m0 0l7-4 7 4M5 9v10a1 1 0 001 1h12a1 1 0 001-1V9M9 7h6m-6 4h6m-5 5H7m3 0h3"></path></svg>`,
  users: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 12H9m4 8H7a2 2 0 01-2-2v-4a2 2 0 012-2h10a2 2 0 012 2v4a2 2 0 01-2 2z"></path></svg>`,
  courses: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C6.5 6.75 2 10.5 2 15.5S6.5 24 12 24s10-3.75 10-8.5S17.5 6.75 12 6.253z"></path></svg>`,
  students: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.856-1.487M15 10a3 3 0 11-6 0 3 3 0 016 0zM6 20a9 9 0 0118 0v2h2v-2a11 11 0 10-20 0v2h2z"></path></svg>`,
  attendance: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path></svg>`,
  notes: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>`,
  materials: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>`,
  tech: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`,
  flows: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>`,
  permissions: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>`,
  storage: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path></svg>`,
  timeline: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`,
  cloud: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"></path></svg>`
};
