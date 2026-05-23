import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import Icon from "../ui/Icon";

const navItems = [
  { to: "/mapa", label: "Mapa" },
  { to: "/?cat=anillos", label: "Categorías" },
  { to: "/favoritos", label: "Favoritos" },
];

export default function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const onSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-md border-b border-light-gray">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 flex items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <span className="font-display text-2xl md:text-3xl font-bold text-carbon tracking-wide">
            Brilla
          </span>
          <span className="hidden md:inline w-1 h-1 rounded-full bg-gold" />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-semibold transition-colors ${
                  isActive || location.pathname === item.to.split("?")[0]
                    ? "text-carbon"
                    : "text-text-gray hover:text-carbon"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop search */}
        <form
          onSubmit={onSearchSubmit}
          className="hidden md:flex items-center flex-1 max-w-md bg-white border border-light-gray rounded-full px-4 py-2 focus-within:border-carbon transition-colors"
        >
          <Icon name="search" className="text-text-gray text-[20px] mr-2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar joyas, marcas o tiendas..."
            className="bg-transparent border-none focus:outline-none w-full text-sm text-carbon placeholder:text-text-gray/60"
          />
        </form>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/publicar"
            className="hidden md:inline-flex items-center gap-2 bg-carbon text-cream text-sm font-semibold px-4 py-2 rounded-full hover:bg-carbon/90 transition-colors"
          >
            <Icon name="storefront" className="text-[18px]" />
            Publicar mi joyería
          </Link>
          <Link
            to="/favoritos"
            className="md:hidden w-10 h-10 rounded-full flex items-center justify-center text-carbon hover:bg-light-gray/50 transition-colors"
            aria-label="Favoritos"
          >
            <Icon name="favorite" />
          </Link>
        </div>
      </div>
    </header>
  );
}
