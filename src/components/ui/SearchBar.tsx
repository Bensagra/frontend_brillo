import Icon from "./Icon";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  onLocationClick?: () => void;
  locationLabel?: string;
  variant?: "default" | "hero";
}

export default function SearchBar({
  value,
  onChange,
  placeholder = "Buscar joyerías, alianzas, anillos, relojes…",
  onLocationClick,
  locationLabel = "Cerca de mí",
  variant = "default",
}: SearchBarProps) {
  const isHero = variant === "hero";

  return (
    <div
      className={`flex items-center bg-white border border-light-gray/80 ${
        isHero ? "rounded-full p-1.5 shadow-card" : "rounded-2xl px-4 py-2 shadow-soft"
      }`}
    >
      <div className="flex items-center flex-1 px-3">
        <Icon name="search" className="text-text-gray mr-2 text-[20px]" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-label="Buscar"
          className={`w-full bg-transparent border-none focus:outline-none text-text-gray placeholder:text-text-gray/60 ${
            isHero ? "py-3 text-base" : "py-2 text-sm"
          }`}
        />
      </div>
      <div className="w-px h-6 bg-light-gray" />
      <button
        type="button"
        onClick={onLocationClick}
        className={`flex items-center gap-1 text-carbon font-semibold whitespace-nowrap hover:text-gold transition-colors ${
          isHero ? "px-4 py-3 text-sm" : "px-3 py-2 text-xs"
        }`}
      >
        <Icon name="near_me" className="text-[18px]" />
        {locationLabel}
      </button>
    </div>
  );
}
