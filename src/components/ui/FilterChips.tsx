interface Filter {
  id: string;
  label: string;
}

interface FilterChipsProps {
  filters: Filter[];
  selected: string[];
  onToggle: (id: string) => void;
}

export default function FilterChips({ filters, selected, onToggle }: FilterChipsProps) {
  return (
    <div className="overflow-x-auto no-scrollbar -mx-4 px-4">
      <div className="flex gap-2 min-w-max">
        {filters.map((f) => {
          const active = selected.includes(f.id);
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => onToggle(f.id)}
              className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors border ${
                active
                  ? "bg-carbon text-cream border-carbon"
                  : "bg-white text-text-gray border-light-gray hover:border-carbon/40"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
