import { Injectable } from '@angular/core';
import jsPDF from 'jspdf';

@Injectable({
  providedIn: 'root'
})
export class PdfGeneratorService {

  generarPdfPropuesta() {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    let yPosition = 20;

    const agregarEncabezado = () => {
      doc.setFillColor(11, 37, 69);
      doc.rect(0, 0, pageWidth, 40, 'F');

      doc.setTextColor(217, 155, 38);
      doc.setFontSize(24);
      doc.setFont('Helvetica', 'bold');
      doc.text('PROPUESTA DE SISTEMA ACADÉMICO', pageWidth / 2, 15, { align: 'center' });

      doc.setTextColor(255, 255, 255);
      doc.setFontSize(14);
      doc.text('Colegio Eliseo · Trujillo', pageWidth / 2, 28, { align: 'center' });

      yPosition = 50;
    };

    const agregarPie = (numeroPage: number) => {
      doc.setTextColor(100, 100, 100);
      doc.setFontSize(8);
      doc.text(
        `Propuesta realizada por: Edwin Alexander Seclen Yupanqui | CIP: 401804 | Página ${numeroPage}`,
        pageWidth / 2,
        pageHeight - 10,
        { align: 'center' }
      );
    };

    const agregarTexto = (texto: string, fontSize: number, isBold: boolean = false) => {
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(fontSize);
      doc.setFont('Helvetica', isBold ? 'bold' : 'normal');

      const lineas = doc.splitTextToSize(texto, pageWidth - 20);
      const alturaTexto = lineas.length * (fontSize / 2.5);

      if (yPosition + alturaTexto > pageHeight - 20) {
        doc.addPage();
        yPosition = 15;
        agregarEncabezado();
      }

      doc.text(lineas, 10, yPosition);
      yPosition += alturaTexto + 5;
    };

    const agregarSubtitulo = (tituloSubseccion: string) => {
      doc.setTextColor(11, 37, 69);
      doc.setFontSize(12);
      doc.setFont('Helvetica', 'bold');

      if (yPosition > pageHeight - 30) {
        doc.addPage();
        yPosition = 15;
        agregarEncabezado();
      }

      doc.text(tituloSubseccion, 10, yPosition);
      yPosition += 8;
      doc.setDrawColor(217, 155, 38);
      doc.line(10, yPosition - 2, pageWidth - 10, yPosition - 2);
      yPosition += 3;
    };

    // Portada
    agregarEncabezado();
    yPosition = 60;

    doc.setTextColor(11, 37, 69);
    doc.setFontSize(16);
    doc.setFont('Helvetica', 'bold');
    doc.text('Gestión escolar clara y ordenada', pageWidth / 2, yPosition, { align: 'center' });
    yPosition += 12;

    doc.setTextColor(100, 100, 100);
    doc.setFontSize(10);
    doc.setFont('Helvetica', 'normal');
    const descripcion = doc.splitTextToSize(
      'Cada profesor ve su grado, cursos y secciones asignados, pasa asistencia con aviso SMS automático al apoderado, registra notas, exporta reportes en PDF y sube guías de clase que los alumnos solo pueden descargar.',
      pageWidth - 30
    );
    doc.text(descripcion, pageWidth / 2, yPosition, { align: 'center' });
    yPosition += 50;

    // Información del autor
    doc.setFillColor(244, 246, 249);
    doc.rect(10, yPosition, pageWidth - 20, 30, 'F');
    doc.setTextColor(11, 37, 69);
    doc.setFontSize(10);
    doc.setFont('Helvetica', 'bold');
    doc.text('Propuesta elaborada por:', 15, yPosition + 8);

    doc.setFontSize(11);
    doc.setFont('Helvetica', 'bold');
    doc.text('Edwin Alexander Seclen Yupanqui', 15, yPosition + 16);

    doc.setFontSize(9);
    doc.setFont('Helvetica', 'normal');
    doc.text('Colegiado CIP N° 401804', 15, yPosition + 24);

    agregarPie(1);

    // Página 2: Los 10 Puntos
    doc.addPage();
    yPosition = 15;
    agregarEncabezado();

    agregarSubtitulo('Los 10 Puntos Incluidos en la Plataforma');

    const funciones = [
      { num: '01', titulo: 'CRUD de Alumnos con su Apoderado', desc: 'Permite consultar y actualizar los datos del alumno junto al celular de su apoderado.' },
      { num: '02', titulo: 'Asistencia con Notificación SMS al Apoderado', desc: 'El profesor toma lista en clase y el apoderado recibe un SMS si hay falta o tardanza.' },
      { num: '03', titulo: 'Ingreso y Control de Notas', desc: 'Calificación ordenada por curso, grado y sección con cálculo limpio de promedios.' },
      { num: '04', titulo: 'Login para Alumnos y Profesores', desc: 'Cada usuario entra con su cuenta: el profesor ve sus clases y el alumno solo su información.' },
      { num: '05', titulo: 'CRUD de Cursos, Grado y Sección', desc: 'Mantiene ordenadas las aulas, grados y materias dictadas durante todo el año escolar.' }
    ];

    funciones.forEach((f) => {
      doc.setTextColor(11, 37, 69);
      doc.setFontSize(10);
      doc.setFont('Helvetica', 'bold');

      if (yPosition > pageHeight - 30) {
        doc.addPage();
        yPosition = 15;
        agregarEncabezado();
      }

      doc.text(`${f.num}. ${f.titulo}`, 10, yPosition);
      yPosition += 7;

      doc.setTextColor(100, 100, 100);
      doc.setFontSize(9);
      doc.setFont('Helvetica', 'normal');
      const lineas = doc.splitTextToSize(f.desc, pageWidth - 20);
      doc.text(lineas, 10, yPosition);
      yPosition += lineas.length * 4 + 5;
    });

    agregarPie(doc.getNumberOfPages());

    // Página 3: Funciones 06-10
    doc.addPage();
    yPosition = 15;
    agregarEncabezado();

    const funciones2 = [
      { num: '06', titulo: 'Exportaciones PDF', desc: 'Descarga listas, asistencias y actas de notas en PDF listos para imprimir o archivar.' },
      { num: '07', titulo: 'Material de Clase (Solo Descarga para Alumnos)', desc: 'El docente sube archivos según su clase; los alumnos únicamente pueden descargarlos.' },
      { num: '08', titulo: 'CRUD de Docentes', desc: 'Registro, actualización y estado activo de los profesores de la institución.' },
      { num: '09', titulo: 'Grado de Cada Docente', desc: 'Muestra con claridad qué grado tiene asignado cada profesor.' },
      { num: '10', titulo: 'Enlace de Docente a Cursos y Sección', desc: 'Asocia qué cursos enseña cada docente y en qué secciones para evitar cruces.' }
    ];

    funciones2.forEach((f) => {
      doc.setTextColor(11, 37, 69);
      doc.setFontSize(10);
      doc.setFont('Helvetica', 'bold');

      if (yPosition > pageHeight - 30) {
        doc.addPage();
        yPosition = 15;
        agregarEncabezado();
      }

      doc.text(`${f.num}. ${f.titulo}`, 10, yPosition);
      yPosition += 7;

      doc.setTextColor(100, 100, 100);
      doc.setFontSize(9);
      doc.setFont('Helvetica', 'normal');
      const lineas = doc.splitTextToSize(f.desc, pageWidth - 20);
      doc.text(lineas, 10, yPosition);
      yPosition += lineas.length * 4 + 5;
    });

    agregarPie(doc.getNumberOfPages());

    // Página 4: Tecnologías
    doc.addPage();
    yPosition = 15;
    agregarEncabezado();

    agregarSubtitulo('Tecnologías de Desarrollo');

    const tecnologias = [
      { nombre: 'PostgreSQL', rol: 'Base de Datos Relacional', desc: 'Guarda con seguridad alumnos, apoderados, grados, secciones, vínculos de cada docente, asistencias y notas.' },
      { nombre: 'Java', rol: 'Backend y Lógica de Negocio', desc: 'Coordina los inicios de sesión por rol, dispara los SMS a los apoderados y genera los reportes en PDF.' },
      { nombre: 'Angular', rol: 'Aplicación Web Interactiva', desc: 'Entrega pantallas rápidas y ordenadas para que docentes y alumnos trabajen desde computadora o celular.' },
      { nombre: 'Tailwind CSS', rol: 'Estilo Institucional Limpio', desc: 'Mantiene una lectura clara, sin saturación visual y adaptable a distintos tamaños de pantalla.' }
    ];

    tecnologias.forEach((t) => {
      doc.setTextColor(11, 37, 69);
      doc.setFontSize(10);
      doc.setFont('Helvetica', 'bold');

      if (yPosition > pageHeight - 30) {
        doc.addPage();
        yPosition = 15;
        agregarEncabezado();
      }

      doc.text(t.nombre, 10, yPosition);
      yPosition += 5;

      doc.setTextColor(217, 155, 38);
      doc.setFontSize(8);
      doc.text(t.rol, 10, yPosition);
      yPosition += 4;

      doc.setTextColor(100, 100, 100);
      doc.setFontSize(9);
      doc.setFont('Helvetica', 'normal');
      const lineas = doc.splitTextToSize(t.desc, pageWidth - 20);
      doc.text(lineas, 10, yPosition);
      yPosition += lineas.length * 4 + 6;
    });

    agregarPie(doc.getNumberOfPages());

    // Página 5: Cronograma
    doc.addPage();
    yPosition = 15;
    agregarEncabezado();

    agregarSubtitulo('Cronograma de Implementación');
    agregarTexto('Tiempo estimado: 10 a 12 semanas', 10, true);

    const etapas = [
      { plazo: 'Semanas 1–2', titulo: 'Base de Datos y Estructura', items: ['Tablas de alumnos, apoderados, grados y secciones', 'Docentes, grado y enlace a cursos/sección', 'Login para alumnos y profesores'] },
      { plazo: 'Semanas 3–5', titulo: 'Asistencia, SMS y Notas', items: ['Asistencia diaria por aula', 'Envío automático de SMS al apoderado', 'Registro y control de notas'] },
      { plazo: 'Semanas 6–9', titulo: 'Archivos y Reportes PDF', items: ['Subida docente y descarga exclusiva para alumnos', 'Almacenamiento de archivos en la nube', 'Exportaciones en PDF'] },
      { plazo: 'Semanas 10–12', titulo: 'Pruebas y Capacitación', items: ['Publicación en la nube con HTTPS', 'Validación con datos reales del colegio', 'Capacitación práctica a los docentes'] }
    ];

    etapas.forEach((etapa) => {
      doc.setTextColor(11, 37, 69);
      doc.setFontSize(9);
      doc.setFont('Helvetica', 'bold');

      if (yPosition > pageHeight - 30) {
        doc.addPage();
        yPosition = 15;
        agregarEncabezado();
      }

      doc.text(`${etapa.plazo} - ${etapa.titulo}`, 10, yPosition);
      yPosition += 6;

      doc.setTextColor(100, 100, 100);
      doc.setFontSize(8);
      doc.setFont('Helvetica', 'normal');
      etapa.items.forEach((item) => {
        if (yPosition > pageHeight - 15) {
          doc.addPage();
          yPosition = 15;
          agregarEncabezado();
        }
        doc.text(`• ${item}`, 15, yPosition);
        yPosition += 5;
      });
      yPosition += 3;
    });

    agregarPie(doc.getNumberOfPages());

    // Página 6: Información de la Nube
    doc.addPage();
    yPosition = 15;
    agregarEncabezado();

    agregarSubtitulo('Alojamiento en la Nube');

    agregarTexto('Frontend Angular', 10, true);
    agregarTexto(
      'Se aloja en Vercel o Cloudflare Pages con HTTPS. Proporciona velocidad y seguridad automática para los usuarios.',
      9
    );

    agregarTexto('Backend Java', 10, true);
    agregarTexto(
      'Corre en Render, Railway o VPS Linux en la nube. Conectado a PostgreSQL administrado con respaldos automáticos.',
      9
    );

    agregarTexto('Almacenamiento de Archivos', 10, true);
    agregarTexto(
      'Los materiales de clase se alojan en Cloudflare R2 o AWS S3, permitiendo descargas rápidas sin saturar la base de datos.',
      9
    );

    agregarPie(doc.getNumberOfPages());

    // Página final: Resumen
    doc.addPage();
    yPosition = 15;
    agregarEncabezado();

    agregarSubtitulo('Resumen de Beneficios');

    const beneficios = [
      '✓ Asistencia diaria vinculada a aviso SMS para apoderados',
      '✓ Material de clase: subida docente y descarga exclusiva para alumnos',
      '✓ Base relacional PostgreSQL, backend Java y web Angular',
      '✓ Implementación en 10 a 12 semanas',
      '✓ Alojamiento en la nube con seguridad certificada',
      '✓ Reportes en PDF listos para imprimir o archivar',
      '✓ Login separado por roles de usuario',
      '✓ Soporte y capacitación práctica a los docentes'
    ];

    beneficios.forEach((beneficio) => {
      agregarTexto(beneficio, 10);
    });

    yPosition += 20;
    doc.setFillColor(244, 246, 249);
    doc.rect(10, yPosition, pageWidth - 20, 25, 'F');

    doc.setTextColor(11, 37, 69);
    doc.setFontSize(10);
    doc.setFont('Helvetica', 'bold');
    doc.text('Propuesta elaborada por:', 15, yPosition + 8);

    doc.setFontSize(11);
    doc.setFont('Helvetica', 'bold');
    doc.text('Edwin Alexander Seclen Yupanqui', 15, yPosition + 16);

    doc.setFontSize(9);
    doc.setFont('Helvetica', 'normal');
    doc.text('Colegiado CIP N° 401804', 15, yPosition + 24);

    agregarPie(doc.getNumberOfPages());

    // Generar el PDF
    doc.save('Propuesta_Sistema_Academico_Eliseo.pdf');
  }
}
