'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Link from 'next/link';
import { Eye, EyeOff, Mail, Loader2 } from 'lucide-react';
import { PilsaLogo } from '@/components/layout/PilsaLogo';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { login } from '@/features/auth/api/auth';
import { useAuthStore } from '@/store/auth.store';

const loginSchema = z.object({
  codigoPais: z.string().min(1),
  telefono: z.string().min(7, 'Ingresa un nÃºmero vÃ¡lido'),
  contrasena: z.string().min(1, 'Ingresa tu contraseÃ±a'),
});

type LoginForm = z.infer<typeof loginSchema>;

const PAISES = [
  { codigo: '+57', bandera: 'ðŸ‡¨ðŸ‡´', nombre: 'co' },
  { codigo: '+1', bandera: 'ðŸ‡ºðŸ‡¸', nombre: 'us' },
  { codigo: '+52', bandera: 'ðŸ‡²ðŸ‡½', nombre: 'mx' },
  { codigo: '+54', bandera: 'ðŸ‡¦ðŸ‡·', nombre: 'ar' },
  { codigo: '+56', bandera: 'ðŸ‡¨ðŸ‡±', nombre: 'cl' },
  { codigo: '+51', bandera: 'ðŸ‡µðŸ‡ª', nombre: 'pe' },
];

export default function LoginPage() {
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
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { codigoPais: '+57', telefono: '', contrasena: '' },
  });

  const codigoPais = watch('codigoPais');

  const onSubmit = async (data: LoginForm) => {
    setError('');
    try {
      const res = await login(data);
      setUsuario(res.usuario, res.token);
      router.push('/inicio');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al iniciar sesion');
    }
  };

  return (
    <div className="space-y-6">
      {/* Logo */}
      <PilsaLogo size="md" />

      {/* Title */}
      <h1 className="text-2xl font-bold text-gray-900 text-center">Iniciar SesiÃ³n</h1>

      {/* Social login buttons */}
      <div className="space-y-3">
        <button
          type="button"
          className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-full border border-gray-200 bg-gray-50 text-sm font-medium text-gray-700 hover:bg-gray-100 transition-all duration-200"
          onClick={() => setError('Google login disponible cuando el backend estÃ© conectado')}
        >
          <svg width="18" height="18" viewBox="0 0 18 18">
            <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z" fill="#4285F4"/>
            <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" fill="#34A853"/>
            <path d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
            <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
          </svg>
          Iniciar SesiÃ³n con Google
        </button>

        <button
          type="button"
          className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-full border border-gray-200 bg-gray-50 text-sm font-medium text-gray-700 hover:bg-gray-100 transition-all duration-200"
          onClick={() => setError('LinkedIn login disponible cuando el backend estÃ© conectado')}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#0A66C2">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
          </svg>
          Iniciar SesiÃ³n con LinkedIn
        </button>

        <button
          type="button"
          className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-full border border-gray-200 bg-gray-50 text-sm font-medium text-gray-700 hover:bg-gray-100 transition-all duration-200"
        >
          <Mail size={18} className="text-gray-600" />
          Iniciar SesiÃ³n con Email
        </button>
      </div>

      {/* Divider */}
      <div className="flex items-center gap-3">
        <div className="flex-1 h-px bg-gray-200" />
        <span className="text-xs text-gray-400">o</span>
        <div className="flex-1 h-px bg-gray-200" />
      </div>

      {/* Phone + Password form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Phone field */}
        <div className="space-y-1.5">
          <Label className="text-xs text-gray-500">PaÃ­s (Prefijo) y NÃºmero de telÃ©fono</Label>
          <div className="flex gap-2">
            <select
              value={codigoPais}
              onChange={(e) => setValue('codigoPais', e.target.value)}
              className="flex h-10 w-28 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900/20 appearance-none"
            >
              {PAISES.map((p) => (
                <option key={p.codigo} value={p.codigo}>
                  {p.nombre} {p.codigo}
                </option>
              ))}
            </select>
            <Input
              {...register('telefono')}
              id="telefono"
              placeholder="3001234567"
              className="flex-1 rounded-xl border-gray-200 focus:border-gray-400 focus:ring-gray-900/20"
              type="tel"
            />
          </div>
          {errors.telefono && (
            <p className="text-xs text-red-500">{errors.telefono.message}</p>
          )}
        </div>

        {/* Password field */}
        <div className="space-y-1.5">
          <Label className="text-xs text-gray-500">ContraseÃ±a</Label>
          <div className="relative">
            <Input
              {...register('contrasena')}
              id="contrasena"
              type={showPassword ? 'text' : 'password'}
              placeholder="â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢"
              className="pr-10 rounded-xl border-gray-200 focus:border-gray-400 focus:ring-gray-900/20"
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
          <div className="text-right">
            <Link
              href="/recuperar-contrasena"
              className="text-xs text-gray-500 hover:text-gray-900 transition-colors"
            >
              Â¿Olvidaste tu contraseÃ±a?
            </Link>
          </div>
        </div>

        {/* Error message */}
        {error && (
          <div className="rounded-xl bg-red-50 border border-red-100 p-3 text-xs text-red-600">
            {error}
          </div>
        )}

        {/* Hint for mock */}
        <div className="rounded-xl bg-blue-50 border border-blue-100 p-3 text-xs text-blue-600">
          <strong>Modo demo:</strong> usa telÃ©fono <code>3001234567</code> y contraseÃ±a{' '}
          <code>password123</code>
        </div>

        {/* Submit */}
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-full bg-gray-900 hover:bg-gray-800 text-white font-semibold py-3 h-12 text-sm transition-all duration-200 shadow-sm"
        >
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <Loader2 size={16} className="animate-spin" />
              Iniciando sesiÃ³n...
            </span>
          ) : (
            'Iniciar SesiÃ³n'
          )}
        </Button>

        {/* Register link */}
        <Button
          type="button"
          variant="outline"
          className="w-full rounded-full border-gray-200 font-semibold h-12 text-sm hover:bg-gray-50"
          onClick={() => router.push('/registro')}
        >
          RegÃ­strate
        </Button>
      </form>
    </div>
  );
}
