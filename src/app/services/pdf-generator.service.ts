import { Injectable } from '@angular/core';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

type RGB = [number, number, number];

interface ImagenPdf {
  dataUrl: string;
  format: 'JPEG' | 'PNG';
  /** ancho / alto */
  ratio: number;
}

type ClaveIcono =
  | 'sms'
  | 'notas'
  | 'descarga'
  | 'pdf'
  | 'editar'
  | 'usuario'
  | 'birrete'
  | 'nube'
  | 'servidor'
  | 'carpeta';

type FormatoArchivo = 'pdf' | 'word' | 'ppt' | 'excel' | 'imagen';

interface PilarPdf {
  titulo: string;
  subtitulo: string;
  icono: ClaveIcono;
}

interface FuncionPropuesta {
  num: string;
  titulo: string;
  desc: string;
  rol: string;
  grupo: 'docente' | 'alumno' | 'administracion';
}

interface TecnologiaPropuesta {
  id: string;
  nombre: string;
  rol: string;
  desc: string;
  aporte: string;
  capa: string;
  logoUrl: string;
}

interface EtapaCronograma {
  plazo: string;
  titulo: string;
  tec: string;
  items: string[];
}

interface BloqueNube {
  titulo: string;
  etiqueta: string;
  desc: string;
  icono: ClaveIcono;
}

interface ArchivoEjemploPdf {
  nombre: string;
  formato: FormatoArchivo;
  peso: string;
  curso: string;
  aula: string;
}

interface FormatoLeyenda {
  clave: FormatoArchivo;
  nombre: string;
  desc: string;
}

export interface FilaAsistenciaPdf {
  alumno: string;
  apoderado: string;
  celular: string;
  estado: string;
}

interface FilaNotasPdf {
  alumno: string;
  eval1: number;
  eval2: number;
}

@Injectable({
  providedIn: 'root'
})
export class PdfGeneratorService {
  private readonly AZUL: RGB = [11, 37, 69];
  private readonly AZUL_MEDIO: RGB = [22, 52, 92];
  private readonly AZUL_TINTE: RGB = [232, 236, 242];
  private readonly DORADO: RGB = [217, 155, 38];
  private readonly DORADO_TINTE: RGB = [248, 235, 212];
  private readonly DORADO_OSCURO: RGB = [124, 83, 8];
  private readonly FONDO_CLARO: RGB = [244, 246, 249];
  private readonly TEXTO_OSCURO: RGB = [25, 35, 50];
  private readonly TEXTO_GRIS: RGB = [88, 102, 120];
  private readonly TEXTO_CLARO: RGB = [216, 225, 237];
  private readonly BORDE_SUAVE: RGB = [214, 222, 232];
  private readonly BLANCO: RGB = [255, 255, 255];

  private readonly autor = {
    nombre: 'Edwin Alexander Seclen Yupanqui',
    profesion: 'Ing. de Sistemas',
    colegiatura: 'CIP N° 401804',
    colegio: 'Colegio Eliseo',
    ciudad: 'Trujillo',
    imagenColegioUrl:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTh6OESIhDMkWtRBXLeOs0cq6qyvbtEnmYXmi3N9jD-zqLViB2yTodyJv40&s=10',
    imagenDocentesUrl:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0tn3cmc1R1_xGMOKUeoCuY5lwJRskRCO79FSsOwy0AmEFvibbn9r0ck4&s=10'
  };

  // ───────────────────────── Íconos (mismos trazos que la web) ─────────────────────────

  private readonly iconosSvg: Record<ClaveIcono, string> = {
    sms: '<path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>',
    notas: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>',
    descarga: '<path d="M12 15V3m0 12l-4-4m4 4l4-4"/><path d="M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2"/>',
    pdf: '<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/>',
    editar: '<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>',
    usuario: '<circle cx="12" cy="7" r="4"/><path d="M5.5 21a6.5 6.5 0 0113 0"/>',
    birrete: '<path d="M12 3L2 8l10 5 10-5-10-5z"/><path d="M6 10.5v5.5c0 2.1 2.7 4 6 4s6-1.9 6-4v-5.5"/><path d="M21 8.5v7"/>',
    nube: '<path d="M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z"/>',
    servidor:
      '<rect x="2" y="3" width="20" height="8" rx="2"/><rect x="2" y="13" width="20" height="8" rx="2"/><path d="M6 7h.01M6 17h.01"/>',
    carpeta: '<path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/>'
  };

  private readonly iconosArchivoSvg: Record<FormatoArchivo, string> = {
    pdf: `<rect width="40" height="40" rx="10" fill="#FEE2E2"/>
      <path d="M14 9h8l5 5v15a2 2 0 01-2 2H14a2 2 0 01-2-2V11a2 2 0 012-2z" fill="#DC2626"/>
      <path d="M22 9v5h5" fill="#FCA5A5"/>
      <text x="19.5" y="26.5" text-anchor="middle" fill="white" font-size="7" font-weight="bold" font-family="Arial, sans-serif">PDF</text>`,
    word: `<rect width="40" height="40" rx="10" fill="#DBEAFE"/>
      <path d="M14 9h8l5 5v15a2 2 0 01-2 2H14a2 2 0 01-2-2V11a2 2 0 012-2z" fill="#1D4ED8"/>
      <path d="M22 9v5h5" fill="#93C5FD"/>
      <text x="19.5" y="26.5" text-anchor="middle" fill="white" font-size="6.5" font-weight="bold" font-family="Arial, sans-serif">DOCX</text>`,
    ppt: `<rect width="40" height="40" rx="10" fill="#FFEDD5"/>
      <path d="M14 9h8l5 5v15a2 2 0 01-2 2H14a2 2 0 01-2-2V11a2 2 0 012-2z" fill="#EA580C"/>
      <path d="M22 9v5h5" fill="#FDBA74"/>
      <text x="19.5" y="26.5" text-anchor="middle" fill="white" font-size="6.5" font-weight="bold" font-family="Arial, sans-serif">PPTX</text>`,
    excel: `<rect width="40" height="40" rx="10" fill="#D1FAE5"/>
      <path d="M14 9h8l5 5v15a2 2 0 01-2 2H14a2 2 0 01-2-2V11a2 2 0 012-2z" fill="#047857"/>
      <path d="M22 9v5h5" fill="#6EE7B7"/>
      <text x="19.5" y="26.5" text-anchor="middle" fill="white" font-size="6.5" font-weight="bold" font-family="Arial, sans-serif">XLSX</text>`,
    imagen: `<rect width="40" height="40" rx="10" fill="#F3E8FF"/>
      <rect x="11" y="11" width="18" height="18" rx="3" fill="#7E22CE"/>
      <circle cx="16.5" cy="16.5" r="1.8" fill="#F3E8FF"/>
      <path d="M13 26l4.5-4.5 3.5 3.5 2.5-2.5 3.5 3.5H13z" fill="#D8B4FE"/>`
  };

  // ───────────────────────── Contenido (alineado con app.ts / app.html) ─────────────────────────

  private readonly pilares: PilarPdf[] = [
    { titulo: 'Asistencia + SMS', subtitulo: 'Aviso inmediato al apoderado ante falta o tardanza', icono: 'sms' },
    { titulo: 'Control de Notas', subtitulo: 'Registro por curso, grado y sección sin errores', icono: 'notas' },
    { titulo: 'Archivos Solo Descarga', subtitulo: 'Docentes suben material; alumnos solo descargan', icono: 'descarga' },
    { titulo: 'Reportes en PDF', subtitulo: 'Actas, listas y asistencias listos en un clic', icono: 'pdf' }
  ];

  private readonly funciones: FuncionPropuesta[] = [
    {
      num: '01',
      titulo: 'CRUD de Alumnos con su Apoderado',
      desc: 'Permite consultar y actualizar los datos del alumno junto al celular de su apoderado.',
      rol: 'Alumnos y Apoderados',
      grupo: 'alumno'
    },
    {
      num: '02',
      titulo: 'Asistencia con Notificación SMS al Apoderado',
      desc: 'El profesor toma lista en clase y el apoderado recibe un SMS si hay falta o tardanza.',
      rol: 'SMS Automático',
      grupo: 'docente'
    },
    {
      num: '03',
      titulo: 'Ingreso y Control de Notas',
      desc: 'Calificación ordenada por curso, grado y sección con cálculo limpio de promedios.',
      rol: 'Evaluación',
      grupo: 'docente'
    },
    {
      num: '04',
      titulo: 'Login para Alumnos y Profesores',
      desc: 'Cada usuario entra con su cuenta: el profesor ve sus clases y el alumno solo su información.',
      rol: 'Acceso por Rol',
      grupo: 'administracion'
    },
    {
      num: '05',
      titulo: 'CRUD de Cursos, Grado y Sección',
      desc: 'Mantiene ordenadas las aulas, grados y materias dictadas durante todo el año escolar.',
      rol: 'Estructura Escolar',
      grupo: 'administracion'
    },
    {
      num: '06',
      titulo: 'Exportaciones PDF',
      desc: 'Descarga listas, asistencias y actas de notas en PDF listos para imprimir o archivar.',
      rol: 'Reportes PDF',
      grupo: 'administracion'
    },
    {
      num: '07',
      titulo: 'Material de Clase (Solo Descarga para Alumnos)',
      desc: 'El docente sube archivos según su clase; los alumnos únicamente pueden descargarlos.',
      rol: 'Solo Descarga',
      grupo: 'alumno'
    },
    {
      num: '08',
      titulo: 'CRUD de Docentes',
      desc: 'Registro, actualización y estado activo de los profesores de la institución.',
      rol: 'Plana Docente',
      grupo: 'administracion'
    },
    {
      num: '09',
      titulo: 'Grado de Cada Docente',
      desc: 'Muestra con claridad qué grado tiene asignado cada profesor.',
      rol: 'Grado Asignado',
      grupo: 'docente'
    },
    {
      num: '10',
      titulo: 'Enlace de Docente a Cursos y Sección',
      desc: 'Asocia qué cursos enseña cada docente y en qué secciones para evitar cruces.',
      rol: 'Enlace de Carga',
      grupo: 'docente'
    }
  ];

  private readonly nombreGrupo: Record<FuncionPropuesta['grupo'], string> = {
    docente: 'Docente',
    alumno: 'Alumno / Apod.',
    administracion: 'Gestión'
  };

  private readonly asistenciaDemo: FilaAsistenciaPdf[] = [
    { alumno: 'Mateo Vargas Ruiz', apoderado: 'Sra. Sonia Ruiz', celular: '948 112 904', estado: 'Presente' },
    { alumno: 'Valeria Torres Gil', apoderado: 'Sr. César Torres', celular: '975 301 662', estado: 'Tardanza' },
    { alumno: 'Joaquín Alva Meza', apoderado: 'Sra. Nora Meza', celular: '989 440 215', estado: 'Falta' }
  ];

  private readonly notasDemo: FilaNotasPdf[] = [
    { alumno: 'Mateo Vargas Ruiz', eval1: 16, eval2: 17 },
    { alumno: 'Valeria Torres Gil', eval1: 18, eval2: 18 }
  ];

  private readonly cargaDocente = {
    docente: 'Prof. Elena Paredes',
    aula: '2.° Sec. A',
    grado: '2.° de Secundaria',
    cursos: 'Comunicación · Razonamiento',
    secciones: 'Sección A y Sección B'
  };

  private readonly formatosLeyenda: FormatoLeyenda[] = [
    { clave: 'pdf', nombre: 'PDF', desc: 'Guías y separatas' },
    { clave: 'word', nombre: 'Word', desc: 'Fichas y prácticas' },
    { clave: 'ppt', nombre: 'PowerPoint', desc: 'Diapositivas' },
    { clave: 'excel', nombre: 'Excel', desc: 'Cuadros y datos' },
    { clave: 'imagen', nombre: 'Imágenes', desc: 'Mapas y esquemas' }
  ];

  private readonly archivosEjemplo: ArchivoEjemploPdf[] = [
    { nombre: 'Guía de Comprensión Lectora - Semana 02.pdf', formato: 'pdf', peso: '1.1 MB', curso: 'Comunicación', aula: '2.° Sec. A' },
    { nombre: 'Ficha de Ejercicios Prácticos.docx', formato: 'word', peso: '540 KB', curso: 'Comunicación', aula: '2.° Sec. A' },
    { nombre: 'Clase 04 - Géneros Literarios.pptx', formato: 'ppt', peso: '3.2 MB', curso: 'Comunicación', aula: '2.° Sec. A' },
    { nombre: 'Cuadro de Lecturas Bimestrales.xlsx', formato: 'excel', peso: '380 KB', curso: 'Razonamiento', aula: '2.° Sec. B' },
    { nombre: 'Esquema Visual del Tema.png', formato: 'imagen', peso: '790 KB', curso: 'Razonamiento', aula: '2.° Sec. A' }
  ];

  private readonly etiquetaFormato: Record<FormatoArchivo, string> = {
    pdf: 'PDF',
    word: 'DOCX',
    ppt: 'PPTX',
    excel: 'XLSX',
    imagen: 'PNG'
  };

  private readonly tecnologias: TecnologiaPropuesta[] = [
    {
      id: 'postgresql',
      nombre: 'PostgreSQL',
      rol: 'Base de Datos Relacional',
      desc: 'Guarda con seguridad alumnos, apoderados, grados, secciones, vínculos de cada docente, asistencias y notas.',
      aporte: 'Integridad de datos y respaldos automáticos en la nube',
      capa: 'Datos y Persistencia',
      logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg'
    },
    {
      id: 'java',
      nombre: 'Java',
      rol: 'Backend y Lógica de Negocio',
      desc: 'Coordina los inicios de sesión por rol, dispara los SMS a los apoderados y genera los reportes en PDF.',
      aporte: 'API segura, reglas académicas, SMS y exportación PDF',
      capa: 'Servidor y Servicios',
      logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg'
    },
    {
      id: 'angular',
      nombre: 'Angular',
      rol: 'Aplicación Web Interactiva',
      desc: 'Entrega pantallas rápidas y ordenadas para que docentes y alumnos trabajen desde computadora o celular.',
      aporte: 'Navegación fluida por roles y vistas filtradas por aula',
      capa: 'Interfaz Web',
      logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angular/angular-original.svg'
    },
    {
      id: 'tailwindcss',
      nombre: 'Tailwind CSS',
      rol: 'Estilo Institucional Limpio',
      desc: 'Mantiene una lectura clara, sin saturación visual y adaptable a distintos tamaños de pantalla.',
      aporte: 'Consistencia visual y diseño responsivo',
      capa: 'Diseño UI',
      logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg'
    }
  ];

  private readonly bloquesNube: BloqueNube[] = [
    {
      titulo: 'Frontend Angular',
      etiqueta: 'Web y HTTPS',
      desc: 'Se aloja en Vercel o Cloudflare Pages con HTTPS. Proporciona velocidad y seguridad automática para los usuarios.',
      icono: 'nube'
    },
    {
      titulo: 'Backend Java y PostgreSQL',
      etiqueta: 'API y Base de Datos',
      desc: 'Corre en Render, Railway o VPS Linux en la nube, conectado a PostgreSQL administrado con respaldos automáticos.',
      icono: 'servidor'
    },
    {
      titulo: 'Almacenamiento de Archivos',
      etiqueta: 'Solo Descarga',
      desc: 'Los materiales de clase se alojan en almacenamiento de objetos (Cloudflare R2 o AWS S3), permitiendo descargas rápidas sin saturar la base de datos.',
      icono: 'carpeta'
    }
  ];

  private readonly etapas: EtapaCronograma[] = [
    {
      plazo: 'Semanas 1–2',
      titulo: 'Base de Datos y Estructura',
      tec: 'PostgreSQL',
      items: [
        'Tablas de alumnos, apoderados, grados y secciones',
        'Docentes, grado y enlace a cursos/sección',
        'Login para alumnos y profesores'
      ]
    },
    {
      plazo: 'Semanas 3–5',
      titulo: 'Asistencia, SMS y Notas',
      tec: 'Java',
      items: ['Asistencia diaria por aula', 'Envío automático de SMS al apoderado', 'Registro y control de notas']
    },
    {
      plazo: 'Semanas 6–9',
      titulo: 'Archivos y Reportes PDF',
      tec: 'Angular + Nube',
      items: [
        'Subida docente y descarga exclusiva para alumnos',
        'Almacenamiento de archivos en la nube',
        'Exportaciones en PDF'
      ]
    },
    {
      plazo: 'Semanas 10–12',
      titulo: 'Pruebas y Capacitación',
      tec: 'Despliegue',
      items: [
        'Publicación en la nube con HTTPS',
        'Validación con datos reales del colegio',
        'Capacitación práctica a los docentes'
      ]
    }
  ];

  private readonly beneficios: string[] = [
    'Asistencia diaria vinculada a aviso SMS para apoderados',
    'Material de clase: subida docente y descarga exclusiva para alumnos',
    'Base relacional PostgreSQL, backend Java y web Angular + Tailwind CSS',
    'Implementación en 10 a 12 semanas',
    'Alojamiento en la nube con HTTPS y respaldos automáticos',
    'Reportes en PDF listos para imprimir o archivar',
    'Login separado por roles de usuario',
    'Soporte y capacitación práctica a los docentes'
  ];

  // ───────────────────────── Generación ─────────────────────────

  /**
   * Genera y descarga la propuesta en PDF.
   * @param asistencia Opcional: estado actual de la simulación de asistencia de la web
   *                   (por ejemplo `this.asistenciaAula()`), para que el PDF refleje lo que se ve en pantalla.
   */
  async generarPdfPropuesta(asistencia?: FilaAsistenciaPdf[]): Promise<void> {
    const filasAsistencia = asistencia?.length ? asistencia : this.asistenciaDemo;

    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const marginX = 14;
    const contentWidth = pageWidth - marginX * 2;
    const yInicioContenido = 43;
    const limiteInferior = pageHeight - 20;
    let yPos = 0;
    let bannerActual = { titulo: 'Propuesta de Sistema Académico', sub: `${this.autor.colegio} · ${this.autor.ciudad}` };

    // ── Carga de recursos en paralelo (imágenes, logos oficiales e íconos) ──
    const clavesIcono = Object.keys(this.iconosSvg) as ClaveIcono[];
    const clavesArchivo = Object.keys(this.iconosArchivoSvg) as FormatoArchivo[];

    const [imgColegioBase, imgDocentesBase, logosLista, iconosLista, iconosDoradoLista, archivosLista] = await Promise.all([
      this.cargarImagen(this.autor.imagenColegioUrl),
      this.cargarImagen(this.autor.imagenDocentesUrl),
      Promise.all(this.tecnologias.map((t) => this.cargarLogoOficial(t.logoUrl))),
      Promise.all(clavesIcono.map((k) => this.rasterizarSvg(this.svgTrazo(this.iconosSvg[k], '#0B2545'), 160))),
      Promise.all(clavesIcono.map((k) => this.rasterizarSvg(this.svgTrazo(this.iconosSvg[k], '#D99B26'), 160))),
      Promise.all(clavesArchivo.map((k) => this.rasterizarSvg(this.svgRelleno(this.iconosArchivoSvg[k]), 200)))
    ]);

    const logos: Record<string, ImagenPdf | null> = {};
    this.tecnologias.forEach((t, i) => (logos[t.id] = logosLista[i]));
    const iconos = {} as Record<ClaveIcono, ImagenPdf | null>;
    const iconosDorado = {} as Record<ClaveIcono, ImagenPdf | null>;
    clavesIcono.forEach((k, i) => {
      iconos[k] = iconosLista[i];
      iconosDorado[k] = iconosDoradoLista[i];
    });
    const iconosArchivo = {} as Record<FormatoArchivo, ImagenPdf | null>;
    clavesArchivo.forEach((k, i) => (iconosArchivo[k] = archivosLista[i]));

    // Recortes tipo "object-cover" para que las fotos no se deformen
    const imgPortada = imgColegioBase ? this.recortarCover(imgColegioBase, pageWidth / pageHeight, 1400) : null;
    const imgMarcaAgua = imgColegioBase ? this.recortarCover(imgColegioBase, pageWidth / (pageHeight - 48), 1000) : null;
    const imgDocentes = imgDocentesBase ? this.recortarCover(imgDocentesBase, 56 / 38, 800) : null;

    // ── Utilidades de dibujo ──
    const opacidad = (valor: number): unknown =>
      new (doc as unknown as { GState: new (opts: { opacity: number }) => unknown }).GState({ opacity: valor });

    const conOpacidad = (valor: number, dibujar: () => void): void => {
      doc.saveGraphicsState();
      doc.setGState(opacidad(valor) as never);
      dibujar();
      doc.restoreGraphicsState();
    };

    /** Dibuja una imagen centrada dentro de una caja respetando su proporción. */
    const dibujarImagenContenida = (img: ImagenPdf, x: number, y: number, w: number, h: number): void => {
      let dw = w;
      let dh = w / img.ratio;
      if (dh > h) {
        dh = h;
        dw = h * img.ratio;
      }
      doc.addImage(img.dataUrl, img.format, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh, undefined, 'FAST');
    };

    const dibujarChipIcono = (
      icono: ImagenPdf | null,
      x: number,
      y: number,
      lado: number,
      fondo: RGB = this.AZUL_TINTE
    ): void => {
      doc.setFillColor(...fondo);
      doc.roundedRect(x, y, lado, lado, lado * 0.25, lado * 0.25, 'F');
      if (icono) {
        const pad = lado * 0.2;
        dibujarImagenContenida(icono, x + pad, y + pad, lado - pad * 2, lado - pad * 2);
      }
    };

    const dibujarLogoTecnologia = (tec: TecnologiaPropuesta, x: number, y: number, lado: number): void => {
      const logo = logos[tec.id];
      if (logo) {
        dibujarImagenContenida(logo, x, y, lado, lado);
      } else {
        doc.setTextColor(...this.AZUL);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(lado * 1.1);
        doc.text(tec.nombre.slice(0, 3).toUpperCase(), x + lado / 2, y + lado / 2 + lado * 0.15, { align: 'center' });
      }
    };

    const dibujarPastilla = (texto: string, xDerecha: number, y: number, fondo: RGB, color: RGB, tamano = 6.8): void => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(tamano);
      const ancho = doc.getTextWidth(texto) + 5;
      const alto = tamano * 0.55;
      doc.setFillColor(...fondo);
      doc.roundedRect(xDerecha - ancho, y, ancho, alto, alto / 2, alto / 2, 'F');
      doc.setTextColor(...color);
      doc.text(texto, xDerecha - ancho / 2, y + alto * 0.7, { align: 'center' });
    };

    const aplicarFondoPagina = (esCaratula: boolean): void => {
      if (esCaratula) {
        doc.setFillColor(...this.AZUL);
        doc.rect(0, 0, pageWidth, pageHeight, 'F');

        if (imgPortada) {
          conOpacidad(0.25, () =>
            doc.addImage(imgPortada.dataUrl, imgPortada.format, 0, 0, pageWidth, pageHeight, undefined, 'FAST')
          );
        }

        doc.setFillColor(...this.AZUL);
        conOpacidad(0.72, () => doc.rect(0, 0, pageWidth, pageHeight, 'F'));

        doc.setDrawColor(...this.DORADO);
        conOpacidad(0.25, () => {
          doc.setLineWidth(1.1);
          doc.circle(pageWidth - 16, 26, 32, 'S');
        });
        conOpacidad(0.05, () => {
          doc.setFillColor(...this.BLANCO);
          doc.circle(pageWidth - 52, 64, 16, 'F');
        });
      } else {
        doc.setFillColor(...this.BLANCO);
        doc.rect(0, 0, pageWidth, pageHeight, 'F');

        if (imgMarcaAgua) {
          conOpacidad(0.055, () =>
            doc.addImage(imgMarcaAgua.dataUrl, imgMarcaAgua.format, 0, 34, pageWidth, pageHeight - 48, undefined, 'FAST')
          );
        }

        conOpacidad(0.06, () => {
          doc.setFillColor(...this.DORADO);
          doc.circle(pageWidth - 12, pageHeight - 24, 24, 'F');
        });
      }
    };

    const dibujarBannerSuperior = (tituloBanner: string, subtituloBanner: string): void => {
      aplicarFondoPagina(false);

      doc.setFillColor(...this.AZUL);
      doc.rect(0, 0, pageWidth, 32, 'F');

      doc.setFillColor(...this.DORADO);
      doc.rect(0, 32, pageWidth, 2.2, 'F');

      // Isotipo institucional (birrete) a la derecha del banner
      doc.setFillColor(...this.AZUL_MEDIO);
      doc.roundedRect(pageWidth - marginX - 13, 9.5, 13, 13, 3, 3, 'F');
      if (iconosDorado.birrete) {
        dibujarImagenContenida(iconosDorado.birrete, pageWidth - marginX - 10.5, 12, 8, 8);
      }

      doc.setTextColor(...this.DORADO);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.text(`${this.autor.colegio.toUpperCase()} · ${this.autor.ciudad.toUpperCase()}`, marginX, 10.5);

      doc.setTextColor(...this.BLANCO);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(14.5);
      doc.text(tituloBanner, marginX, 19);

      doc.setTextColor(...this.TEXTO_CLARO);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.text(subtituloBanner, marginX, 26.8);

      yPos = yInicioContenido;
    };

    const nuevaPagina = (titulo: string, sub: string): void => {
      bannerActual = { titulo, sub };
      doc.addPage();
      dibujarBannerSuperior(titulo, sub);
    };

    /** Salta de página si el bloque siguiente no entra completo. */
    const asegurarEspacio = (alto: number): void => {
      if (yPos + alto > limiteInferior) {
        doc.addPage();
        dibujarBannerSuperior(bannerActual.titulo, bannerActual.sub);
      }
    };

    const dibujarEncabezadoSeccion = (etiqueta: string, titulo: string, minContenido = 30): void => {
      asegurarEspacio(15 + minContenido);

      doc.setTextColor(...this.DORADO);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.text(etiqueta.toUpperCase(), marginX, yPos);

      yPos += 5;
      doc.setTextColor(...this.AZUL);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13);
      doc.text(titulo, marginX, yPos);

      yPos += 3;
      doc.setDrawColor(...this.BORDE_SUAVE);
      doc.setLineWidth(0.5);
      doc.line(marginX, yPos, pageWidth - marginX, yPos);

      doc.setDrawColor(...this.DORADO);
      doc.setLineWidth(1.2);
      doc.line(marginX, yPos, marginX + 26, yPos);

      yPos += 7;
    };

    const dibujarSubtitulo = (texto: string, nota?: string): void => {
      asegurarEspacio(22);
      doc.setTextColor(...this.AZUL);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.text(texto, marginX, yPos);
      if (nota) {
        dibujarPastilla(nota, pageWidth - marginX, yPos - 3.2, this.AZUL_TINTE, this.AZUL, 6.8);
      }
      yPos += 3;
    };

    const parrafo = (texto: string, tamano = 8.5, color: RGB = this.TEXTO_GRIS, ancho = contentWidth): void => {
      doc.setTextColor(...color);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(tamano);
      const lineas = doc.splitTextToSize(texto, ancho);
      asegurarEspacio(lineas.length * tamano * 0.42 + 2);
      doc.text(lineas, marginX, yPos);
      yPos += lineas.length * tamano * 0.42 + 2;
    };

    const estiloTablaBase = {
      font: 'helvetica' as const,
      fontSize: 8,
      cellPadding: 2.5,
      textColor: this.TEXTO_OSCURO,
      lineColor: this.BORDE_SUAVE,
      lineWidth: 0.25,
      valign: 'middle' as const
    };

    const encabezadoTablaBase = {
      fillColor: this.AZUL,
      textColor: this.BLANCO,
      fontStyle: 'bold' as const,
      fontSize: 8
    };

    const margenTabla = { left: marginX, right: marginX, top: yInicioContenido, bottom: 20 };

    /** Si una tabla continúa en otra página, se dibuja el banner antes. */
    const bannerEnContinuacion = (data: { pageNumber: number }): void => {
      if (data.pageNumber > 1) {
        dibujarBannerSuperior(bannerActual.titulo, bannerActual.sub);
      }
    };

    const posicionTrasTabla = (espacio: number): void => {
      const finalY = (doc as unknown as { lastAutoTable?: { finalY?: number } }).lastAutoTable?.finalY;
      yPos = (finalY ?? yPos) + espacio;
    };

    const dibujarTarjetaAutor = (y: number): void => {
      const alto = 28;
      doc.setFillColor(...this.FONDO_CLARO);
      doc.roundedRect(marginX, y, contentWidth, alto, 3, 3, 'F');

      doc.setFillColor(...this.DORADO);
      doc.rect(marginX, y, 4, alto, 'F');

      doc.setFillColor(...this.AZUL);
      doc.roundedRect(pageWidth - marginX - 18, y + 7, 14, 14, 3, 3, 'F');
      if (iconosDorado.birrete) {
        dibujarImagenContenida(iconosDorado.birrete, pageWidth - marginX - 15, y + 10, 8, 8);
      }

      doc.setTextColor(...this.DORADO);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.8);
      doc.text('PROPUESTA ELABORADA POR', marginX + 10, y + 8);

      doc.setTextColor(...this.AZUL);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11.2);
      doc.text(this.autor.nombre, marginX + 10, y + 16);

      doc.setTextColor(...this.TEXTO_OSCURO);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.8);
      doc.text(
        `${this.autor.profesion} · Colegiado ${this.autor.colegiatura} · ${this.autor.colegio} (${this.autor.ciudad})`,
        marginX + 10,
        y + 23.2
      );
    };

    const numerarPaginas = (): void => {
      const totalPaginas = doc.getNumberOfPages();
      for (let i = 1; i <= totalPaginas; i++) {
        doc.setPage(i);
        const esCaratula = i === 1;

        doc.setDrawColor(...(esCaratula ? this.DORADO : this.BORDE_SUAVE));
        doc.setLineWidth(0.3);
        doc.line(marginX, pageHeight - 14, pageWidth - marginX, pageHeight - 14);

        doc.setTextColor(...(esCaratula ? this.TEXTO_CLARO : this.TEXTO_GRIS));
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.8);
        doc.text(
          `${this.autor.colegio} · ${this.autor.ciudad}  |  ${this.autor.nombre} (${this.autor.profesion} · ${this.autor.colegiatura})`,
          marginX,
          pageHeight - 8.5
        );

        doc.setFont('helvetica', 'bold');
        doc.text(`Página ${i} de ${totalPaginas}`, pageWidth - marginX, pageHeight - 8.5, { align: 'right' });
      }
    };

    // ═════════════════════════ PÁGINA 1 · CARÁTULA ═════════════════════════
    aplicarFondoPagina(true);

    // Isotipo
    doc.setFillColor(...this.AZUL_MEDIO);
    doc.roundedRect(marginX, 14, 13, 13, 3, 3, 'F');
    if (iconosDorado.birrete) {
      dibujarImagenContenida(iconosDorado.birrete, marginX + 2.5, 16.5, 8, 8);
    }
    doc.setTextColor(...this.BLANCO);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text(this.autor.colegio, marginX + 17, 20);
    doc.setTextColor(...this.DORADO);
    doc.setFontSize(7.5);
    doc.text(this.autor.ciudad.toUpperCase(), marginX + 17, 24.5);

    let yC = 42;

    doc.setTextColor(...this.DORADO);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.text(`PROPUESTA DE SISTEMA ACADÉMICO · ${this.autor.ciudad.toUpperCase()}`, marginX, yC);

    yC += 15;
    doc.setTextColor(...this.BLANCO);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(28);
    doc.text(this.autor.colegio, marginX, yC);

    yC += 11;
    doc.setFontSize(17);
    doc.setTextColor(232, 238, 246);
    const subtituloPortada = doc.splitTextToSize('Gestión escolar clara y ordenada para cada docente', contentWidth);
    doc.text(subtituloPortada, marginX, yC);
    yC += (subtituloPortada.length - 1) * 7;

    yC += 5.5;
    doc.setDrawColor(...this.DORADO);
    doc.setLineWidth(1.5);
    doc.line(marginX, yC, marginX + 48, yC);

    yC += 11;
    doc.setTextColor(...this.TEXTO_CLARO);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10.5);
    const introLimpia = doc.splitTextToSize(
      'Cada profesor ve su grado, cursos y secciones asignados, pasa asistencia con aviso SMS automático al apoderado, registra notas, exporta reportes en PDF y sube guías de clase que los alumnos solo pueden descargar.',
      contentWidth
    );
    doc.text(introLimpia, marginX, yC);
    yC += introLimpia.length * 5.2 + 10;

    // Cifras del hero (Módulos · Implementación · Stack)
    const cifras = [
      { etiqueta: 'MÓDULOS', valor: '10' },
      { etiqueta: 'IMPLEMENTACIÓN', valor: '10–12 sem' },
      { etiqueta: 'PERFILES', valor: 'Docente · Alumno' }
    ];
    const anchoCifra = (contentWidth - 8) / 3;
    cifras.forEach((c, i) => {
      const x = marginX + i * (anchoCifra + 4);
      doc.setFillColor(...this.BLANCO);
      conOpacidad(0.08, () => doc.roundedRect(x, yC, anchoCifra, 17, 2.5, 2.5, 'F'));
      doc.setTextColor(...this.TEXTO_CLARO);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7);
      doc.text(c.etiqueta, x + 4, yC + 6);
      doc.setTextColor(...(i === 0 ? this.DORADO : this.BLANCO));
      doc.setFontSize(i === 2 ? 10.5 : 14);
      doc.text(c.valor, x + 4, yC + 13.2);
    });
    yC += 17 + 11;

    const datosClave = [
      { etiqueta: 'ALCANCE', valor: '10 funciones principales para docentes, alumnos y gestión escolar' },
      { etiqueta: 'TIEMPO ESTIMADO', valor: '10 a 12 semanas de implementación en la nube' },
      { etiqueta: 'COMUNICACIÓN Y ACTAS', valor: 'Aviso SMS automático al apoderado y exportación directa en PDF' },
      { etiqueta: 'MATERIAL DE CLASE', valor: 'Subida por el docente y descarga exclusiva para el alumno' }
    ];

    datosClave.forEach((item, idx) => {
      if (idx > 0) {
        doc.setDrawColor(255, 255, 255);
        conOpacidad(0.14, () => {
          doc.setLineWidth(0.3);
          doc.line(marginX, yC - 4.5, pageWidth - marginX, yC - 4.5);
        });
      }

      doc.setTextColor(...this.DORADO);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.text(item.etiqueta, marginX, yC + 1.5);

      doc.setTextColor(...this.BLANCO);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      const lineasVal = doc.splitTextToSize(item.valor, contentWidth - 46);
      doc.text(lineasVal, marginX + 46, yC + 2);

      yC += lineasVal.length * 5 + 7;
    });

    // Stack tecnológico con logos oficiales
    yC += 2;
    doc.setTextColor(...this.DORADO);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.text('STACK TECNOLÓGICO', marginX, yC);
    yC += 3.5;

    const anchoChip = (contentWidth - 3 * 4) / 4;
    this.tecnologias.forEach((t, i) => {
      const x = marginX + i * (anchoChip + 4);
      doc.setFillColor(...this.BLANCO);
      doc.roundedRect(x, yC, anchoChip, 14, 2.5, 2.5, 'F');
      dibujarLogoTecnologia(t, x + 3, yC + 3, 8);
      doc.setTextColor(...this.AZUL);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.text(t.nombre, x + 13.5, yC + 6.4);
      doc.setTextColor(...this.TEXTO_GRIS);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.2);
      doc.text(t.capa, x + 13.5, yC + 10.4);
    });

    const yAutorPortada = pageHeight - 40;
    doc.setDrawColor(...this.DORADO);
    doc.setLineWidth(0.8);
    doc.line(marginX, yAutorPortada - 5, marginX + 36, yAutorPortada - 5);

    doc.setTextColor(...this.DORADO);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.text('ELABORADO POR', marginX, yAutorPortada + 2);

    doc.setTextColor(...this.BLANCO);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text(this.autor.nombre, marginX, yAutorPortada + 9);

    doc.setTextColor(...this.TEXTO_CLARO);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.text(`${this.autor.profesion} · Colegiado ${this.autor.colegiatura}`, marginX, yAutorPortada + 15.5);

    // ═════════════════════════ PÁGINA 2 · PILARES, FLUJO Y VISTA DOCENTE ═════════════════════════
    nuevaPagina('Flujo Docente y Vista Previa', 'Pilares del sistema, qué hace el profesor y cómo se ve su panel');

    dibujarEncabezadoSeccion('Beneficios Directos', 'Los 4 Pilares del Sistema', 36);

    const anchoPilar = (contentWidth - 3 * 4) / 4;
    const altoPilar = 37;
    this.pilares.forEach((p, i) => {
      const x = marginX + i * (anchoPilar + 4);
      doc.setFillColor(...this.BLANCO);
      doc.setDrawColor(...this.BORDE_SUAVE);
      doc.setLineWidth(0.35);
      doc.roundedRect(x, yPos, anchoPilar, altoPilar, 2.5, 2.5, 'FD');
      doc.setFillColor(...this.DORADO);
      doc.rect(x + 4, yPos, 14, 1.1, 'F');

      dibujarChipIcono(iconos[p.icono], x + 4, yPos + 5, 10);

      doc.setTextColor(...this.AZUL);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.6);
      const lineasTit = doc.splitTextToSize(p.titulo, anchoPilar - 8);
      doc.text(lineasTit, x + 4, yPos + 20);

      doc.setTextColor(...this.TEXTO_GRIS);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);
      const lineasSub = doc.splitTextToSize(p.subtitulo, anchoPilar - 8);
      doc.text(lineasSub, x + 4, yPos + 20 + lineasTit.length * 3.7 + 0.8);
    });
    yPos += altoPilar + 9;

    dibujarEncabezadoSeccion('Claridad en Cada Paso', 'Qué Hace el Profesor y Qué Ve el Alumno', 55);
    parrafo(
      'El sistema separa los permisos de forma natural: el docente gestiona su aula y el alumno accede a su información y a los archivos de su clase solo para descargar.',
      8.5,
      this.TEXTO_GRIS
    );
    yPos += 2;

    const anchoBloque = imgDocentes ? contentWidth - 64 : contentWidth;
    const puntosFlujo: { titulo: string; desc: string; icono: ClaveIcono }[] = [
      {
        titulo: 'Asistencia con aviso automático por SMS',
        desc: 'Ante una tardanza o falta, el apoderado recibe un SMS en su celular registrado sin depender de avisos manuales.',
        icono: 'sms'
      },
      {
        titulo: 'Notas por curso, grado y sección + PDF',
        desc: 'Registra calificaciones por evaluación, calcula promedios y exporta actas o listas en PDF.',
        icono: 'editar'
      },
      {
        titulo: 'Materiales de clase de solo descarga',
        desc: 'El docente sube sus guías o presentaciones según su clase; el alumno solo puede descargarlas.',
        icono: 'descarga'
      },
      {
        titulo: 'Grado del docente y enlace a cursos/sección',
        desc: 'Cada docente ve únicamente lo asignado a su cargo: grado, cursos y secciones.',
        icono: 'usuario'
      }
    ];

    const yInicioFlujo = yPos;
    let yFlujo = yPos;
    puntosFlujo.forEach((pf) => {
      dibujarChipIcono(iconos[pf.icono], marginX, yFlujo, 8);

      doc.setTextColor(...this.AZUL);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.2);
      doc.text(pf.titulo, marginX + 11, yFlujo + 3.4);

      doc.setTextColor(...this.TEXTO_GRIS);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.2);
      const lineasPf = doc.splitTextToSize(pf.desc, anchoBloque - 13);
      doc.text(lineasPf, marginX + 11, yFlujo + 7.8);

      yFlujo += 7.8 + lineasPf.length * 3.8 + 3.2;
    });

    if (imgDocentes) {
      const xImg = pageWidth - marginX - 56;
      const yImg = yInicioFlujo;
      doc.setFillColor(...this.FONDO_CLARO);
      doc.roundedRect(xImg - 2, yImg - 2, 60, 53, 3, 3, 'F');
      doc.addImage(imgDocentes.dataUrl, imgDocentes.format, xImg, yImg, 56, 38, undefined, 'FAST');

      // Sello "100%" como en la web
      doc.setFillColor(...this.AZUL);
      doc.roundedRect(xImg + 2, yImg + 2, 15, 7, 1.5, 1.5, 'F');
      doc.setTextColor(...this.DORADO);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.text('100%', xImg + 9.5, yImg + 6.8, { align: 'center' });

      doc.setTextColor(...this.AZUL);
      doc.setFontSize(7.5);
      doc.text('Pensado para la rutina del docente', xImg + 28, yImg + 43.5, { align: 'center' });
      doc.setTextColor(...this.TEXTO_GRIS);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.8);
      doc.text('Portal por grado, curso y sección', xImg + 28, yImg + 48, { align: 'center' });
    }

    yPos = Math.max(yFlujo, imgDocentes ? yInicioFlujo + 55 : yFlujo) + 4;

    // Vista previa docente (simulación de la web)
    dibujarEncabezadoSeccion(
      `Vista Previa Docente · ${this.cargaDocente.docente} · ${this.cargaDocente.aula}`,
      'Así Trabaja el Profesor en la Plataforma',
      40
    );

    dibujarSubtitulo('Asistencia del aula', 'SMS automático al apoderado');
    autoTable(doc, {
      startY: yPos,
      head: [['Alumno', 'Apoderado', 'Celular', 'Estado', 'Notificación']],
      body: filasAsistencia.map((f) => [
        f.alumno,
        f.apoderado,
        f.celular,
        f.estado,
        f.estado === 'Presente' ? 'Sin SMS' : `SMS enviado a ${f.apoderado}`
      ]),
      theme: 'grid',
      margin: margenTabla,
      styles: estiloTablaBase,
      headStyles: encabezadoTablaBase,
      alternateRowStyles: { fillColor: this.FONDO_CLARO },
      columnStyles: {
        0: { cellWidth: 42, fontStyle: 'bold' },
        1: { cellWidth: 34 },
        2: { cellWidth: 24, halign: 'center' },
        3: { cellWidth: 22, halign: 'center', fontStyle: 'bold' },
        4: { cellWidth: contentWidth - 122, fontStyle: 'bold', textColor: this.AZUL }
      },
      willDrawPage: bannerEnContinuacion,
      didParseCell: (data) => {
        if (data.section !== 'body') return;
        const estado = String(data.row.raw && (data.row.raw as string[])[3]);
        if (data.column.index === 3) {
          if (estado === 'Presente') {
            data.cell.styles.fillColor = this.AZUL;
            data.cell.styles.textColor = this.BLANCO;
          } else if (estado === 'Tardanza') {
            data.cell.styles.fillColor = this.DORADO;
            data.cell.styles.textColor = this.AZUL;
          } else {
            data.cell.styles.fillColor = this.AZUL;
            data.cell.styles.textColor = this.DORADO;
          }
        }
        if (data.column.index === 4 && estado === 'Presente') {
          data.cell.styles.textColor = this.TEXTO_GRIS;
          data.cell.styles.fontStyle = 'normal';
        }
      }
    });
    posicionTrasTabla(8);

    dibujarSubtitulo('Control de notas', 'Exportable a PDF');
    autoTable(doc, {
      startY: yPos,
      head: [['Alumno', 'Eval. 1', 'Eval. 2', 'Promedio']],
      body: this.notasDemo.map((n) => [n.alumno, String(n.eval1), String(n.eval2), ((n.eval1 + n.eval2) / 2).toFixed(1)]),
      theme: 'grid',
      margin: margenTabla,
      styles: estiloTablaBase,
      headStyles: encabezadoTablaBase,
      alternateRowStyles: { fillColor: this.FONDO_CLARO },
      columnStyles: {
        0: { cellWidth: contentWidth - 90, fontStyle: 'bold' },
        1: { cellWidth: 30, halign: 'center' },
        2: { cellWidth: 30, halign: 'center' },
        3: { cellWidth: 30, halign: 'center', fontStyle: 'bold', textColor: this.AZUL }
      },
      willDrawPage: bannerEnContinuacion
    });
    posicionTrasTabla(8);

    dibujarSubtitulo('Grado, cursos y sección del docente');
    yPos += 2;
    asegurarEspacio(18);
    const cajasCarga = [
      { etiqueta: 'GRADO ASIGNADO', valor: this.cargaDocente.grado, borde: this.AZUL },
      { etiqueta: 'CURSOS ENLAZADOS', valor: this.cargaDocente.cursos, borde: this.DORADO },
      { etiqueta: 'SECCIONES ENLAZADAS', valor: this.cargaDocente.secciones, borde: this.AZUL }
    ];
    const anchoCaja = (contentWidth - 8) / 3;
    cajasCarga.forEach((c, i) => {
      const x = marginX + i * (anchoCaja + 4);
      doc.setFillColor(...this.FONDO_CLARO);
      doc.rect(x, yPos, anchoCaja, 15, 'F');
      doc.setFillColor(...c.borde);
      doc.rect(x, yPos, 1.6, 15, 'F');
      doc.setTextColor(...this.TEXTO_GRIS);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6.8);
      doc.text(c.etiqueta, x + 5, yPos + 5.5);
      doc.setTextColor(...this.AZUL);
      doc.setFontSize(9);
      doc.text(doc.splitTextToSize(c.valor, anchoCaja - 8)[0], x + 5, yPos + 11.2);
    });
    yPos += 15 + 6;

    // ═════════════════════════ PÁGINA 3 · ALCANCE Y MATERIAL DE CLASE ═════════════════════════
    nuevaPagina('Alcance y Material de Clase', 'Los 10 módulos incluidos y los archivos de solo descarga');

    dibujarEncabezadoSeccion('Alcance Completo', 'Los 10 Puntos Incluidos en la Plataforma', 40);

    const conteo = (g: FuncionPropuesta['grupo']): number => this.funciones.filter((f) => f.grupo === g).length;
    parrafo(
      `Distribución por perfil: ${conteo('docente')} funciones para docentes, ${conteo('alumno')} para alumnos y apoderados, y ${conteo('administracion')} de estructura escolar y reportes PDF.`,
      8.3,
      this.TEXTO_GRIS
    );
    yPos += 1;

    autoTable(doc, {
      startY: yPos,
      head: [['#', 'Función', 'Descripción para el uso diario', 'Perfil', 'Etiqueta']],
      body: this.funciones.map((f) => [f.num, f.titulo, f.desc, this.nombreGrupo[f.grupo], f.rol]),
      theme: 'grid',
      margin: margenTabla,
      styles: { ...estiloTablaBase, fontSize: 8.1, cellPadding: 2.5 },
      headStyles: { ...encabezadoTablaBase, fontSize: 8.1 },
      alternateRowStyles: { fillColor: this.FONDO_CLARO },
      columnStyles: {
        0: { cellWidth: 9, halign: 'center', fontStyle: 'bold', textColor: this.DORADO },
        1: { cellWidth: 46, fontStyle: 'bold', textColor: this.AZUL },
        2: { cellWidth: contentWidth - 105 },
        3: { cellWidth: 21, halign: 'center', fontSize: 7.3 },
        4: { cellWidth: 29, halign: 'center', fontSize: 7.3, fontStyle: 'bold', textColor: this.AZUL }
      },
      willDrawPage: bannerEnContinuacion,
      didParseCell: (data) => {
        if (data.section === 'body' && data.column.index === 0) {
          data.cell.styles.fillColor = this.AZUL;
        }
      }
    });
    posicionTrasTabla(9);

    dibujarEncabezadoSeccion('Material de Clase · Solo Descarga', 'Archivos que Suben los Docentes y Descargan los Alumnos', 60);
    parrafo('Cada docente publica en su clase; el alumno solo visualiza el botón de descarga.', 8.5, this.TEXTO_GRIS);
    yPos += 2;

    // Leyenda de formatos con sus íconos
    asegurarEspacio(16);
    const anchoFormato = contentWidth / this.formatosLeyenda.length;
    this.formatosLeyenda.forEach((f, i) => {
      const x = marginX + i * anchoFormato;
      const icono = iconosArchivo[f.clave];
      if (icono) {
        dibujarImagenContenida(icono, x, yPos, 10, 10);
      }
      doc.setTextColor(...this.TEXTO_OSCURO);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.text(f.nombre, x + 12, yPos + 4.3);
      doc.setTextColor(...this.TEXTO_GRIS);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);
      doc.text(f.desc, x + 12, yPos + 8.3);
    });
    yPos += 15;

    autoTable(doc, {
      startY: yPos,
      head: [['Archivo de Ejemplo', 'Formato', 'Curso', 'Aula', 'Tamaño', 'Permiso']],
      body: this.archivosEjemplo.map((a) => [
        a.nombre,
        this.etiquetaFormato[a.formato],
        a.curso,
        a.aula,
        a.peso,
        'Descargar (Alumno)'
      ]),
      theme: 'grid',
      margin: margenTabla,
      styles: estiloTablaBase,
      headStyles: encabezadoTablaBase,
      alternateRowStyles: { fillColor: this.FONDO_CLARO },
      columnStyles: {
        0: { cellWidth: 66, fontStyle: 'bold', cellPadding: { top: 2.8, bottom: 2.8, left: 10, right: 2.5 } },
        1: { cellWidth: 16, halign: 'center', fontStyle: 'bold', textColor: this.AZUL },
        2: { cellWidth: 26 },
        3: { cellWidth: 20, halign: 'center' },
        4: { cellWidth: 18, halign: 'right' },
        5: { cellWidth: contentWidth - 146, halign: 'center', fontStyle: 'bold', textColor: this.AZUL }
      },
      willDrawPage: bannerEnContinuacion,
      didDrawCell: (data) => {
        if (data.section !== 'body' || data.column.index !== 0) return;
        const archivo = this.archivosEjemplo[data.row.index];
        const icono = archivo ? iconosArchivo[archivo.formato] : null;
        if (icono) {
          const lado = 6;
          dibujarImagenContenida(icono, data.cell.x + 2.2, data.cell.y + (data.cell.height - lado) / 2, lado, lado);
        }
      }
    });
    posicionTrasTabla(6);

    // ═════════════════════════ PÁGINA 4 · TECNOLOGÍAS Y NUBE ═════════════════════════
    nuevaPagina('Tecnologías y Nube', 'Herramientas oficiales del sistema e infraestructura cloud');

    dibujarEncabezadoSeccion('Tecnologías de Desarrollo', 'Qué Resuelve Cada Tecnología en el Colegio', 100);

    const anchoTec = (contentWidth - 6) / 2;
    const altoTec = 47;

    this.tecnologias.forEach((t, idx) => {
      const col = idx % 2;
      const fila = Math.floor(idx / 2);
      const xT = marginX + col * (anchoTec + 6);
      const yT = yPos + fila * (altoTec + 6);

      doc.setFillColor(...this.BLANCO);
      doc.setDrawColor(...this.BORDE_SUAVE);
      doc.setLineWidth(0.35);
      doc.roundedRect(xT, yT, anchoTec, altoTec, 2.5, 2.5, 'FD');

      doc.setFillColor(...this.DORADO);
      doc.rect(xT + 4, yT, 18, 1.1, 'F');

      // Logo oficial
      doc.setFillColor(...this.FONDO_CLARO);
      doc.roundedRect(xT + 4, yT + 5, 15, 15, 3, 3, 'F');
      dibujarLogoTecnologia(t, xT + 6.5, yT + 7.5, 10);

      doc.setTextColor(...this.AZUL);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10.5);
      doc.text(t.nombre, xT + 23, yT + 11);

      doc.setTextColor(...this.TEXTO_GRIS);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.text(t.rol, xT + 23, yT + 16);

      dibujarPastilla(t.capa, xT + anchoTec - 4, yT + 5, this.DORADO_TINTE, this.DORADO_OSCURO, 6.6);

      doc.setTextColor(...this.TEXTO_OSCURO);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.8);
      const lineasDesc = doc.splitTextToSize(t.desc, anchoTec - 8);
      doc.text(lineasDesc, xT + 4, yT + 26);

      doc.setFillColor(...this.AZUL);
      doc.rect(xT + 4, yT + altoTec - 10, 1.1, 7, 'F');
      doc.setTextColor(...this.TEXTO_GRIS);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6);
      doc.text('APORTE CLAVE AL SISTEMA', xT + 7.5, yT + altoTec - 7.4);
      doc.setTextColor(...this.AZUL);
      doc.setFontSize(7.4);
      doc.text(doc.splitTextToSize(t.aporte, anchoTec - 12)[0], xT + 7.5, yT + altoTec - 3.8);
    });

    yPos += 2 * altoTec + 6 + 10;

    dibujarEncabezadoSeccion('Alojamiento en la Nube', 'Infraestructura Web, Base de Datos y Descargas', 22);

    this.bloquesNube.forEach((b) => {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      const lineasB = doc.splitTextToSize(b.desc, contentWidth - 26);
      const altoB = 12 + lineasB.length * 3.6 + 2;
      asegurarEspacio(altoB + 3);

      doc.setFillColor(...this.FONDO_CLARO);
      doc.roundedRect(marginX, yPos, contentWidth, altoB, 2, 2, 'F');

      doc.setFillColor(...this.AZUL);
      doc.rect(marginX, yPos, 3.5, altoB, 'F');

      dibujarChipIcono(iconos[b.icono], marginX + 7, yPos + 3.5, 9, this.BLANCO);

      doc.setTextColor(...this.AZUL);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.text(b.titulo, marginX + 19, yPos + 6.8);

      dibujarPastilla(b.etiqueta, pageWidth - marginX - 4, yPos + 3.6, this.DORADO_TINTE, this.DORADO_OSCURO, 6.8);

      doc.setTextColor(...this.TEXTO_GRIS);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.text(lineasB, marginX + 19, yPos + 11.6);

      yPos += altoB + 3;
    });

    // ═════════════════════════ PÁGINA 5 · CRONOGRAMA Y CIERRE ═════════════════════════
    nuevaPagina('Cronograma y Beneficios', 'Plan de 10 a 12 semanas y cierre de la propuesta');

    dibujarEncabezadoSeccion('Tiempo de Implementación', 'Cronograma Estimado: 10 a 12 Semanas', 40);

    // Línea de tiempo visual
    asegurarEspacio(20);
    const anchoEtapa = contentWidth / this.etapas.length;
    doc.setDrawColor(...this.BORDE_SUAVE);
    doc.setLineWidth(0.8);
    doc.line(marginX + anchoEtapa / 2, yPos + 4, marginX + contentWidth - anchoEtapa / 2, yPos + 4);
    this.etapas.forEach((e, i) => {
      const cx = marginX + anchoEtapa * i + anchoEtapa / 2;
      doc.setFillColor(...this.AZUL);
      doc.circle(cx, yPos + 4, 3.6, 'F');
      doc.setTextColor(...this.DORADO);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.text(String(i + 1), cx, yPos + 5.3, { align: 'center' });
      doc.setTextColor(...this.AZUL);
      doc.setFontSize(7.6);
      doc.text(e.plazo, cx, yPos + 12.5, { align: 'center' });
      doc.setTextColor(...this.TEXTO_GRIS);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.8);
      doc.text(e.tec, cx, yPos + 16.3, { align: 'center' });
    });
    yPos += 22;

    autoTable(doc, {
      startY: yPos,
      head: [['Plazo', 'Etapa', 'Tecnología', 'Entregables']],
      body: this.etapas.map((e) => [e.plazo, e.titulo, e.tec, e.items.map((i) => `• ${i}`).join('\n')]),
      theme: 'grid',
      margin: margenTabla,
      styles: { ...estiloTablaBase, valign: 'top' },
      headStyles: encabezadoTablaBase,
      alternateRowStyles: { fillColor: this.FONDO_CLARO },
      columnStyles: {
        0: { cellWidth: 24, fontStyle: 'bold', textColor: this.AZUL },
        1: { cellWidth: 42, fontStyle: 'bold', textColor: this.AZUL },
        2: { cellWidth: 28, halign: 'center', fontStyle: 'bold' },
        3: { cellWidth: contentWidth - 94 }
      },
      willDrawPage: bannerEnContinuacion
    });
    posicionTrasTabla(9);

    dibujarEncabezadoSeccion('Resumen Final', 'Beneficios Clave para la Institución', 30);

    const mitad = Math.ceil(this.beneficios.length / 2);
    const colIzq = this.beneficios.slice(0, mitad);
    const colDer = this.beneficios.slice(mitad);
    const anchoCol = (contentWidth - 8) / 2;

    for (let i = 0; i < mitad; i++) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.2);
      const lIzq = colIzq[i] ? doc.splitTextToSize(colIzq[i], anchoCol - 8) : [];
      const lDer = colDer[i] ? doc.splitTextToSize(colDer[i], anchoCol - 8) : [];
      const altoFila = Math.max(lIzq.length, lDer.length, 1) * 3.6 + 4;
      asegurarEspacio(altoFila);

      const dibujarItem = (lineas: string[], x: number): void => {
        if (!lineas.length) return;
        doc.setFillColor(...this.DORADO);
        doc.circle(x + 2.2, yPos - 1, 1.2, 'F');
        doc.setTextColor(...this.TEXTO_OSCURO);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.2);
        doc.text(lineas, x + 6.5, yPos);
      };

      dibujarItem(lIzq, marginX);
      dibujarItem(lDer, marginX + anchoCol + 8);
      yPos += altoFila;
    }

    yPos += 4;
    asegurarEspacio(32);
    dibujarTarjetaAutor(yPos);

    numerarPaginas();
    doc.save('Propuesta_Sistema_Academico_Eliseo.pdf');
  }

  // ───────────────────────── Carga y rasterizado de recursos ─────────────────────────

  private svgTrazo(contenido: string, color: string): string {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${contenido}</svg>`;
  }

  private svgRelleno(contenido: string): string {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" fill="none">${contenido}</svg>`;
  }

  /** Descarga el logo oficial (SVG de devicon) y lo convierte a PNG para jsPDF. */
  private async cargarLogoOficial(url: string): Promise<ImagenPdf | null> {
    try {
      const respuesta = await fetch(url);
      if (!respuesta.ok) return null;
      const tipo = respuesta.headers.get('content-type') ?? '';
      if (tipo.includes('svg') || url.toLowerCase().endsWith('.svg')) {
        return await this.rasterizarSvg(await respuesta.text(), 320);
      }
      const img = await this.blobAImagen(await respuesta.blob());
      return img ? this.recortarCover(img, img.naturalWidth / img.naturalHeight, 320, 'PNG') : null;
    } catch {
      return null;
    }
  }

  /**
   * jsPDF no acepta SVG: se dibuja el SVG en un canvas y se exporta como PNG con transparencia.
   * Se fijan width/height a partir del viewBox para que Firefox/Safari lo rendericen bien.
   */
  private async rasterizarSvg(svgTexto: string, ladoPx = 256): Promise<ImagenPdf | null> {
    if (typeof document === 'undefined') return null;
    try {
      const xml = new DOMParser().parseFromString(svgTexto, 'image/svg+xml');
      const svg = xml.documentElement;
      if (!svg || svg.nodeName.toLowerCase() !== 'svg' || xml.getElementsByTagName('parsererror').length) {
        return null;
      }
      if (!svg.getAttribute('xmlns')) {
        svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
      }

      let anchoBase = parseFloat(svg.getAttribute('width') ?? '');
      let altoBase = parseFloat(svg.getAttribute('height') ?? '');
      const viewBox = (svg.getAttribute('viewBox') ?? '')
        .trim()
        .split(/[\s,]+/)
        .map(Number);

      if (viewBox.length === 4 && viewBox.every((n) => !isNaN(n)) && viewBox[2] > 0 && viewBox[3] > 0) {
        anchoBase = viewBox[2];
        altoBase = viewBox[3];
      } else {
        if (!(anchoBase > 0) || !(altoBase > 0)) {
          anchoBase = 100;
          altoBase = 100;
        }
        svg.setAttribute('viewBox', `0 0 ${anchoBase} ${altoBase}`);
      }

      const ratio = anchoBase / altoBase;
      const anchoPx = ratio >= 1 ? ladoPx : Math.round(ladoPx * ratio);
      const altoPx = ratio >= 1 ? Math.round(ladoPx / ratio) : ladoPx;
      svg.setAttribute('width', String(anchoPx));
      svg.setAttribute('height', String(altoPx));

      const serializado = new XMLSerializer().serializeToString(svg);
      const src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(serializado);

      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const i = new Image();
        i.onload = () => resolve(i);
        i.onerror = reject;
        i.src = src;
      });

      const canvas = document.createElement('canvas');
      canvas.width = anchoPx;
      canvas.height = altoPx;
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;
      ctx.drawImage(img, 0, 0, anchoPx, altoPx);

      return { dataUrl: canvas.toDataURL('image/png'), format: 'PNG', ratio };
    } catch {
      return null;
    }
  }

  /** Descarga una imagen remota y la deja lista como HTMLImageElement (sin "ensuciar" el canvas). */
  private async cargarImagen(url: string): Promise<HTMLImageElement | null> {
    if (typeof document === 'undefined') return null;
    try {
      const respuesta = await fetch(url);
      if (!respuesta.ok) return null;
      return await this.blobAImagen(await respuesta.blob());
    } catch {
      return null;
    }
  }

  private blobAImagen(blob: Blob): Promise<HTMLImageElement | null> {
    return new Promise((resolve) => {
      const urlObjeto = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(urlObjeto);
        resolve(img.naturalWidth > 0 ? img : null);
      };
      img.onerror = () => {
        URL.revokeObjectURL(urlObjeto);
        resolve(null);
      };
      img.src = urlObjeto;
    });
  }

  /**
   * Recorta la imagen al ratio destino (como object-fit: cover) y la reexporta.
   * También normaliza formatos que jsPDF no soporta (WEBP, AVIF, etc.).
   */
  private recortarCover(
    img: HTMLImageElement,
    ratioDestino: number,
    anchoMaxPx: number,
    formato: 'JPEG' | 'PNG' = 'JPEG'
  ): ImagenPdf | null {
    try {
      const ratioOrigen = img.naturalWidth / img.naturalHeight;
      let sx = 0;
      let sy = 0;
      let sw = img.naturalWidth;
      let sh = img.naturalHeight;

      if (ratioOrigen > ratioDestino) {
        sw = img.naturalHeight * ratioDestino;
        sx = (img.naturalWidth - sw) / 2;
      } else {
        sh = img.naturalWidth / ratioDestino;
        sy = (img.naturalHeight - sh) / 2;
      }

      const anchoPx = Math.min(anchoMaxPx, Math.max(1, Math.round(sw * 2)));
      const altoPx = Math.max(1, Math.round(anchoPx / ratioDestino));

      const canvas = document.createElement('canvas');
      canvas.width = anchoPx;
      canvas.height = altoPx;
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, anchoPx, altoPx);

      return {
        dataUrl: formato === 'PNG' ? canvas.toDataURL('image/png') : canvas.toDataURL('image/jpeg', 0.9),
        format: formato,
        ratio: ratioDestino
      };
    } catch {
      return null;
    }
  }
}