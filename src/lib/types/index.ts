// ============================================================
// Pilsa E-Learning Platform — TypeScript Types
// ============================================================

export interface Usuario {
  id: string;
  nombre: string;
  apellido: string;
  nombrePreferido: string;
  email: string;
  telefono: string;
  codigoPais?: string;
  pais: string;
  avatarUrl?: string;
  perfilCompletado?: number;
  horasPreferidas?: string;
  diasPreferencias?: string[];
  zonaHoraria?: string;
  creadoEn: string;
}

export interface ArchivoAdjunto {
  id: string;
  nombre: string;
  url: string;
  tipo: 'pdf' | 'docx' | 'xlsx' | 'pptx' | 'zip' | 'otro';
  tamanoBytes?: number;
}

export interface Leccion {
  id: string;
  cursoId: string;
  titulo: string;
  duracion: string; // ej: "8:42"
  duracionSegundos: number;
  videoUrl: string;
  completada: boolean;
  orden: number;
  descripcion?: string;
  thumbnail?: string;
  archivosAdjuntos: ArchivoAdjunto[];
}

export interface Curso {
  id: string;
  codigo?: string;
  titulo: string;
  descripcion: string;
  progreso: number; // 0-100
  totalLecciones: number;
  leccionesCompletadas: number;
  instructor: string;
  nivel: 'Principiante' | 'Intermedio' | 'Avanzado';
  idioma: string;
  duracionTotal: string;
  totalEstudiantes: number;
  calificacionPromedio: number;
  imagen?: string;
  lecciones: Leccion[];
}

export interface Nota {
  id: string;
  leccionId: string;
  minuto: number;
  tiempoSegundos?: number;
  texto: string;
  creadaEn: string;
}

export interface Respuesta {
  id: string;
  preguntaId: string;
  autor: string;
  avatarUrl?: string;
  texto: string;
  esInstructor: boolean;
  creadaEn: string;
}

export interface Pregunta {
  id: string;
  leccionId: string;
  autor: string;
  avatarUrl?: string;
  texto: string;
  respuestas: Respuesta[];
  esPublica: boolean;
  creadaEn: string;
}

export interface Anuncio {
  id: string;
  cursoId: string;
  leccionId?: string;
  titulo: string;
  contenido: string;
  fecha: string;
  estado: 'nuevo' | 'leido';
  etiqueta?: 'PUBLICACION' | 'REPROGRAMADO';
}

export interface Resena {
  id: string;
  cursoId: string;
  leccionId?: string;
  autor: string;
  calificacion: number;
  comentario: string;
  fecha: string;
}

export interface CalificacionDesglose {
  estrellas: number;
  porcentaje: number;
  cantidad: number;
}

export interface CalificacionResumen {
  cursoId: string;
  promedio: number;
  total: number;
  desglose: CalificacionDesglose[];
}

export interface MensajeChat {
  id: string;
  rol: 'usuario' | 'asistente';
  contenido: string;
  timestamp: string;
}

// Auth types
export interface LoginCredentials {
  telefono: string;
  contrasena: string;
  codigoPais: string;
}

export interface RegistroData {
  nombre: string;
  apellido: string;
  nombrePreferido: string;
  pais: string;
  codigoPais: string;
  whatsapp: string;
  contrasena: string;
  aceptaTerminos: boolean;
}

export interface RecuperarContrasenaData {
  telefono: string;
  codigoPais: string;
  codigo?: string;
  nuevaContrasena?: string;
}

export interface AuthResponse {
  usuario: Usuario;
  token: string;
}
