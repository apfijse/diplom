"use client"
import Image from 'next/image';

interface StarRatingProps {
  rating: number;
  onRate?: (rate: number) => void; 
}

export default function ImageRating({ rating, onRate }: StarRatingProps) {
  const roundedRating = Math.round(rating * 2) / 2;

  return (
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, i) => {
        const step = i + 1;

        let src = "/img/icons/stars/Vector.svg"; 
        if (roundedRating >= step) {
          src = "/img/icons/stars/Vector (1).svg"; 
        } else if (roundedRating === step - 0.5) {
          src = "/img/icons/stars/star-half-filled.svg";   
        }

        return (
          <Image 
            key={i}
            src={src}
            alt="star"
            width={18}
            height={18}
            className={onRate ? "cursor-pointer hover:scale-110 transition-transform" : ""}
            onClick={() => onRate && onRate(step)}
          />
        );
      })}
    </div>
  );
}