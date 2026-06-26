import React from 'react';
import { Star, StarHalf } from 'lucide-react';

interface ReviewStarsProps {
  rating: number;
  maxStars?: number;
  size?: number;
}

export const ReviewStars: React.FC<ReviewStarsProps> = ({
  rating,
  maxStars = 5,
  size = 16
}) => {
  const stars = [];
  const fullStarsCount = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.4 && rating % 1 < 0.9;
  const isCloseToNext = rating % 1 >= 0.9;

  const displayFullStars = isCloseToNext ? fullStarsCount + 1 : fullStarsCount;

  for (let i = 1; i <= maxStars; i++) {
    if (i <= displayFullStars) {
      stars.push(
        <Star
          key={i}
          size={size}
          className="fill-amber-400 text-amber-400"
        />
      );
    } else if (i === displayFullStars + 1 && hasHalfStar && !isCloseToNext) {
      stars.push(
        <StarHalf
          key={i}
          size={size}
          className="fill-amber-400 text-amber-400"
        />
      );
    } else {
      stars.push(
        <Star
          key={i}
          size={size}
          className="text-slate-300 dark:text-slate-600"
        />
      );
    }
  }

  return <div className="flex gap-0.5 items-center">{stars}</div>;
};
