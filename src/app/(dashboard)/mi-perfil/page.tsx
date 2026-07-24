'use client';

import { FormEvent, useMemo, useState } from 'react';
import { CalendarDays, Clock, Mail, Phone, User, X } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { DashboardPageShell } from '@/components/layout/DashboardPageShell';
import { AppCard } from '@/components/ui/AppCard';
import { AppProgress } from '@/components/data-display/AppProgress';
import { DataRow } from '@/components/data-display/DataRow';
import { mockUsuarios } from '@/features/auth/mock/usuarios.mock';
import type { Usuario } from '@/lib/types';
import { useAuthStore } from '@/store/auth.store';
import { toast } from 'sonner';

const diasSemana = ['Lunes', 'Martes', 'Miercoles', 'Jueves', 'Viernes', 'Sabado', 'Domingo'];
const zonasHorarias = ['GMT -8', 'GMT -7', 'GMT -6', 'GMT -5', 'GMT -4', 'GMT -3', 'GMT +0', 'GMT +1'];

type DatosPerfilForm = Pick<Usuario, 'nombre' | 'apellido' | 'nombrePreferido' | 'telefono'>;

interface AjusteExperienciaForm {
  horasPreferidas: string;
  diasPreferencias: string[];
  zonaHoraria: string;
}

function getInitials(usuario: Usuario) {
  return `${usuario.nombre[0] ?? ''}${usuario.apellido[0] ?? ''}`.toUpperCase();
}

function getCountryFlag(pais: string) {
  const flags: Record<string, string> = {
    Colombia: '\uD83C\uDDE8\uD83C\uDDF4',
    Mexico: '\uD83C\uDDF2\uD83C\uDDFD',
    Peru: '\uD83C\uDDF5\uD83C\uDDEA',
    Chile: '\uD83C\uDDE8\uD83C\uDDF1',
    Argentina: '\uD83C\uDDE6\uD83C\uDDF7',
  };

  return flags[pais] ?? '\uD83C\uDF10';
}

function formatPhone(usuario: Usuario) {
  return `${getCountryFlag(usuario.pais)} ${usuario.codigoPais ?? '+57'} ${usuario.telefono}`;
}

export default function MiPerfilPage() {
  const { usuario, setUsuario, token } = useAuthStore();
  const perfil = usuario ?? mockUsuarios[0];
  const perfilCompletado = perfil.perfilCompletado ?? 100;

  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isEditingExperience, setIsEditingExperience] = useState(false);
  const [profileForm, setProfileForm] = useState<DatosPerfilForm>({
    nombre: perfil.nombre,
    apellido: perfil.apellido,
    nombrePreferido: perfil.nombrePreferido,
    telefono: perfil.telefono,
  });
  const [experienceForm, setExperienceForm] = useState<AjusteExperienciaForm>({
    horasPreferidas: perfil.horasPreferidas ?? '08:00',
    diasPreferencias: perfil.diasPreferencias ?? ['Lunes', 'Martes', 'MiÃ©rcoles', 'Jueves', 'Viernes'],
    zonaHoraria: perfil.zonaHoraria ?? 'GMT -5',
  });

  const fullName = useMemo(() => `${perfil.nombre} ${perfil.apellido}`.trim(), [perfil]);
  const phoneText = formatPhone(perfil);

  const openProfileEditor = () => {
    setProfileForm({
      nombre: perfil.nombre,
      apellido: perfil.apellido,
      nombrePreferido: perfil.nombrePreferido,
      telefono: perfil.telefono,
    });
    setIsProfileModalOpen(true);
  };

  const saveUser = (nextUser: Usuario) => {
    setUsuario(nextUser, token ?? 'mock-jwt-token-xyz');
  };

  const handleProfileSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    saveUser({ ...perfil, ...profileForm });
    setIsProfileModalOpen(false);
    toast.success('Perfil actualizado correctamente');
  };

  const toggleDay = (day: string) => {
    setExperienceForm((current) => {
      const hasDay = current.diasPreferencias.includes(day);

      return {
        ...current,
        diasPreferencias: hasDay
          ? current.diasPreferencias.filter((selectedDay) => selectedDay !== day)
          : [...current.diasPreferencias, day],
      };
    });
  };

  const startExperienceEdit = () => {
    setExperienceForm({
      horasPreferidas: perfil.horasPreferidas ?? '08:00',
      diasPreferencias: perfil.diasPreferencias ?? ['Lunes', 'Martes', 'MiÃ©rcoles', 'Jueves', 'Viernes'],
      zonaHoraria: perfil.zonaHoraria ?? 'GMT -5',
    });
    setIsEditingExperience(true);
  };

  const saveExperience = () => {
    saveUser({
      ...perfil,
      horasPreferidas: experienceForm.horasPreferidas,
      diasPreferencias: experienceForm.diasPreferencias,
      zonaHoraria: experienceForm.zonaHoraria,
    });
    setIsEditingExperience(false);
    toast.success('Ajuste de experiencia actualizado');
  };

  return (
    <DashboardPageShell
      title="Mi Perfil"
      breadcrumbs={['Panel', 'Mi Perfil']}
      description="Gestiona tu informaciÃ³n personal y preferencias de estudio."
      maxWidth="max-w-4xl"
      contentClassName="space-y-6"
    >

      <AppCard padding="lg">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <Avatar className="h-24 w-24">
            {perfil.avatarUrl && <AvatarImage src={perfil.avatarUrl} alt={fullName} />}
            <AvatarFallback className="bg-gray-900 text-2xl font-bold text-white">
              {getInitials(perfil) || <User size={32} />}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0 flex-1">
            <h2 className="text-2xl font-bold text-gray-900">{fullName}</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge className="h-8 rounded-full bg-gray-100 px-3 text-sm font-semibold text-gray-700 hover:bg-gray-100">
                <Phone size={14} />
                {phoneText}
              </Badge>
              <Badge className="h-8 rounded-full bg-gray-100 px-3 text-sm font-semibold text-gray-700 hover:bg-gray-100">
                <Mail size={14} />
                {perfil.email}
              </Badge>
            </div>

            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="font-semibold text-gray-600">Perfil completado</span>
                <span className="font-bold text-gray-900">{perfilCompletado}</span>
              </div>
              <AppProgress value={perfilCompletado} indicatorClassName="bg-gray-900" />
            </div>
          </div>
        </div>
      </AppCard>

      <AppCard padding="lg">
        <div className="mb-2 flex items-center justify-between gap-4">
          <h2 className="text-lg font-bold text-gray-900">Mis Datos</h2>
          <Button
            type="button"
            onClick={openProfileEditor}
            className="h-9 rounded-full bg-gray-900 px-5 font-semibold text-white hover:bg-gray-800"
          >
            Editar perfil
          </Button>
        </div>

        <div className="divide-y-0">
          <DataRow label="ID Usuario" value={perfil.id} />
          <DataRow label="Usuario" value={perfil.nombrePreferido} />
          <DataRow label="Celular" value={`${perfil.codigoPais ?? '+57'} ${perfil.telefono}`} />
          <DataRow label="Nombres" value={perfil.nombre} />
          <DataRow label="Apellidos" value={perfil.apellido} />
        </div>
      </AppCard>

      <AppCard padding="lg">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 className="text-lg font-bold text-gray-900">Ajuste de experiencia</h2>
          {isEditingExperience ? (
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsEditingExperience(false)}
                className="h-9 rounded-full px-5 font-semibold"
              >
                Cancelar
              </Button>
              <Button
                type="button"
                onClick={saveExperience}
                className="h-9 rounded-full bg-gray-900 px-5 font-semibold text-white hover:bg-gray-800"
              >
                Guardar Cambios
              </Button>
            </div>
          ) : (
            <Button
              type="button"
              onClick={startExperienceEdit}
              className="h-9 rounded-full bg-gray-900 px-5 font-semibold text-white hover:bg-gray-800"
            >
              Editar ajuste
            </Button>
          )}
        </div>

        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-3 border-b border-gray-100 pb-5 sm:grid-cols-[220px_1fr] sm:items-center">
            <span className="flex items-center gap-2 text-sm font-semibold text-gray-500">
              <Clock size={17} />
              Horas preferidas
            </span>
            {isEditingExperience ? (
              <Input
                type="time"
                value={experienceForm.horasPreferidas}
                onChange={(event) =>
                  setExperienceForm((current) => ({
                    ...current,
                    horasPreferidas: event.target.value,
                  }))
                }
                className="h-10 max-w-44 rounded-xl border-gray-200"
              />
            ) : (
              <span className="text-sm font-bold text-gray-900">
                {perfil.horasPreferidas ?? '08:00'}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 border-b border-gray-100 pb-5 sm:grid-cols-[220px_1fr] sm:items-start">
            <span className="flex items-center gap-2 text-sm font-semibold text-gray-500">
              <CalendarDays size={17} />
              DÃ­as de preferencias
            </span>
            {isEditingExperience ? (
              <div className="flex flex-wrap gap-2">
                {diasSemana.map((day) => {
                  const selected = experienceForm.diasPreferencias.includes(day);

                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => toggleDay(day)}
                      className={`rounded-full border px-3 py-1.5 text-sm font-semibold transition-colors ${
                        selected
                          ? 'border-gray-900 bg-gray-900 text-white'
                          : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            ) : (
              <span className="text-sm font-bold leading-relaxed text-gray-900">
                {(perfil.diasPreferencias ?? []).join(' ')}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-[220px_1fr] sm:items-center">
            <span className="text-sm font-semibold text-gray-500">
              Zona horaria elegida (GMT)
            </span>
            <Select
              value={isEditingExperience ? experienceForm.zonaHoraria : perfil.zonaHoraria ?? 'GMT -5'}
              onValueChange={(value) => {
                if (!isEditingExperience) return;
                setExperienceForm((current) => ({ ...current, zonaHoraria: value ?? 'GMT -5' }));
              }}
              disabled={!isEditingExperience}
            >
              <SelectTrigger className="h-10 w-44 rounded-xl border-gray-200 bg-white">
                <SelectValue placeholder="GMT -5" />
              </SelectTrigger>
              <SelectContent>
                {zonasHorarias.map((zone) => (
                  <SelectItem key={zone} value={zone}>
                    {zone}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </AppCard>

      {isProfileModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="editar-perfil-title"
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <h2 id="editar-perfil-title" className="text-lg font-bold text-gray-900">
                  Editar perfil
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Actualiza tus datos personales.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsProfileModalOpen(false)}
                aria-label="Cerrar editor"
                className="flex h-9 w-9 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleProfileSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label className="text-sm text-gray-700">Nombre</Label>
                  <Input
                    value={profileForm.nombre}
                    onChange={(event) =>
                      setProfileForm((current) => ({ ...current, nombre: event.target.value }))
                    }
                    className="h-10 rounded-xl border-gray-200"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-sm text-gray-700">Apellido</Label>
                  <Input
                    value={profileForm.apellido}
                    onChange={(event) =>
                      setProfileForm((current) => ({ ...current, apellido: event.target.value }))
                    }
                    className="h-10 rounded-xl border-gray-200"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-sm text-gray-700">Nombre Preferido</Label>
                  <Input
                    value={profileForm.nombrePreferido}
                    onChange={(event) =>
                      setProfileForm((current) => ({
                        ...current,
                        nombrePreferido: event.target.value,
                      }))
                    }
                    className="h-10 rounded-xl border-gray-200"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-sm text-gray-700">Celular/WhatsApp</Label>
                  <Input
                    value={profileForm.telefono}
                    onChange={(event) =>
                      setProfileForm((current) => ({ ...current, telefono: event.target.value }))
                    }
                    className="h-10 rounded-xl border-gray-200"
                    required
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsProfileModalOpen(false)}
                  className="h-10 rounded-full px-6 font-semibold"
                >
                  Cancelar
                </Button>
                <Button
                  type="submit"
                  className="h-10 rounded-full bg-gray-900 px-8 font-semibold text-white hover:bg-gray-800"
                >
                  Guardar Cambios
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardPageShell>
  );
}
