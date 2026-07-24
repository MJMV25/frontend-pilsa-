import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    template: '%s | Pilsa',
    default: 'Pilsa - Plataforma de E-Learning',
  },
  description: 'Aprende con los mejores cursos en línea en Pilsa, tu plataforma de e-learning.',
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex">
      {/* Left panel - decorative image */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1200&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Right panel - form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-sm">
          {children}
        </div>
      </div>
    </div>
  );
}
