import { categories } from "../../data/categories";
import type { CategoryId } from "../../types";
import Icon from "./Icon";

interface CategoryChipsProps {
  selected?: CategoryId | null;
  onSelect?: (id: CategoryId | null) => void;
}

export default function CategoryChips({ selected, onSelect }: CategoryChipsProps) {
  return (
    <div className="overflow-x-auto no-scrollbar -mx-4 px-4">
      <div className="flex gap-3 min-w-max">
        {categories.map((c) => {
          const isActive = selected === c.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => onSelect?.(isActive ? null : c.id)}
              className={`group flex flex-col items-center gap-1.5 min-w-[72px] py-2 transition-transform active:scale-95`}
            >
              <span
                className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${
                  isActive
                    ? "bg-carbon text-cream shadow-card"
                    : "bg-cream text-carbon border border-light-gray"
                }`}
              >
                <Icon name={c.icon} className="text-[24px]" />
              </span>
              <span
                className={`text-xs font-semibold ${
                  isActive ? "text-carbon" : "text-text-gray"
                }`}
              >
                {c.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
