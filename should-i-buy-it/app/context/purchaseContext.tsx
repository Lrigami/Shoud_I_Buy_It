// context/PurchasesContext.tsx
import React, { createContext, useContext, useState } from "react";

export type Purchase = {
    id: number;
    name: string;
    price: number;
    date: Date;
    type: string;
};

type PurchasesContextType = {
  purchases: Purchase[];
  addPurchase: (purchase: Purchase) => void;
};

const PurchasesContext = createContext<PurchasesContextType>({
  purchases: [],
  addPurchase: () => {},
});

export const PurchasesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [purchases, setPurchases] = useState<Purchase[]>([]);

  const addPurchase = (purchase: Purchase) => {
    setPurchases((prev) => [...prev, purchase]);
  };

  return (
    <PurchasesContext.Provider value={{ purchases, addPurchase }}>
      {children}
    </PurchasesContext.Provider>
  );
};

export const usePurchases = () => useContext(PurchasesContext);
