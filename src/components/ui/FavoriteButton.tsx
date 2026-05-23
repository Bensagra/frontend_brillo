import Icon from "./Icon";

interface FavoriteButtonProps {
  active: boolean;
  onClick: (e: React.MouseEvent) => void;
  size?: "sm" | "md" | "lg";
  variant?: "floating" | "inline";
  label?: string;
}

export default function FavoriteButton({
  active,
  onClick,
  size = "md",
  variant = "floating",
  label,
}: FavoriteButtonProps) {
  const sizeMap = {
    sm: "w-8 h-8 text-[18px]",
    md: "w-10 h-10 text-[20px]",
    lg: "w-12 h-12 text-[24px]",
  };

  if (variant === "inline") {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={active ? "Quitar de favoritos" : "Guardar"}
        aria-pressed={active}
        className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full border border-light-gray bg-white text-carbon font-semibold hover:border-carbon transition-colors"
      >
        <Icon
          name="favorite"
          filled={active}
          className={active ? "text-closed-red text-[20px]" : "text-carbon text-[20px]"}
        />
        {label ?? (active ? "Guardado" : "Guardar")}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={active ? "Quitar de favoritos" : "Agregar a favoritos"}
      aria-pressed={active}
      className={`flex items-center justify-center rounded-full bg-white/95 backdrop-blur shadow-soft transition-transform hover:scale-110 active:scale-95 ${sizeMap[size]}`}
    >
      <Icon
        name="favorite"
        filled={active}
        className={active ? "text-closed-red" : "text-carbon"}
      />
    </button>
  );
}
