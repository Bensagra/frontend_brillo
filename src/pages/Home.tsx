import { useCallback, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import SearchBar from "../components/ui/SearchBar";
import CategoryChips from "../components/ui/CategoryChips";
import JewelryCard from "../components/jewelry/JewelryCard";
import ProductCard from "../components/product/ProductCard";
import LoadingState from "../components/ui/LoadingState";
import ErrorState from "../components/ui/ErrorState";
import { JewelriesAPI, ProductsAPI } from "../api/services";
import { useAsync } from "../hooks/useAsync";
import type { CategoryId } from "../types";
import Icon from "../components/ui/Icon";

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const initialCat = (searchParams.get("cat") as CategoryId | null) ?? null;

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | null>(
    initialCat
  );

  const jewelriesQuery = useAsync(
    useCallback(
      () =>
        JewelriesAPI.list({
          q: query.trim() || undefined,
          category: selectedCategory ?? undefined,
        }),
      [query, selectedCategory]
    ),
    [query, selectedCategory]
  );

  const productsQuery = useAsync(
    useCallback(
      () =>
        ProductsAPI.list({
          q: query.trim() || undefined,
          category: selectedCategory ?? undefined,
          featured: true,
        }),
      [query, selectedCategory]
    ),
    [query, selectedCategory]
  );

  const handleCategorySelect = (id: CategoryId | null) => {
    setSelectedCategory(id);
    const next = new URLSearchParams(searchParams);
    if (id) next.set("cat", id);
    else next.delete("cat");
    setSearchParams(next, { replace: true });
  };

  const jewelries = jewelriesQuery.data ?? [];
  const products = productsQuery.data ?? [];
  const nearbyJewelries = [...jewelries].sort(
    (a, b) => a.distance - b.distance
  );

  return (
    <div className="max-w-7xl mx-auto">
      {/* Hero (desktop) + mobile search */}
      <section className="relative">
        <div className="hidden md:block relative h-[460px] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=2000&q=80"
            alt="Joyería elegante"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-carbon/70 via-carbon/40 to-carbon/20" />
          <div className="relative h-full max-w-3xl mx-auto px-6 flex flex-col items-center justify-center text-center">
            <span className="text-gold text-xs uppercase tracking-[0.3em] mb-3">
              Brilla · joyerías cerca tuyo
            </span>
            <h1 className="font-display text-4xl md:text-5xl text-cream font-bold leading-tight mb-6">
              Encontrá la joya perfecta cerca tuyo
            </h1>
            <div className="w-full">
              <SearchBar value={query} onChange={setQuery} variant="hero" />
            </div>
          </div>
        </div>

        {/* Mobile search */}
        <div className="md:hidden px-4 pt-4 pb-2">
          <SearchBar value={query} onChange={setQuery} />
        </div>
      </section>

      {/* Categories */}
      <section className="px-4 md:px-8 pt-4 md:pt-10">
        <div className="md:flex md:items-end md:justify-between mb-3">
          <h2 className="hidden md:block font-display text-2xl text-carbon">
            Explorá por categoría
          </h2>
          {selectedCategory && (
            <button
              type="button"
              onClick={() => handleCategorySelect(null)}
              className="text-xs font-semibold text-gold underline"
            >
              Limpiar filtro
            </button>
          )}
        </div>
        <CategoryChips
          selected={selectedCategory}
          onSelect={handleCategorySelect}
        />
      </section>

      {/* Joyerías cerca tuyo */}
      <section className="px-4 md:px-8 pt-8">
        <div className="flex items-end justify-between mb-4">
          <div>
            <h2 className="font-display text-2xl md:text-3xl text-carbon">
              Joyerías cerca tuyo
            </h2>
            <p className="text-sm text-text-gray hidden md:block">
              Talleres y boutiques curados en tu zona.
            </p>
          </div>
          <Link
            to="/mapa"
            className="text-sm font-semibold text-carbon flex items-center gap-1 hover:text-gold transition-colors"
          >
            <Icon name="map" className="text-[18px]" /> Ver mapa
          </Link>
        </div>

        {jewelriesQuery.loading ? (
          <LoadingState message="Buscando joyerías cerca…" />
        ) : jewelriesQuery.error ? (
          <ErrorState
            message={jewelriesQuery.error.message}
            onRetry={jewelriesQuery.refetch}
          />
        ) : nearbyJewelries.length === 0 ? (
          <p className="text-text-gray text-sm py-6">
            No encontramos joyerías que coincidan con tu búsqueda.
          </p>
        ) : (
          <>
            <div className="md:hidden flex flex-col gap-3">
              {nearbyJewelries.slice(0, 4).map((j) => (
                <JewelryCard key={j.id} jewelry={j} variant="horizontal" />
              ))}
            </div>
            <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-6">
              {nearbyJewelries.slice(0, 6).map((j) => (
                <JewelryCard key={j.id} jewelry={j} />
              ))}
            </div>
          </>
        )}
      </section>

      {/* Productos destacados */}
      <section className="px-4 md:px-8 py-10">
        <div className="flex items-end justify-between mb-4">
          <h2 className="font-display text-2xl md:text-3xl text-carbon">
            Productos destacados
          </h2>
          <span className="hidden md:block text-xs text-text-gray">
            {products.length} piezas
          </span>
        </div>

        {productsQuery.loading ? (
          <LoadingState message="Cargando productos…" />
        ) : productsQuery.error ? (
          <ErrorState
            message={productsQuery.error.message}
            onRetry={productsQuery.refetch}
          />
        ) : products.length === 0 ? (
          <p className="text-text-gray text-sm py-6">
            No hay productos destacados para esta búsqueda.
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>

      {/* CTA Publicar joyería */}
      <section className="px-4 md:px-8 pb-12">
        <div className="relative overflow-hidden rounded-3xl bg-carbon text-cream p-8 md:p-12 flex flex-col md:flex-row md:items-center gap-6">
          <div className="flex-1">
            <span className="text-gold text-xs uppercase tracking-[0.3em] mb-2 block">
              Sos joyería
            </span>
            <h3 className="font-display text-2xl md:text-3xl mb-2">
              Sumá tu local a Brilla
            </h3>
            <p className="text-cream/70 max-w-md text-sm">
              Mostrá tus piezas, recibí consultas por WhatsApp y crecé con
              nuevos clientes cerca tuyo.
            </p>
          </div>
          <Link
            to="/publicar"
            className="inline-flex items-center justify-center gap-2 bg-gold text-carbon font-semibold px-6 py-3 rounded-full hover:bg-gold/90 transition-colors"
          >
            <Icon name="storefront" className="text-[20px]" />
            Publicar mi joyería
          </Link>
        </div>
      </section>
    </div>
  );
}
