import type { Product } from "../../types";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  showJewelry?: boolean;
  columns?: "2-4" | "2-3";
}

export default function ProductGrid({
  products,
  showJewelry = true,
  columns = "2-4",
}: ProductGridProps) {
  const cols =
    columns === "2-4"
      ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
      : "grid-cols-2 md:grid-cols-3";

  return (
    <div className={`grid ${cols} gap-4 md:gap-6`}>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} showJewelry={showJewelry} />
      ))}
    </div>
  );
}
