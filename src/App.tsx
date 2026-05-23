import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import MapPage from "./pages/MapPage";
import JewelryDetail from "./pages/JewelryDetail";
import ProductDetail from "./pages/ProductDetail";
import Favorites from "./pages/Favorites";
import Dashboard from "./pages/Dashboard";
import PublishJewelry from "./pages/PublishJewelry";
import { FavoritesProvider } from "./context/FavoritesContext";

export default function App() {
  return (
    <FavoritesProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/mapa" element={<MapPage />} />
            <Route path="/joyerias/:id" element={<JewelryDetail />} />
            <Route path="/productos/:id" element={<ProductDetail />} />
            <Route path="/favoritos" element={<Favorites />} />
            <Route path="/publicar" element={<PublishJewelry />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="*" element={<Home />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </FavoritesProvider>
  );
}
