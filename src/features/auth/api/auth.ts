import type { AuthResponse, LoginCredentials, RegistroData, Usuario } from '@/lib/types';
import { USE_MOCK, apiRequest } from '@/lib/api/client';
import { mockUsuarios, mockCredenciales } from '@/features/auth/mock/usuarios.mock';

export async function login(credentials: LoginCredentials): Promise<AuthResponse> {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 800)); // simulate server delay
    const match = mockCredenciales.find(
      (c) =>
        c.telefono === credentials.telefono &&
        c.contrasena === credentials.contrasena &&
        c.codigoPais === credentials.codigoPais
    );
    if (!match) {
      throw new Error('Credenciales incorrectas. Intenta con 3001234567 / password123');
    }
    const usuario = mockUsuarios.find((u) => u.id === match.usuarioId)!;
    return { usuario, token: 'mock-jwt-token-xyz' };
  }
  return apiRequest<AuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });
}

export async function registro(data: RegistroData): Promise<AuthResponse> {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 1000));
    const nuevoUsuario: Usuario = {
      id: `user-${Date.now()}`,
      nombre: data.nombre,
      apellido: data.apellido,
      nombrePreferido: data.nombrePreferido,
      email: '',
      telefono: data.whatsapp,
      pais: data.pais,
      creadoEn: new Date().toISOString(),
    };
    return { usuario: nuevoUsuario, token: 'mock-jwt-token-new' };
  }
  return apiRequest<AuthResponse>('/auth/registro', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function solicitarCodigoRecuperacion(
  telefono: string,
  codigoPais: string
): Promise<{ mensaje: string }> {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 800));
    const existe = mockCredenciales.find(
      (c) => c.telefono === telefono && c.codigoPais === codigoPais
    );
    if (!existe) throw new Error('NÃºmero no encontrado');
    return { mensaje: 'CÃ³digo enviado (mock: usa 123456)' };
  }
  return apiRequest('/auth/recuperar', {
    method: 'POST',
    body: JSON.stringify({ telefono, codigoPais }),
  });
}

export async function verificarCodigo(
  telefono: string,
  codigo: string
): Promise<{ valido: boolean }> {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 500));
    return { valido: codigo === '123456' };
  }
  return apiRequest('/auth/verificar-codigo', {
    method: 'POST',
    body: JSON.stringify({ telefono, codigo }),
  });
}

export async function cambiarContrasena(
  telefono: string,
  codigo: string,
  nuevaContrasena: string
): Promise<{ exito: boolean }> {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 600));
    return { exito: codigo === '123456' };
  }
  return apiRequest('/auth/cambiar-contrasena', {
    method: 'POST',
    body: JSON.stringify({ telefono, codigo, nuevaContrasena }),
  });
}
