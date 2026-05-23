import { Link } from "react-router-dom";
import type { Jewelry } from "../../types";
import { formatDistance, mapsLink } from "../../utils/format";
import RatingStars from "../ui/RatingStars";
import StatusBadge from "../ui/StatusBadge";
import Icon from "../ui/Icon";

interface JewelryMapCardProps {
  jewelry: Jewelry;
  active?: boolean;
  onSelect?: () => void;
}

export default function JewelryMapCard({ jewelry, active, onSelect }: JewelryMapCardProps) {
  return (
    <div
      className={`bg-white rounded-2xl border p-3 shrink-0 w-72 md:w-auto transition-all cursor-pointer ${
        active ? "border-gold shadow-card" : "border-light-gray shadow-soft hover:shadow-card"
      }`}
      onClick={onSelect}
    >
      <div className="flex gap-3 mb-3">
        <div className="w-20 h-20 shrink-0 rounded-xl overflow-hidden bg-light-gray">
          <img
            src={jewelry.image}
            alt={jewelry.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h4 className="font-display text-base text-carbon truncate">
              {jewelry.name}
            </h4>
            <StatusBadge isOpen={jewelry.isOpen} />
          </div>
          <p className="text-xs text-text-gray truncate">{jewelry.shortAddress}</p>
          <div className="mt-1 flex items-center gap-2">
            <RatingStars rating={jewelry.rating} showValue={false} />
            <span className="text-[11px] text-text-gray">
              · {formatDistance(jewelry.distance)}
            </span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <a
          href={mapsLink(jewelry.address)}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="flex items-center justify-center gap-1 text-xs font-semibold bg-cream text-carbon border border-light-gray rounded-full py-2 hover:border-carbon transition-colors"
        >
          <Icon name="directions" className="text-[16px]" />
          Cómo llegar
        </a>
        <Link
          to={`/joyerias/${jewelry.id}`}
          onClick={(e) => e.stopPropagation()}
          className="flex items-center justify-center gap-1 text-xs font-semibold bg-carbon text-cream rounded-full py-2 hover:bg-carbon/90 transition-colors"
        >
          Ver local
        </Link>
      </div>
    </div>
  );
}
