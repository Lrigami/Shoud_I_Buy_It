// context/PurchasesContext.tsx
import React, { createContext, useContext, useState, useEffect, useMemo  } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type Purchase = {
    id: string,
    name: string;
    price: number;
    date: string;
    type: string;
};

type PurchasesContextType = {
  purchases: Purchase[];
  addPurchase: (purchase: Purchase) => void;
  updatePurchase: (date: string, updates: Partial<Purchase>) => void;
  removePurchase: (date: string) => void;
};

const PurchasesContext = createContext<PurchasesContextType>({
  purchases: [],
  addPurchase: () => {},
  updatePurchase: () => {},
  removePurchase: () => {},
});

export const PurchasesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [purchases, setPurchases] = useState<Purchase[]>([]);

  useEffect(() => {
    const loadPurchases = async () => {
      const data = await AsyncStorage.getItem("purchases");
      if (data) setPurchases(JSON.parse(data));
    };
    loadPurchases();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem("purchases", JSON.stringify(purchases));
  }, [purchases]);

  const addPurchase = (purchase: Purchase) => {
    setPurchases((prev) => [...prev, purchase]);
  };

  const updatePurchase = (date: string, updates: Partial<Purchase>) => {
    setPurchases((prev) =>
      prev.map((p) => (p.date === date ? { ...p, ...updates } : p))
    );
  };
  
  const removePurchase = (date: string) => {
    setPurchases((prev) => prev.filter(p => p.date !== date));
  };

  const value = useMemo(() => ({ purchases, addPurchase, updatePurchase, removePurchase }), [purchases]);

  return (
    <PurchasesContext.Provider value={value}>
      {children}
    </PurchasesContext.Provider>
  );
};

export const usePurchases = () => useContext(PurchasesContext);
