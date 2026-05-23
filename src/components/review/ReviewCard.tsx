import type { Review } from "../../types";
import RatingStars from "../ui/RatingStars";

interface ReviewCardProps {
  review: Review;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <article className="bg-white rounded-2xl p-5 border border-light-gray shadow-soft">
      <header className="flex items-center gap-3 mb-3">
        <img
          src={review.avatar}
          alt={review.author}
          className="w-10 h-10 rounded-full object-cover bg-light-gray"
          loading="lazy"
        />
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-carbon truncate">{review.author}</p>
          <p className="text-xs text-text-gray">{review.date}</p>
        </div>
        <RatingStars rating={review.rating} showValue={false} />
      </header>
      <p className="text-sm text-text-gray leading-relaxed">{review.comment}</p>
    </article>
  );
}
