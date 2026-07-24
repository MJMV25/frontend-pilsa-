import type { Usuario } from '@/lib/types';

export const mockUsuarios: Usuario[] = [
  {
    id: 'user-001',
    nombre: 'Manuel',
    apellido: 'ST',
    nombrePreferido: 'Manuel',
    email: 'manuel.garcia@email.com',
    telefono: '3009852523',
    codigoPais: '+57',
    pais: 'Colombia',
    perfilCompletado: 100,
    horasPreferidas: '08:00',
    diasPreferencias: ['Lunes', 'Martes', 'MiÃ©rcoles', 'Jueves', 'Viernes'],
    zonaHoraria: 'GMT -5',
    creadoEn: '2024-01-01T00:00:00Z',
  },
];

// Credenciales mock vÃ¡lidas para login
export const mockCredenciales = [
  { telefono: '3009852523', codigoPais: '+57', contrasena: 'password123', usuarioId: 'user-001' },
  { telefono: '3001234567', codigoPais: '+57', contrasena: 'password123', usuarioId: 'user-001' },
];
