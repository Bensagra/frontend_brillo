import type { Jewelry } from "../../types";
import JewelryCard from "./JewelryCard";

interface JewelryGridProps {
  jewelries: Jewelry[];
  variant?: "vertical" | "horizontal";
}

export default function JewelryGrid({ jewelries, variant = "vertical" }: JewelryGridProps) {
  if (variant === "horizontal") {
    return (
      <div className="flex flex-col gap-3">
        {jewelries.map((j) => (
          <JewelryCard key={j.id} jewelry={j} variant="horizontal" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {jewelries.map((j) => (
        <JewelryCard key={j.id} jewelry={j} />
      ))}
    </div>
  );
}
