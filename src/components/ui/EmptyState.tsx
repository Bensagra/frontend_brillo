import { Link } from "react-router-dom";
import Icon from "./Icon";

interface EmptyStateProps {
  icon?: string;
  title: string;
  description?: string;
  actionLabel?: string;
  actionTo?: string;
}

export default function EmptyState({
  icon = "auto_awesome",
  title,
  description,
  actionLabel,
  actionTo,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6">
      <div className="w-20 h-20 rounded-full bg-cream border border-light-gray flex items-center justify-center mb-5">
        <Icon name={icon} className="text-[32px] text-gold" />
      </div>
      <h3 className="font-display text-2xl text-carbon mb-2">{title}</h3>
      {description && (
        <p className="text-text-gray max-w-sm mb-6">{description}</p>
      )}
      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="inline-flex items-center gap-2 bg-carbon text-cream px-6 py-3 rounded-full font-semibold hover:bg-carbon/90 transition-colors"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
