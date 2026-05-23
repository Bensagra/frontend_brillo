import { useCallback, useState } from "react";
import { useFavorites } from "../context/FavoritesContext";
import ProductCard from "../components/product/ProductCard";
import JewelryCard from "../components/jewelry/JewelryCard";
import EmptyState from "../components/ui/EmptyState";
import LoadingState from "../components/ui/LoadingState";
import ErrorState from "../components/ui/ErrorState";
import { JewelriesAPI, ProductsAPI } from "../api/services";
import { useAsync } from "../hooks/useAsync";

type Tab = "products" | "jewelries";

export default function Favorites() {
  const [tab, setTab] = useState<Tab>("products");
  const fav = useFavorites();

  const jewelriesQuery = useAsync(
    useCallback(() => JewelriesAPI.list(), []),
    []
  );
  const productsQuery = useAsync(
    useCallback(() => ProductsAPI.list(), []),
    []
  );

  const loading = jewelriesQuery.loading || productsQuery.loading;
  const error = jewelriesQuery.error ?? productsQuery.error;

  const favProducts = (productsQuery.data ?? []).filter((p) =>
    fav.products.includes(p.id)
  );
  const favJewelries = (jewelriesQuery.data ?? []).filter((j) =>
    fav.jewelries.includes(j.id)
  );

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-6 md:py-10">
      <header className="mb-6">
        <h1 className="font-display text-3xl md:text-4xl text-carbon">
          Tus favoritos
        </h1>
        <p className="text-text-gray text-sm">
          Productos y joyerías que guardaste para más tarde.
        </p>
      </header>

      <div className="inline-flex bg-white border border-light-gray rounded-full p-1 mb-6">
        <button
          type="button"
          onClick={() => setTab("products")}
          className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
            tab === "products"
              ? "bg-carbon text-cream"
              : "text-text-gray hover:text-carbon"
          }`}
        >
          Productos ({favProducts.length})
        </button>
        <button
          type="button"
          onClick={() => setTab("jewelries")}
          className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
            tab === "jewelries"
              ? "bg-carbon text-cream"
              : "text-text-gray hover:text-carbon"
          }`}
        >
          Joyerías ({favJewelries.length})
        </button>
      </div>

      {loading ? (
        <LoadingState />
      ) : error ? (
        <ErrorState
          message={error.message}
          onRetry={() => {
            jewelriesQuery.refetch();
            productsQuery.refetch();
          }}
        />
      ) : tab === "products" ? (
        favProducts.length === 0 ? (
          <EmptyState
            icon="favorite_border"
            title="Sin productos guardados"
            description="Tocá el ícono de corazón en cualquier pieza para guardarla acá."
            actionLabel="Explorar productos"
            actionTo="/"
          />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {favProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )
      ) : favJewelries.length === 0 ? (
        <EmptyState
          icon="storefront"
          title="Sin joyerías guardadas"
          description="Guardá tus locales favoritos para volver fácilmente."
          actionLabel="Ver el mapa"
          actionTo="/mapa"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {favJewelries.map((j) => (
            <JewelryCard key={j.id} jewelry={j} />
          ))}
        </div>
      )}
    </div>
  );
}
