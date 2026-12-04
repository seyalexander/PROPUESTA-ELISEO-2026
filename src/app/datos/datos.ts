export interface Docente {
  id: number;
  nombre: string;
  email: string;
  especialidad: string;
  grados: string[];
  cursos: string[];
  iniciales: string;
}

export interface Alumno {
  id: number;
  nombre: string;
  dni: string;
  grado: string;
  seccion: string;
  apoderado: { nombre: string; parentesco: string; telefono: string; email: string };
  iniciales: string;
}

export const DOCENTES: Docente[] = [
  {
    id: 1,
    nombre: "Juan Martínez",
    email: "juan.martinez@eliseo.pe",
    especialidad: "Matemáticas",
    grados: ["5to A", "5to B"],
    cursos: ["Matemática (2 secciones)"],
    iniciales: "JM"
  },
  {
    id: 2,
    nombre: "Carla Flores",
    email: "carla.flores@eliseo.pe",
    especialidad: "Lenguaje",
    grados: ["3ro A", "3ro C"],
    cursos: ["Comunicación (2 secciones)"],
    iniciales: "CF"
  }
];

export const ALUMNOS: Alumno[] = [
  {
    id: 1,
    nombre: "Andrés Silva",
    dni: "72456123",
    grado: "5to",
    seccion: "A",
    apoderado: {
      nombre: "Rosa Silva",
      parentesco: "Madre",
      telefono: "+51 987 654 321",
      email: "rosa.silva@email.com"
    },
    iniciales: "AS"
  },
  {
    id: 2,
    nombre: "María Córdova",
    dni: "73321654",
    grado: "3ro",
    seccion: "C",
    apoderado: {
      nombre: "Pedro Córdova",
      parentesco: "Padre",
      telefono: "+51 976 543 210",
      email: "pedro.cordova@email.com"
    },
    iniciales: "MC"
  }
];

export const DASHBOARD_KPI = {
  docentesRegistrados: 24,
  alumnosInscritos: 487,
  cursosActivos: 18,
  asistenciaHoy: 94
};
