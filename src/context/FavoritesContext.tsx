import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

interface FavoritesState {
  products: string[];
  jewelries: string[];
}

interface FavoritesContextValue extends FavoritesState {
  toggleProduct: (id: string) => void;
  toggleJewelry: (id: string) => void;
  isProductFavorite: (id: string) => boolean;
  isJewelryFavorite: (id: string) => boolean;
}

const FavoritesContext = createContext<FavoritesContextValue | undefined>(
  undefined
);

const toggleInArray = (arr: string[], id: string) =>
  arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id];

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<FavoritesState>({
    products: [],
    jewelries: [],
  });

  const toggleProduct = useCallback((id: string) => {
    setState((prev) => ({ ...prev, products: toggleInArray(prev.products, id) }));
  }, []);

  const toggleJewelry = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      jewelries: toggleInArray(prev.jewelries, id),
    }));
  }, []);

  const isProductFavorite = useCallback(
    (id: string) => state.products.includes(id),
    [state.products]
  );
  const isJewelryFavorite = useCallback(
    (id: string) => state.jewelries.includes(id),
    [state.jewelries]
  );

  const value = useMemo<FavoritesContextValue>(
    () => ({
      products: state.products,
      jewelries: state.jewelries,
      toggleProduct,
      toggleJewelry,
      isProductFavorite,
      isJewelryFavorite,
    }),
    [state, toggleProduct, toggleJewelry, isProductFavorite, isJewelryFavorite]
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites must be used within FavoritesProvider");
  return ctx;
}
