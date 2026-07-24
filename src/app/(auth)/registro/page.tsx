'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { PilsaLogo } from '@/components/layout/PilsaLogo';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { registro } from '@/features/auth/api/auth';
import { useAuthStore } from '@/store/auth.store';

const registroSchema = z.object({
  nombre: z.string().min(2, 'Ingresa tu nombre'),
  apellido: z.string().min(2, 'Ingresa tu apellido'),
  nombrePreferido: z.string().min(1, 'Ingresa un nombre preferido'),
  codigoPais: z.string().min(1),
  whatsapp: z.string().min(7, 'Ingresa un nÃºmero vÃ¡lido'),
  contrasena: z.string().min(8, 'MÃ­nimo 8 caracteres'),
  aceptaTerminos: z.boolean().refine((v) => v === true, 'Debes aceptar los tÃ©rminos'),
});

type RegistroForm = z.infer<typeof registroSchema>;

const PAISES = [
  { codigo: '+57', nombre: 'co' },
  { codigo: '+1', nombre: 'us' },
  { codigo: '+52', nombre: 'mx' },
  { codigo: '+54', nombre: 'ar' },
  { codigo: '+56', nombre: 'cl' },
  { codigo: '+51', nombre: 'pe' },
];

export default function RegistroPage() {
  const router = useRouter();
  const { setUsuario } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<RegistroForm>({
    resolver: zodResolver(registroSchema),
    defaultValues: { codigoPais: '+57', aceptaTerminos: false },
  });

  const codigoPais = watch('codigoPais');
  const aceptaTerminos = watch('aceptaTerminos');

  const onSubmit = async (data: RegistroForm) => {
    setError('');
    try {
      const res = await registro({ ...data, pais: codigoPais });
      setUsuario(res.usuario, res.token);
      router.push('/inicio');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al registrarse');
    }
  };

  return (
    <div className="space-y-5">
      <PilsaLogo size="sm" />

      <div className="text-center">
        <h1 className="text-xl font-bold text-gray-900">
          Completa los datos para registrar tu cuenta
        </h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Nombre + Apellido */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label className="text-xs text-gray-500">Â¿CuÃ¡l es tu nombre?</Label>
            <Input
              {...register('nombre')}
              id="nombre"
              placeholder="Nombre"
              className="rounded-xl border-gray-200"
            />
            {errors.nombre && (
              <p className="text-xs text-red-500">{errors.nombre.message}</p>
            )}
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-gray-500">Â¿CuÃ¡l es tu apellido?</Label>
            <Input
              {...register('apellido')}
              id="apellido"
              placeholder="Apellido"
              className="rounded-xl border-gray-200"
            />
            {errors.apellido && (
              <p className="text-xs text-red-500">{errors.apellido.message}</p>
            )}
          </div>
        </div>

        {/* Nombre preferido */}
        <div className="space-y-1.5">
          <Label className="text-xs text-gray-500">Â¿CÃ³mo te gustarÃ­a que te diga?</Label>
          <Input
            {...register('nombrePreferido')}
            id="nombrePreferido"
            placeholder="Nombre preferido"
            className="rounded-xl border-gray-200"
          />
          {errors.nombrePreferido && (
            <p className="text-xs text-red-500">{errors.nombrePreferido.message}</p>
          )}
        </div>

        {/* PaÃ­s + WhatsApp */}
        <div className="space-y-1.5">
          <Label className="text-xs text-gray-500">PaÃ­s (Prefijo) y Whatsapp</Label>
          <div className="flex gap-2">
            <select
              value={codigoPais}
              onChange={(e) => setValue('codigoPais', e.target.value)}
              className="flex h-10 w-28 rounded-xl border border-gray-200 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900/20"
            >
              {PAISES.map((p) => (
                <option key={p.codigo} value={p.codigo}>
                  {p.nombre} {p.codigo}
                </option>
              ))}
            </select>
            <Input
              {...register('whatsapp')}
              id="whatsapp"
              placeholder="Whatsapp"
              type="tel"
              className="flex-1 rounded-xl border-gray-200"
            />
          </div>
          {errors.whatsapp && (
            <p className="text-xs text-red-500">{errors.whatsapp.message}</p>
          )}
        </div>

        {/* Password */}
        <div className="space-y-1.5">
          <Label className="text-xs text-gray-500">Crear contraseÃ±a</Label>
          <div className="relative">
            <Input
              {...register('contrasena')}
              id="contrasena-registro"
              type={showPassword ? 'text' : 'password'}
              placeholder="ContraseÃ±a"
              className="pr-10 rounded-xl border-gray-200"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {errors.contrasena && (
            <p className="text-xs text-red-500">{errors.contrasena.message}</p>
          )}
        </div>

        {/* Terms */}
        <div className="flex items-start gap-2">
          <Checkbox
            id="terminos"
            checked={aceptaTerminos}
            onCheckedChange={(val) => setValue('aceptaTerminos', !!val)}
            className="mt-0.5"
          />
          <label htmlFor="terminos" className="text-xs text-gray-600 leading-relaxed">
            Al continuar aceptas nuestros{' '}
            <button type="button" className="text-blue-600 hover:underline">
              tÃ©rminos y condiciones
            </button>{' '}
            y{' '}
            <button type="button" className="text-blue-600 hover:underline">
              polÃ­ticas de privacidad de web
            </button>
            .
          </label>
        </div>
        {errors.aceptaTerminos && (
          <p className="text-xs text-red-500">{errors.aceptaTerminos.message}</p>
        )}

        {error && (
          <div className="rounded-xl bg-red-50 border border-red-100 p-3 text-xs text-red-600">
            {error}
          </div>
        )}

        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-full bg-gray-900 hover:bg-gray-800 text-white font-semibold h-12 text-sm"
        >
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <Loader2 size={16} className="animate-spin" />
              Creando cuenta...
            </span>
          ) : (
            'Continuar'
          )}
        </Button>

        <Button
          type="button"
          variant="outline"
          className="w-full rounded-full border-gray-200 font-semibold h-12 text-sm"
          onClick={() => router.push('/login')}
        >
          Â¿Ya Tienes Cuenta?
        </Button>
      </form>
    </div>
  );
}
