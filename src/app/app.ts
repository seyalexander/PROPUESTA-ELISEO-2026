import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { PdfGeneratorService } from './services/pdf-generator.service';

export interface AutorPropuesta {
  nombre: string;
  profesion: string;
  colegiatura: string;
  ciudad: string;
}

export interface TecnologiaPropuesta {
  id: string;
  nombre: string;
  rolCorto: string;
  logoUrl: string;
  explicacionDocente: string;
  aporteSistema: string;
  etiquetaCapa: string;
}

export interface FuncionPropuesta {
  id: string;
  numero: string;
  titulo: string;
  grupo: 'docente' | 'alumno' | 'administracion';
  etiqueta: string;
  resumenClaro: string;
  detalleOperativo: string;
}

export interface ArchivoClase {
  id: number;
  nombre: string;
  formato: 'pdf' | 'word' | 'ppt' | 'excel' | 'imagen';
  peso: string;
  curso: string;
  gradoSeccion: string;
}

export interface FaseCronograma {
  plazo: string;
  titulo: string;
  tecnologia: string;
  entregables: string[];
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private readonly MOSTRAR_SECCION_PRECIO = false;

  constructor(private pdfService: PdfGeneratorService) {}

  readonly autor: AutorPropuesta = {
    nombre: 'Edwin Alexander Seclen Yupanqui',
    profesion: 'Ing. de Sistemas',
    colegiatura: 'CIP N° 401804',
    ciudad: 'Trujillo'
  };

  readonly colegio = {
    nombre: 'Colegio Eliseo',
    ciudad: 'Trujillo',
    imagenFondoHero: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTh6OESIhDMkWtRBXLeOs0cq6qyvbtEnmYXmi3N9jD-zqLViB2yTodyJv40&s=10',
    imagenDocente: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0tn3cmc1R1_xGMOKUeoCuY5lwJRskRCO79FSsOwy0AmEFvibbn9r0ck4&s=10'
  };

  readonly colores = {
    primario: '#0B2545',
    dorado: '#D99B26',
    carmesi: '#9E2A2B'
  };

  readonly pilaresHero = [
    {
      titulo: 'Asistencia + SMS',
      subtitulo: 'Aviso inmediato al apoderado ante falta o tardanza',
      icono: 'sms'
    },
    {
      titulo: 'Control de Notas',
      subtitulo: 'Registro por curso, grado y sección sin errores',
      icono: 'notas'
    },
    {
      titulo: 'Archivos Solo Descarga',
      subtitulo: 'Docentes suben material; alumnos solo descargan',
      icono: 'descarga'
    },
    {
      titulo: 'Reportes en PDF',
      subtitulo: 'Actas, listas y asistencias listos en un clic',
      icono: 'pdf'
    }
  ];

  readonly tecnologias: TecnologiaPropuesta[] = [
    {
      id: 'postgresql',
      nombre: 'PostgreSQL',
      rolCorto: 'Base de Datos Relacional',
      logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
      explicacionDocente: 'Guarda con seguridad alumnos, apoderados, grados, secciones, vínculos de cada docente, asistencias y notas.',
      aporteSistema: 'Integridad de datos y respaldos automáticos en la nube',
      etiquetaCapa: 'Datos y Persistencia'
    },
    {
      id: 'java',
      nombre: 'Java',
      rolCorto: 'Backend y Lógica de Negocio',
      logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
      explicacionDocente: 'Coordina los inicios de sesión por rol, dispara los SMS a los apoderados y genera los reportes en PDF.',
      aporteSistema: 'API segura, reglas académicas, SMS y exportación PDF',
      etiquetaCapa: 'Servidor y Servicios'
    },
    {
      id: 'angular',
      nombre: 'Angular',
      rolCorto: 'Aplicación Web Interactiva',
      logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angular/angular-original.svg',
      explicacionDocente: 'Entrega pantallas rápidas y ordenadas para que docentes y alumnos trabajen desde computadora o celular.',
      aporteSistema: 'Navegación fluida por roles y vistas filtradas por aula',
      etiquetaCapa: 'Interfaz Web'
    },
    {
      id: 'tailwindcss',
      nombre: 'Tailwind CSS',
      rolCorto: 'Estilo Institucional Limpio',
      logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
      explicacionDocente: 'Mantiene una lectura clara, sin saturación visual y adaptable a distintos tamaños de pantalla.',
      aporteSistema: 'Consistencia visual y diseño responsivo',
      etiquetaCapa: 'Diseño UI'
    }
  ];

  readonly filtros = [
    { clave: 'todos', etiqueta: 'Todas las funciones (10)' },
    { clave: 'docente', etiqueta: 'Para Docentes' },
    { clave: 'alumno', etiqueta: 'Alumnos y Apoderados' },
    { clave: 'administracion', etiqueta: 'Estructura y PDF' }
  ];

  private readonly funciones: FuncionPropuesta[] = [
    {
      numero: '01',
      id: 'alumnos-apoderados',
      titulo: 'CRUD de Alumnos con su Apoderado',
      grupo: 'alumno',
      etiqueta: 'Alumnos y Apoderados',
      resumenClaro: 'Permite consultar y actualizar los datos del alumno junto al celular de su apoderado.',
      detalleOperativo: 'Ficha unificada para contacto y notificaciones'
    },
    {
      numero: '02',
      id: 'asistencia-sms',
      titulo: 'Asistencia con Notificación SMS al Apoderado',
      grupo: 'docente',
      etiqueta: 'SMS Automático',
      resumenClaro: 'El profesor toma lista en clase y el apoderado recibe un SMS si hay falta o tardanza.',
      detalleOperativo: 'Registro rápido por aula + disparo SMS'
    },
    {
      numero: '03',
      id: 'control-notas',
      titulo: 'Ingreso y Control de Notas',
      grupo: 'docente',
      etiqueta: 'Evaluación',
      resumenClaro: 'Calificación ordenada por curso, grado y sección con cálculo limpio de promedios.',
      detalleOperativo: 'Control por periodo académico'
    },
    {
      numero: '04',
      id: 'login-roles',
      titulo: 'Login para Alumnos y Profesores',
      grupo: 'administracion',
      etiqueta: 'Acceso por Rol',
      resumenClaro: 'Cada usuario entra con su cuenta: el profesor ve sus clases y el alumno solo su información.',
      detalleOperativo: 'Permisos separados por perfil'
    },
    {
      numero: '05',
      id: 'cursos-grado-seccion',
      titulo: 'CRUD de Cursos, Grado y Sección',
      grupo: 'administracion',
      etiqueta: 'Estructura Escolar',
      resumenClaro: 'Mantiene ordenadas las aulas, grados y materias dictadas durante todo el año escolar.',
      detalleOperativo: 'Catálogo académico central'
    },
    {
      numero: '06',
      id: 'exportacion-pdf',
      titulo: 'Exportaciones PDF',
      grupo: 'administracion',
      etiqueta: 'Reportes PDF',
      resumenClaro: 'Descarga listas, asistencias y actas de notas en PDF listos para imprimir o archivar.',
      detalleOperativo: 'Documentos oficiales en PDF'
    },
    {
      numero: '07',
      id: 'archivos-descarga',
      titulo: 'Material de Clase (Solo Descarga para Alumnos)',
      grupo: 'alumno',
      etiqueta: 'Solo Descarga',
      resumenClaro: 'El docente sube archivos según su clase; los alumnos únicamente pueden descargarlos.',
      detalleOperativo: 'Sin subida ni edición para alumnos'
    },
    {
      numero: '08',
      id: 'crud-docentes',
      titulo: 'CRUD de Docentes',
      grupo: 'administracion',
      etiqueta: 'Plana Docente',
      resumenClaro: 'Registro, actualización y estado activo de los profesores de la institución.',
      detalleOperativo: 'Directorio docente ordenado'
    },
    {
      numero: '09',
      id: 'grado-docente',
      titulo: 'Grado de Cada Docente',
      grupo: 'docente',
      etiqueta: 'Grado Asignado',
      resumenClaro: 'Muestra con claridad qué grado tiene asignado cada profesor.',
      detalleOperativo: 'Vínculo directo docente-grado'
    },
    {
      numero: '10',
      id: 'enlace-docente',
      titulo: 'Enlace de Docente a Cursos y Sección',
      grupo: 'docente',
      etiqueta: 'Enlace de Carga',
      resumenClaro: 'Asocia qué cursos enseña cada docente y en qué secciones para evitar cruces.',
      detalleOperativo: 'Docente + curso + grado + sección'
    }
  ];

  readonly archivosEjemplo: ArchivoClase[] = [
    { id: 1, nombre: 'Guía de Comprensión Lectora - Semana 02.pdf', formato: 'pdf', peso: '1.1 MB', curso: 'Comunicación', gradoSeccion: '2.° Sec. A' },
    { id: 2, nombre: 'Ficha de Ejercicios Prácticos.docx', formato: 'word', peso: '540 KB', curso: 'Comunicación', gradoSeccion: '2.° Sec. A' },
    { id: 3, nombre: 'Clase 04 - Géneros Literarios.pptx', formato: 'ppt', peso: '3.2 MB', curso: 'Comunicación', gradoSeccion: '2.° Sec. A' },
    { id: 4, nombre: 'Cuadro de Lecturas Bimestrales.xlsx', formato: 'excel', peso: '380 KB', curso: 'Razonamiento', gradoSeccion: '2.° Sec. B' },
    { id: 5, nombre: 'Esquema Visual del Tema.png', formato: 'imagen', peso: '790 KB', curso: 'Razonamiento', gradoSeccion: '2.° Sec. A' }
  ];

  readonly etapas: FaseCronograma[] = [
    {
      plazo: 'Semanas 1–2',
      titulo: 'Base de Datos y Estructura',
      tecnologia: 'PostgreSQL',
      entregables: [
        'Tablas de alumnos, apoderados, grados y secciones',
        'Docentes, grado y enlace a cursos/sección',
        'Login para alumnos y profesores'
      ]
    },
    {
      plazo: 'Semanas 3–5',
      titulo: 'Asistencia, SMS y Notas',
      tecnologia: 'Java',
      entregables: [
        'Asistencia diaria por aula',
        'Envío automático de SMS al apoderado',
        'Registro y control de notas'
      ]
    },
    {
      plazo: 'Semanas 6–9',
      titulo: 'Archivos y Reportes PDF',
      tecnologia: 'Angular + Nube',
      entregables: [
        'Subida docente y descarga exclusiva para alumnos',
        'Almacenamiento de archivos en la nube',
        'Exportaciones en PDF'
      ]
    },
    {
      plazo: 'Semanas 10–12',
      titulo: 'Pruebas y Capacitación',
      tecnologia: 'Despliegue',
      entregables: [
        'Publicación en la nube con HTTPS',
        'Validación con datos reales del colegio',
        'Capacitación práctica a los docentes'
      ]
    }
  ];

  fondoHeroCargado = true;
  imagenDocenteCargada = true;
  logosFallidos = signal<Record<string, boolean>>({});
  tecnologiaActivaId = signal<string>('postgresql');

  filtroActivo = signal<string>('todos');
  vistaDocente = signal<'asistencia' | 'notas' | 'enlace'>('asistencia');

  asistenciaAula = signal([
    { id: 1, alumno: 'Mateo Vargas Ruiz', apoderado: 'Sra. Sonia Ruiz', celular: '948 112 904', estado: 'Presente' },
    { id: 2, alumno: 'Valeria Torres Gil', apoderado: 'Sr. César Torres', celular: '975 301 662', estado: 'Tardanza' },
    { id: 3, alumno: 'Joaquín Alva Meza', apoderado: 'Sra. Nora Meza', celular: '989 440 215', estado: 'Falta' }
  ]);

  tecnologiaSeleccionada = computed(() => {
    return this.tecnologias.find((t) => t.id === this.tecnologiaActivaId()) ?? this.tecnologias[0];
  });

  funcionesFiltradas = computed(() => {
    const actual = this.filtroActivo();
    if (actual === 'todos') {
      return this.funciones;
    }
    return this.funciones.filter((f) => f.grupo === actual);
  });

  mostrarPrecio(): boolean {
    return this.MOSTRAR_SECCION_PRECIO;
  }

  seleccionarTecnologia(id: string): void {
    this.tecnologiaActivaId.set(id);
  }

  marcarLogoFallido(id: string): void {
    this.logosFallidos.update((actual) => ({ ...actual, [id]: true }));
  }

  seleccionarFiltro(clave: string): void {
    this.filtroActivo.set(clave);
  }

  cambiarVistaDocente(vista: 'asistencia' | 'notas' | 'enlace'): void {
    this.vistaDocente.set(vista);
  }

  actualizarAsistencia(id: number, estado: string): void {
    this.asistenciaAula.update((lista) =>
      lista.map((fila) => (fila.id === id ? { ...fila, estado } : fila))
    );
  }

  descargarPropuestaPDF(): void {
    this.pdfService.generarPdfPropuesta();
  }
}