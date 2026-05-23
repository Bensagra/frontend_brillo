import { NavLink } from "react-router-dom";
import Icon from "../ui/Icon";

const items = [
  { to: "/", label: "Inicio", icon: "home" },
  { to: "/mapa", label: "Mapa", icon: "map" },
  { to: "/favoritos", label: "Favoritos", icon: "favorite" },
  { to: "/dashboard", label: "Dashboard", icon: "person" },
];

export default function BottomNavigation() {
  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-light-gray shadow-[0_-4px_20px_rgba(17,17,17,0.06)]"
      aria-label="Navegación principal"
    >
      <ul className="flex justify-around items-center py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        {items.map((item) => (
          <li key={item.to} className="flex-1">
            <NavLink
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 py-1 text-[11px] font-semibold ${
                  isActive ? "text-carbon" : "text-text-gray"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon name={item.icon} filled={isActive} className="text-[24px]" />
                  {item.label}
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
