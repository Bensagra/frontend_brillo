import Icon from "./Icon";

interface RatingStarsProps {
  rating: number;
  size?: "sm" | "md" | "lg";
  showValue?: boolean;
  reviewsCount?: number;
}

export default function RatingStars({
  rating,
  size = "sm",
  showValue = true,
  reviewsCount,
}: RatingStarsProps) {
  const sizeMap = { sm: "text-[14px]", md: "text-[18px]", lg: "text-[22px]" };
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className="flex items-center gap-1">
      <div className="flex">
        {stars.map((s) => (
          <Icon
            key={s}
            name="star"
            filled={s <= Math.round(rating)}
            className={`${sizeMap[size]} ${
              s <= Math.round(rating) ? "text-gold" : "text-light-gray"
            }`}
          />
        ))}
      </div>
      {showValue && (
        <span className="text-sm text-text-gray font-medium">
          {rating.toFixed(1)}
          {reviewsCount !== undefined && (
            <span className="text-text-gray/70"> ({reviewsCount})</span>
          )}
        </span>
      )}
    </div>
  );
}
