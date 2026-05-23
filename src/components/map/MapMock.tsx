import type { Jewelry } from "../../types";
import Icon from "../ui/Icon";

interface MapMockProps {
  jewelries: Jewelry[];
  selectedId?: string;
  onSelect?: (id: string) => void;
  className?: string;
}

/**
 * Visual mock of a map. Distributes pins on an SVG-like layout
 * using lat/lon scaled into the container. No external dependencies.
 */
export default function MapMock({
  jewelries,
  selectedId,
  onSelect,
  className = "",
}: MapMockProps) {
  const lats = jewelries.map((j) => j.latitude);
  const lons = jewelries.map((j) => j.longitude);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLon = Math.min(...lons);
  const maxLon = Math.max(...lons);

  const scale = (val: number, min: number, max: number) =>
    max === min ? 50 : ((val - min) / (max - min)) * 80 + 10;

  return (
    <div
      className={`relative rounded-2xl overflow-hidden border border-light-gray bg-gradient-to-br from-[#EAF1F4] to-[#F7F2E6] ${className}`}
      aria-label="Mapa de joyerías"
    >
      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "linear-gradient(rgba(74,74,74,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(74,74,74,0.08) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      {/* Decorative roads */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-0 right-0 h-1 bg-white/70" />
        <div className="absolute top-2/3 left-0 right-0 h-1 bg-white/70" />
        <div className="absolute left-1/4 top-0 bottom-0 w-1 bg-white/70" />
        <div className="absolute left-3/4 top-0 bottom-0 w-1 bg-white/70" />
      </div>

      {/* You-are-here */}
      <div
        className="absolute z-10"
        style={{ left: "50%", top: "50%", transform: "translate(-50%, -50%)" }}
      >
        <div className="relative">
          <span className="absolute inset-0 w-10 h-10 -m-3 rounded-full bg-gold/20 animate-ping" />
          <span className="relative w-4 h-4 block rounded-full bg-gold border-2 border-white shadow-md" />
        </div>
      </div>

      {/* Pins */}
      {jewelries.map((j) => {
        const x = scale(j.longitude, minLon, maxLon);
        const y = 100 - scale(j.latitude, minLat, maxLat);
        const active = selectedId === j.id;
        return (
          <button
            key={j.id}
            type="button"
            onClick={() => onSelect?.(j.id)}
            className={`absolute z-20 -translate-x-1/2 -translate-y-full transition-transform ${
              active ? "scale-110" : "hover:scale-105"
            }`}
            style={{ left: `${x}%`, top: `${y}%` }}
            aria-label={`Ver ${j.name}`}
          >
            <div
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full shadow-card ${
                active ? "bg-gold text-carbon" : "bg-carbon text-cream"
              }`}
            >
              <Icon name="location_on" filled className="text-[18px]" />
              <span className="text-xs font-semibold whitespace-nowrap max-w-[120px] truncate">
                {j.name}
              </span>
            </div>
            <div
              className={`w-2 h-2 mx-auto -mt-0.5 rotate-45 ${
                active ? "bg-gold" : "bg-carbon"
              }`}
            />
          </button>
        );
      })}

      {/* Compass */}
      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur rounded-full p-2 shadow-soft">
        <Icon name="explore" className="text-carbon text-[18px]" />
      </div>
    </div>
  );
}
