import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import BottomNavigation from "./BottomNavigation";

export default function Layout() {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith("/dashboard");

  return (
    <div className="min-h-screen flex flex-col bg-cream text-carbon">
      {!isDashboard && <Header />}
      <main className="flex-1 pb-20 md:pb-0">
        <Outlet />
      </main>
      {!isDashboard && <BottomNavigation />}
    </div>
  );
}
