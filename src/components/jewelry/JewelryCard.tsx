import { Link } from "react-router-dom";
import type { Jewelry } from "../../types";
import { formatDistance } from "../../utils/format";
import StatusBadge from "../ui/StatusBadge";
import RatingStars from "../ui/RatingStars";
import FavoriteButton from "../ui/FavoriteButton";
import { useFavorites } from "../../context/FavoritesContext";

interface JewelryCardProps {
  jewelry: Jewelry;
  variant?: "vertical" | "horizontal";
}

export default function JewelryCard({ jewelry, variant = "vertical" }: JewelryCardProps) {
  const { isJewelryFavorite, toggleJewelry } = useFavorites();
  const fav = isJewelryFavorite(jewelry.id);

  if (variant === "horizontal") {
    return (
      <Link
        to={`/joyerias/${jewelry.id}`}
        className="flex gap-3 bg-white p-3 rounded-2xl shadow-soft border border-light-gray/50 hover:shadow-card transition-shadow"
      >
        <div className="w-24 h-24 shrink-0 rounded-xl overflow-hidden bg-light-gray">
          <img
            src={jewelry.image}
            alt={jewelry.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="flex-1 min-w-0 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-2">
              <h4 className="font-display text-lg text-carbon leading-tight truncate">
                {jewelry.name}
              </h4>
              <StatusBadge isOpen={jewelry.isOpen} />
            </div>
            <RatingStars rating={jewelry.rating} reviewsCount={jewelry.reviewsCount} />
          </div>
          <div className="flex items-center justify-between text-xs text-text-gray">
            <span className="flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-gold inline-block" />
              {formatDistance(jewelry.distance)}
            </span>
            <span className="truncate">{jewelry.specialties[0]}</span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <article className="bg-white rounded-2xl overflow-hidden shadow-soft border border-light-gray/50 hover:shadow-card transition-shadow group">
      <div className="relative h-48 overflow-hidden">
        <img
          src={jewelry.image}
          alt={jewelry.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-carbon/60 to-transparent" />
        <div className="absolute top-3 left-3">
          <StatusBadge isOpen={jewelry.isOpen} />
        </div>
        <div className="absolute top-3 right-3">
          <FavoriteButton
            active={fav}
            size="sm"
            onClick={(e) => {
              e.preventDefault();
              toggleJewelry(jewelry.id);
            }}
          />
        </div>
        <div className="absolute bottom-3 left-3 right-3 text-cream">
          <h3 className="font-display text-xl leading-tight">{jewelry.name}</h3>
          <p className="text-xs text-cream/80">{jewelry.shortAddress}</p>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <RatingStars rating={jewelry.rating} reviewsCount={jewelry.reviewsCount} />
          <span className="text-xs text-text-gray font-semibold">
            {formatDistance(jewelry.distance)}
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {jewelry.specialties.slice(0, 3).map((s) => (
            <span
              key={s}
              className="text-[11px] px-2 py-0.5 rounded-full bg-cream border border-light-gray text-text-gray"
            >
              {s}
            </span>
          ))}
        </div>
        <Link
          to={`/joyerias/${jewelry.id}`}
          className="block w-full text-center bg-carbon text-cream text-sm font-semibold py-2.5 rounded-full hover:bg-carbon/90 transition-colors"
        >
          Ver local
        </Link>
      </div>
    </article>
  );
}
