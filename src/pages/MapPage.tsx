import { useCallback, useEffect, useMemo, useState } from "react";
import SearchBar from "../components/ui/SearchBar";
import FilterChips from "../components/ui/FilterChips";
import MapMock from "../components/map/MapMock";
import JewelryMapCard from "../components/jewelry/JewelryMapCard";
import LoadingState from "../components/ui/LoadingState";
import ErrorState from "../components/ui/ErrorState";
import { JewelriesAPI } from "../api/services";
import { useAsync } from "../hooks/useAsync";

const FILTERS = [
  { id: "open", label: "Abierto ahora" },
  { id: "top", label: "Mejor valoradas" },
  { id: "alianzas", label: "Alianzas" },
  { id: "oro", label: "Oro" },
  { id: "plata", label: "Plata" },
  { id: "reparaciones", label: "Reparaciones" },
];

export default function MapPage() {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<string[]>([]);
  const [selectedId, setSelectedId] = useState<string | undefined>(undefined);

  const jewelriesQuery = useAsync(
    useCallback(
      () => JewelriesAPI.list({ q: query.trim() || undefined }),
      [query]
    ),
    [query]
  );

  const all = jewelriesQuery.data ?? [];

  const filtered = useMemo(() => {
    let result = all.filter((j) => {
      if (filters.includes("open") && !j.isOpen) return false;
      if (
        filters.includes("alianzas") &&
        !j.specialties.some((s) => s.toLowerCase().includes("alianza"))
      )
        return false;
      if (
        filters.includes("oro") &&
        !j.specialties.some((s) => s.toLowerCase().includes("oro"))
      )
        return false;
      if (
        filters.includes("plata") &&
        !j.specialties.some((s) => s.toLowerCase().includes("plata"))
      )
        return false;
      if (
        filters.includes("reparaciones") &&
        !j.specialties.some((s) => s.toLowerCase().includes("repar"))
      )
        return false;
      return true;
    });
    if (filters.includes("top")) {
      result = [...result].sort((a, b) => b.rating - a.rating);
    }
    return result;
  }, [all, filters]);

  useEffect(() => {
    if (!selectedId && filtered.length > 0) {
      setSelectedId(filtered[0].id);
    }
  }, [filtered, selectedId]);

  const toggleFilter = (id: string) =>
    setFilters((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  return (
    <div className="max-w-7xl mx-auto">
      <div className="px-4 md:px-8 pt-4 md:pt-6 bg-cream sticky top-[57px] md:top-[65px] z-30">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Buscá por nombre, especialidad..."
        />
        <div className="py-3">
          <FilterChips
            filters={FILTERS}
            selected={filters}
            onToggle={toggleFilter}
          />
        </div>
      </div>

      {jewelriesQuery.loading && all.length === 0 ? (
        <LoadingState message="Cargando mapa…" />
      ) : jewelriesQuery.error ? (
        <ErrorState
          message={jewelriesQuery.error.message}
          onRetry={jewelriesQuery.refetch}
        />
      ) : (
        <>
          {/* Mobile */}
          <div className="md:hidden">
            <div className="px-4">
              <MapMock
                jewelries={filtered}
                selectedId={selectedId}
                onSelect={setSelectedId}
                className="h-[340px]"
              />
            </div>
            <div className="mt-4 pl-4 pb-6">
              <h2 className="font-display text-lg text-carbon mb-3">
                {filtered.length} joyerías cerca
              </h2>
              <div className="overflow-x-auto no-scrollbar -mx-4 px-4">
                <div className="flex gap-3 pr-4">
                  {filtered.map((j) => (
                    <JewelryMapCard
                      key={j.id}
                      jewelry={j}
                      active={selectedId === j.id}
                      onSelect={() => setSelectedId(j.id)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Desktop */}
          <div className="hidden md:grid md:grid-cols-[420px_1fr] gap-6 px-8 pb-10">
            <div className="max-h-[calc(100vh-220px)] overflow-y-auto pr-2 space-y-3">
              <p className="text-sm text-text-gray font-semibold mb-2">
                {filtered.length} resultados
              </p>
              {filtered.map((j) => (
                <JewelryMapCard
                  key={j.id}
                  jewelry={j}
                  active={selectedId === j.id}
                  onSelect={() => setSelectedId(j.id)}
                />
              ))}
            </div>
            <div className="sticky top-[180px] h-[calc(100vh-220px)]">
              <MapMock
                jewelries={filtered}
                selectedId={selectedId}
                onSelect={setSelectedId}
                className="h-full"
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
