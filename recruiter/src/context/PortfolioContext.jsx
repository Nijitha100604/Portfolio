import { createContext, useContext } from "react";
import data from "../data.json";

const PortfolioContext = createContext(null);

// The content is bundled with the site, so there is nothing to load.
// The loading, slow, error and reload values stay so the existing sections keep working.
const value = {
  ...data,
  loading: false,
  slow: false,
  error: null,
  reload: () => {},
};

export function PortfolioProvider({ children }) {
  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error("usePortfolio must be used inside PortfolioProvider");
  return ctx;
}