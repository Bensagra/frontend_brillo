import { useCallback } from "react";
import { Link, useParams } from "react-router-dom";
import { JewelriesAPI } from "../api/services";
import { useAsync } from "../hooks/useAsync";
import { formatDistance, mapsLink, whatsappLink } from "../utils/format";
import StatusBadge from "../components/ui/StatusBadge";
import RatingStars from "../components/ui/RatingStars";
import FavoriteButton from "../components/ui/FavoriteButton";
import ProductCard from "../components/product/ProductCard";
import ReviewCard from "../components/review/ReviewCard";
import EmptyState from "../components/ui/EmptyState";
import LoadingState from "../components/ui/LoadingState";
import ErrorState from "../components/ui/ErrorState";
import Icon from "../components/ui/Icon";
import { useFavorites } from "../context/FavoritesContext";

export default function JewelryDetail() {
  const { id = "" } = useParams();
  const { isJewelryFavorite, toggleJewelry } = useFavorites();

  const jewelryQuery = useAsync(
    useCallback(() => JewelriesAPI.get(id), [id]),
    [id]
  );

  if (jewelryQuery.loading) return <LoadingState message="Cargando joyería…" />;
  if (jewelryQuery.error) {
    if (jewelryQuery.error.message.toLowerCase().includes("not found")) {
      return (
        <EmptyState
          icon="search_off"
          title="Joyería no encontrada"
          description="La joyería que buscás no existe o fue eliminada."
          actionLabel="Volver al inicio"
          actionTo="/"
        />
      );
    }
    return (
      <ErrorState
        message={jewelryQuery.error.message}
        onRetry={jewelryQuery.refetch}
      />
    );
  }
  const jewelry = jewelryQuery.data;
  if (!jewelry) return null;

  const fav = isJewelryFavorite(jewelry.id);
  const ownProducts = jewelry.products ?? [];
  const featured = ownProducts.filter((p) => p.isFeatured);
  const jewelryReviews = jewelry.reviews ?? [];

  return (
    <article className="max-w-6xl mx-auto pb-12">
      <header className="relative h-64 md:h-96 overflow-hidden md:rounded-b-3xl">
        <img
          src={jewelry.image}
          alt={jewelry.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-carbon/80 via-carbon/20 to-transparent" />
        <Link
          to="/"
          className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/95 backdrop-blur flex items-center justify-center text-carbon shadow-soft"
          aria-label="Volver"
        >
          <Icon name="arrow_back" />
        </Link>
        <div className="absolute top-4 right-4">
          <FavoriteButton active={fav} onClick={() => toggleJewelry(jewelry.id)} />
        </div>
        <div className="absolute bottom-4 left-4 right-4 md:left-8 md:right-8 text-cream">
          <div className="flex items-center gap-2 mb-1">
            <StatusBadge isOpen={jewelry.isOpen} />
            <span className="text-xs text-cream/80">{jewelry.hours}</span>
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold leading-tight">
            {jewelry.name}
          </h1>
          <div className="flex items-center gap-3 mt-2 text-sm">
            <RatingStars rating={jewelry.rating} reviewsCount={jewelry.reviewsCount} />
            <span className="text-cream/70">·</span>
            <span className="text-cream/90">{formatDistance(jewelry.distance)}</span>
          </div>
        </div>
      </header>

      <section className="px-4 md:px-8 mt-6">
        <div className="grid grid-cols-3 gap-3">
          <a
            href={whatsappLink(jewelry.whatsapp, `Hola ${jewelry.name}, te encontré en Brilla.`)}
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center justify-center gap-1 py-3 rounded-2xl bg-open-green text-white font-semibold text-sm hover:bg-open-green/90 transition-colors"
          >
            <Icon name="chat" className="text-[22px]" />
            WhatsApp
          </a>
          <a
            href={`tel:${jewelry.phone}`}
            className="flex flex-col items-center justify-center gap-1 py-3 rounded-2xl bg-carbon text-cream font-semibold text-sm hover:bg-carbon/90 transition-colors"
          >
            <Icon name="call" className="text-[22px]" />
            Llamar
          </a>
          <a
            href={mapsLink(jewelry.address)}
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center justify-center gap-1 py-3 rounded-2xl bg-white border border-light-gray text-carbon font-semibold text-sm hover:border-carbon transition-colors"
          >
            <Icon name="directions" className="text-[22px]" />
            Cómo llegar
          </a>
        </div>
      </section>

      <section className="px-4 md:px-8 mt-8 grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <h2 className="font-display text-xl text-carbon mb-2">Sobre el local</h2>
          <p className="text-text-gray leading-relaxed">{jewelry.description}</p>

          <h3 className="font-semibold text-carbon mt-6 mb-2">Especialidades</h3>
          <div className="flex flex-wrap gap-2">
            {jewelry.specialties.map((s) => (
              <span
                key={s}
                className="px-3 py-1.5 rounded-full bg-cream border border-light-gray text-sm text-text-gray"
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        <aside className="bg-white rounded-2xl border border-light-gray p-5 space-y-3 h-fit shadow-soft">
          <h3 className="font-display text-lg text-carbon">Información</h3>
          <InfoRow icon="location_on" text={jewelry.address} />
          <InfoRow icon="schedule" text={jewelry.hours} />
          <InfoRow icon="call" text={jewelry.phone} href={`tel:${jewelry.phone}`} />
          <InfoRow
            icon="alternate_email"
            text={jewelry.instagram}
            href={`https://instagram.com/${jewelry.instagram.replace("@", "")}`}
          />
        </aside>
      </section>

      {featured.length > 0 && (
        <section className="px-4 md:px-8 mt-10">
          <div className="flex items-end justify-between mb-4">
            <h2 className="font-display text-2xl text-carbon">
              Promociones y destacados
            </h2>
            <span className="text-gold text-xs font-semibold uppercase tracking-wider">
              {featured.length} piezas
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} showJewelry={false} />
            ))}
          </div>
        </section>
      )}

      <section className="px-4 md:px-8 mt-10">
        <h2 className="font-display text-2xl text-carbon mb-4">
          Catálogo de la joyería
        </h2>
        {ownProducts.length === 0 ? (
          <p className="text-text-gray text-sm">
            Esta joyería todavía no publicó productos.
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {ownProducts.map((p) => (
              <ProductCard key={p.id} product={p} showJewelry={false} />
            ))}
          </div>
        )}
      </section>

      <section className="px-4 md:px-8 mt-10">
        <h2 className="font-display text-2xl text-carbon mb-4">
          Reseñas de clientes
        </h2>
        {jewelryReviews.length === 0 ? (
          <p className="text-text-gray text-sm">Aún no hay reseñas.</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {jewelryReviews.map((r) => (
              <ReviewCard key={r.id} review={r} />
            ))}
          </div>
        )}
      </section>
    </article>
  );
}

function InfoRow({
  icon,
  text,
  href,
}: {
  icon: string;
  text: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-start gap-3 text-sm text-text-gray">
      <Icon name={icon} className="text-gold text-[20px] shrink-0 mt-0.5" />
      <span className="truncate">{text}</span>
    </div>
  );
  if (href)
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="block hover:text-carbon transition-colors"
      >
        {content}
      </a>
    );
  return content;
}
