'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, ArrowLeft, CheckCircle } from 'lucide-react';
import { PilsaLogo } from '@/components/layout/PilsaLogo';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import {
  solicitarCodigoRecuperacion,
  verificarCodigo,
  cambiarContrasena,
} from '@/features/auth/api/auth';

type Step = 'telefono' | 'codigo' | 'nueva-contrasena' | 'exito';

const PAISES = [
  { codigo: '+57', nombre: 'co' },
  { codigo: '+1', nombre: 'us' },
  { codigo: '+52', nombre: 'mx' },
  { codigo: '+54', nombre: 'ar' },
];

export default function RecuperarContrasenaPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>('telefono');
  const [telefono, setTelefono] = useState('');
  const [codigoPais, setCodigoPais] = useState('+57');
  const [codigoIngresado, setCodigoIngresado] = useState('');
  const [nuevaContrasena, setNuevaContrasena] = useState('');
  const [confirmarContrasena, setConfirmarContrasena] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSolicitarCodigo = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!telefono) { setError('Ingresa tu nÃºmero de telÃ©fono'); return; }
    setLoading(true);
    try {
      await solicitarCodigoRecuperacion(telefono, codigoPais);
      setStep('codigo');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al solicitar el codigo');
    } finally {
      setLoading(false);
    }
  };

  const handleVerificarCodigo = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (codigoIngresado.length < 6) { setError('Ingresa el cÃ³digo de 6 dÃ­gitos'); return; }
    setLoading(true);
    try {
      const res = await verificarCodigo(telefono, codigoIngresado);
      if (res.valido) {
        setStep('nueva-contrasena');
      } else {
        setError('CÃ³digo incorrecto. Intenta de nuevo.');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al verificar el codigo');
    } finally {
      setLoading(false);
    }
  };

  const handleCambiarContrasena = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (nuevaContrasena.length < 8) { setError('La contraseÃ±a debe tener al menos 8 caracteres'); return; }
    if (nuevaContrasena !== confirmarContrasena) { setError('Las contraseÃ±as no coinciden'); return; }
    setLoading(true);
    try {
      await cambiarContrasena(telefono, codigoIngresado, nuevaContrasena);
      setStep('exito');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cambiar la contrasena');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <PilsaLogo size="sm" />

      {/* Step: TelÃ©fono */}
      {step === 'telefono' && (
        <form onSubmit={handleSolicitarCodigo} className="space-y-5">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Recuperar contraseÃ±a</h1>
            <p className="text-sm text-gray-500 mt-1">
              Ingresa tu nÃºmero y te enviaremos un cÃ³digo de verificaciÃ³n.
            </p>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs text-gray-500">PaÃ­s (Prefijo) y NÃºmero de telÃ©fono</Label>
            <div className="flex gap-2">
              <select
                value={codigoPais}
                onChange={(e) => setCodigoPais(e.target.value)}
                className="flex h-10 w-28 rounded-xl border border-gray-200 bg-white px-3 text-sm focus:outline-none"
              >
                {PAISES.map((p) => (
                  <option key={p.codigo} value={p.codigo}>
                    {p.nombre} {p.codigo}
                  </option>
                ))}
              </select>
              <Input
                id="tel-recuperar"
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                placeholder="3001234567"
                type="tel"
                className="flex-1 rounded-xl border-gray-200"
              />
            </div>
          </div>

          {error && <p className="text-xs text-red-500">{error}</p>}

          <div className="rounded-xl bg-blue-50 border border-blue-100 p-3 text-xs text-blue-600">
            <strong>Modo demo:</strong> usa <code>3001234567</code> con prefijo <code>+57</code>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-gray-900 hover:bg-gray-800 text-white h-12 font-semibold"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : 'Enviar cÃ³digo'}
          </Button>

          <button
            type="button"
            onClick={() => router.push('/login')}
            className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft size={14} /> Volver al inicio de sesiÃ³n
          </button>
        </form>
      )}

      {/* Step: CÃ³digo */}
      {step === 'codigo' && (
        <form onSubmit={handleVerificarCodigo} className="space-y-5">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Ingresa el cÃ³digo</h1>
            <p className="text-sm text-gray-500 mt-1">
              Enviamos un cÃ³digo de 6 dÃ­gitos a {codigoPais} {telefono}
            </p>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs text-gray-500">CÃ³digo de verificaciÃ³n</Label>
            <Input
              id="codigo-verificacion"
              value={codigoIngresado}
              onChange={(e) => setCodigoIngresado(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="123456"
              className="rounded-xl border-gray-200 text-center text-2xl tracking-[0.5em] font-bold"
              maxLength={6}
            />
          </div>

          <div className="rounded-xl bg-blue-50 border border-blue-100 p-3 text-xs text-blue-600">
            <strong>Modo demo:</strong> el cÃ³digo es <code>123456</code>
          </div>

          {error && <p className="text-xs text-red-500">{error}</p>}

          <Button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-gray-900 hover:bg-gray-800 text-white h-12 font-semibold"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : 'Verificar cÃ³digo'}
          </Button>

          <button type="button" onClick={() => setStep('telefono')} className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-900">
            <ArrowLeft size={14} /> Volver
          </button>
        </form>
      )}

      {/* Step: Nueva contraseÃ±a */}
      {step === 'nueva-contrasena' && (
        <form onSubmit={handleCambiarContrasena} className="space-y-5">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Nueva contraseÃ±a</h1>
            <p className="text-sm text-gray-500 mt-1">Elige una contraseÃ±a segura de al menos 8 caracteres.</p>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs text-gray-500">Nueva contraseÃ±a</Label>
            <Input
              id="nueva-contrasena"
              type="password"
              value={nuevaContrasena}
              onChange={(e) => setNuevaContrasena(e.target.value)}
              placeholder="â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢"
              className="rounded-xl border-gray-200"
            />
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs text-gray-500">Confirmar contraseÃ±a</Label>
            <Input
              id="confirmar-contrasena"
              type="password"
              value={confirmarContrasena}
              onChange={(e) => setConfirmarContrasena(e.target.value)}
              placeholder="â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢"
              className="rounded-xl border-gray-200"
            />
          </div>

          {error && <p className="text-xs text-red-500">{error}</p>}

          <Button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-gray-900 hover:bg-gray-800 text-white h-12 font-semibold"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : 'Cambiar contraseÃ±a'}
          </Button>
        </form>
      )}

      {/* Step: Ã‰xito */}
      {step === 'exito' && (
        <div className="space-y-5 text-center">
          <div className="flex justify-center">
            <CheckCircle size={56} className="text-green-500" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Â¡ContraseÃ±a actualizada!</h1>
            <p className="text-sm text-gray-500 mt-1">Ya puedes iniciar sesiÃ³n con tu nueva contraseÃ±a.</p>
          </div>
          <Button
            onClick={() => router.push('/login')}
            className="w-full rounded-full bg-gray-900 hover:bg-gray-800 text-white h-12 font-semibold"
          >
            Ir al inicio de sesiÃ³n
          </Button>
        </div>
      )}
    </div>
  );
}
