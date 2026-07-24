'use client';

import { Star, StarHalf } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RatingStarsProps {
  value: number;
  size?: number;
  className?: string;
}

export function RatingStars({ value, size = 16, className }: RatingStarsProps) {
  const fullStars = Math.floor(value);
  const hasHalfStar = value % 1 >= 0.5 && fullStars < 5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div
      className={cn('flex gap-1 text-pilsa-yellow', className)}
      aria-label={`${value} de 5 estrellas`}
    >
      {Array.from({ length: fullStars }, (_, index) => (
        <Star key={`full-${index}`} size={size} fill="currentColor" />
      ))}
      {hasHalfStar && <StarHalf size={size} fill="currentColor" />}
      {Array.from({ length: emptyStars }, (_, index) => (
        <Star key={`empty-${index}`} size={size} className="text-gray-200" />
      ))}
    </div>
  );
}
