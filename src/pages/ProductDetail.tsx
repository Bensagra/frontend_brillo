import { useCallback, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ProductsAPI } from "../api/services";
import { useAsync } from "../hooks/useAsync";
import { formatPrice, whatsappLink } from "../utils/format";
import FavoriteButton from "../components/ui/FavoriteButton";
import ProductCard from "../components/product/ProductCard";
import EmptyState from "../components/ui/EmptyState";
import LoadingState from "../components/ui/LoadingState";
import ErrorState from "../components/ui/ErrorState";
import Icon from "../components/ui/Icon";
import { useFavorites } from "../context/FavoritesContext";

export default function ProductDetail() {
  const { id = "" } = useParams();
  const { isProductFavorite, toggleProduct } = useFavorites();
  const [activeImage, setActiveImage] = useState(0);

  const productQuery = useAsync(
    useCallback(() => ProductsAPI.get(id), [id]),
    [id]
  );

  const similarQuery = useAsync(
    useCallback(() => ProductsAPI.similar(id), [id]),
    [id]
  );

  if (productQuery.loading) return <LoadingState message="Cargando producto…" />;

  if (productQuery.error) {
    if (productQuery.error.message.toLowerCase().includes("not found")) {
      return (
        <EmptyState
          icon="search_off"
          title="Producto no encontrado"
          description="No pudimos encontrar este producto."
          actionLabel="Volver al inicio"
          actionTo="/"
        />
      );
    }
    return (
      <ErrorState
        message={productQuery.error.message}
        onRetry={productQuery.refetch}
      />
    );
  }

  const product = productQuery.data;
  if (!product) return null;

  const jewelry = product.jewelry;
  const fav = isProductFavorite(product.id);
  const gallery = product.gallery.length > 0 ? product.gallery : [product.image];
  const similar = similarQuery.data ?? [];

  return (
    <article className="max-w-6xl mx-auto px-4 md:px-8 py-6">
      <Link
        to="/"
        className="inline-flex items-center gap-1 text-sm text-text-gray hover:text-carbon mb-4"
      >
        <Icon name="arrow_back" className="text-[18px]" /> Volver
      </Link>

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <div className="relative aspect-square rounded-3xl overflow-hidden bg-light-gray mb-3">
            <img
              src={gallery[activeImage]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.isFeatured && (
              <span className="absolute top-4 left-4 bg-gold text-carbon text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
                Destacado
              </span>
            )}
          </div>
          {gallery.length > 1 && (
            <div className="flex gap-2">
              {gallery.map((img, idx) => (
                <button
                  key={img + idx}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  className={`relative aspect-square w-20 rounded-xl overflow-hidden border-2 transition-all ${
                    activeImage === idx
                      ? "border-carbon"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                  aria-label={`Imagen ${idx + 1}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="text-xs uppercase tracking-widest text-gold font-semibold mb-2">
            {product.category}
          </p>
          <h1 className="font-display text-3xl md:text-4xl text-carbon mb-3">
            {product.name}
          </h1>
          <p className="text-2xl font-semibold text-carbon mb-2">
            {formatPrice(product.price ?? undefined)}
          </p>
          <p className="text-sm text-text-gray mb-6">
            {product.material} · {product.availability}
          </p>

          <p className="text-text-gray leading-relaxed mb-6">
            {product.description}
          </p>

          {jewelry && (
            <Link
              to={`/joyerias/${jewelry.id}`}
              className="flex items-center gap-3 p-3 rounded-2xl bg-cream border border-light-gray hover:border-carbon transition-colors mb-6"
            >
              <img
                src={jewelry.image}
                alt={jewelry.name}
                className="w-12 h-12 rounded-xl object-cover"
              />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-text-gray">Publicado por</p>
                <p className="font-semibold text-carbon truncate">
                  {jewelry.name}
                </p>
              </div>
              <Icon name="arrow_forward" className="text-text-gray" />
            </Link>
          )}

          <div className="flex flex-col sm:flex-row gap-3">
            {jewelry && (
              <a
                href={whatsappLink(
                  jewelry.whatsapp,
                  `Hola ${jewelry.name}, me interesa el producto: ${product.name}.`
                )}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-open-green text-white font-semibold py-3 rounded-full hover:bg-open-green/90 transition-colors"
              >
                <Icon name="chat" className="text-[20px]" />
                Consultar por WhatsApp
              </a>
            )}
            <FavoriteButton
              active={fav}
              variant="inline"
              onClick={() => toggleProduct(product.id)}
            />
          </div>

          {jewelry && (
            <Link
              to={`/joyerias/${jewelry.id}`}
              className="block text-center mt-3 text-sm font-semibold text-carbon underline"
            >
              Ver joyería
            </Link>
          )}
        </div>
      </div>

      {similar.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-2xl text-carbon mb-4">
            Productos similares
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {similar.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
