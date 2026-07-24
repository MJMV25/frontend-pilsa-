'use client';

import Link from 'next/link';

interface PilsaLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

const sizes = {
  sm: { icon: 20, text: 'text-lg' },
  md: { icon: 28, text: 'text-2xl' },
  lg: { icon: 36, text: 'text-3xl' },
};

export function PilsaLogo({ size = 'md', showText = true }: PilsaLogoProps) {
  const { icon, text } = sizes[size];

  return (
    <Link href="/inicio" className="flex items-center gap-2 select-none">
      {/* Chat bubble icon split into 4 colors */}
      <svg
        width={icon}
        height={icon}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Top-left quadrant — Yellow */}
        <path
          d="M2 6C2 3.79 3.79 2 6 2H16V16H2V6Z"
          fill="#F5C518"
        />
        {/* Top-right quadrant — Magenta */}
        <path
          d="M16 2H26C28.21 2 30 3.79 30 6V16H16V2Z"
          fill="#E91E8C"
        />
        {/* Bottom-right quadrant — Purple */}
        <path
          d="M16 16H30V24C30 26.21 28.21 28 26 28H20L16 32V16Z"
          fill="#4A154B"
        />
        {/* Bottom-left quadrant — Blue */}
        <path
          d="M2 16H16V32L12 28H6C3.79 28 2 26.21 2 24V16Z"
          fill="#1565C0"
        />
      </svg>
      {showText && (
        <span className={`${text} font-bold text-black tracking-tight`}>
          Pilsa
        </span>
      )}
    </Link>
  );
}
