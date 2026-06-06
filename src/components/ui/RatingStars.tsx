import { Star, StarHalf } from "lucide-react";

interface RatingStarsProps {
  rating: number;
  maxRating?: number;
  size?: number;
  showText?: boolean;
}

export default function RatingStars({
  rating,
  maxRating = 5,
  size = 16,
  showText = true,
}: RatingStarsProps) {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.4; // If 0.4 or higher, show half star

  for (let i = 1; i <= maxRating; i++) {
    if (i <= fullStars) {
      stars.push(
        <Star
          key={i}
          size={size}
          className="text-amber-500 fill-amber-500"
        />
      );
    } else if (i === fullStars + 1 && hasHalfStar) {
      stars.push(
        <StarHalf
          key={i}
          size={size}
          className="text-amber-500 fill-amber-500"
        />
      );
    } else {
      stars.push(
        <Star
          key={i}
          size={size}
          className="text-slate-200 fill-slate-200"
        />
      );
    }
  }

  return (
    <div className="flex items-center space-x-1.5">
      <div className="flex items-center">{stars}</div>
      {showText && (
        <span className="text-sm font-semibold text-slate-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200/50">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
}
