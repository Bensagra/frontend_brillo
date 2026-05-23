import { Link } from "react-router-dom";
import type { Product } from "../../types";
import { formatPrice } from "../../utils/format";
import FavoriteButton from "../ui/FavoriteButton";
import { useFavorites } from "../../context/FavoritesContext";

interface ProductCardProps {
  product: Product;
  showJewelry?: boolean;
}

export default function ProductCard({ product, showJewelry = true }: ProductCardProps) {
  const { isProductFavorite, toggleProduct } = useFavorites();
  const fav = isProductFavorite(product.id);
  const jewelry = product.jewelry;

  return (
    <Link to={`/productos/${product.id}`} className="group block">
      <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-light-gray mb-3">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute top-3 right-3">
          <FavoriteButton
            active={fav}
            size="sm"
            onClick={(e) => {
              e.preventDefault();
              toggleProduct(product.id);
            }}
          />
        </div>
        {product.isFeatured && (
          <span className="absolute top-3 left-3 bg-gold text-carbon text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full">
            Destacado
          </span>
        )}
      </div>
      <div>
        <h5 className="font-display text-base text-carbon truncate">
          {product.name}
        </h5>
        <p className="text-xs text-text-gray">{product.material}</p>
        {showJewelry && jewelry && (
          <p className="text-xs text-text-gray mt-0.5">
            <span className="text-text-gray/70">por</span> {jewelry.name}
          </p>
        )}
        <div className="mt-2 flex items-center justify-between">
          <p className="font-semibold text-carbon">{formatPrice(product.price ?? undefined)}</p>
          <span className="text-xs font-semibold text-gold opacity-0 group-hover:opacity-100 transition-opacity">
            Ver detalle →
          </span>
        </div>
      </div>
    </Link>
  );
}
