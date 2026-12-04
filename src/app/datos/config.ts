export interface ConfiguracionAplicacion {
  institucion: { nombre: string; subtitulo: string; iniciales: string; email?: string; direccion?: string; telefono?: string };
  colores: { primario: string; acento: string; fondo: string; borde: string };
  usuario: { nombre: string; rol: string; iniciales: string };
  caracteristicas: { mostrarPrecio: boolean; mostrarAdvertencias: boolean };
}

export const CONFIGURACION: ConfiguracionAplicacion = {
  institucion: {
    nombre: "Colegio Eliseo",
    subtitulo: "Sistema Académico Integral",
    iniciales: "E",
    email: "contacto@colegioeliseo.pe",
    direccion: "Trujillo, Perú",
    telefono: "+51 (44) XXXX-XXX"
  },
  colores: {
    primario: "#003d82",
    acento: "#d4af37",
    fondo: "#f8f9fa",
    borde: "#e0e0e0"
  },
  usuario: {
    nombre: "Admin",
    rol: "Proposición",
    iniciales: "ES"
  },
  caracteristicas: {
    mostrarPrecio: false,
    mostrarAdvertencias: true
  }
};
