import { Link, NavLink } from "react-router-dom";
import Icon from "../ui/Icon";

const items = [
  { id: "overview", label: "Resumen", icon: "dashboard" },
  { id: "products", label: "Productos", icon: "inventory_2" },
  { id: "profile", label: "Mi local", icon: "storefront" },
  { id: "inquiries", label: "Consultas", icon: "forum" },
];

interface DashboardSidebarProps {
  active: string;
  onChange: (id: string) => void;
}

export default function DashboardSidebar({ active, onChange }: DashboardSidebarProps) {
  return (
    <aside className="hidden md:flex md:flex-col w-64 bg-carbon text-cream p-6 sticky top-0 h-screen">
      <Link to="/" className="flex items-center gap-2 mb-8">
        <span className="font-display text-3xl font-bold">Brilla</span>
        <span className="text-[10px] uppercase tracking-widest text-gold border border-gold rounded-full px-2 py-0.5">
          Dashboard
        </span>
      </Link>
      <nav className="flex-1">
        <ul className="space-y-1">
          {items.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onChange(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                  active === item.id
                    ? "bg-cream/10 text-cream"
                    : "text-cream/70 hover:text-cream hover:bg-cream/5"
                }`}
              >
                <Icon name={item.icon} className="text-[20px]" />
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <NavLink
        to="/"
        className="flex items-center gap-2 text-sm text-cream/70 hover:text-cream transition-colors mt-6"
      >
        <Icon name="arrow_back" className="text-[18px]" />
        Volver a la app
      </NavLink>
    </aside>
  );
}
