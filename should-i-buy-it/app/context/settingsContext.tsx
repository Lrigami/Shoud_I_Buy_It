// context/SettingsContext.tsx
import React, { createContext, useContext, useState } from "react";

type SettingsContextType = {
  username: string;
  hourlyWage: number;
  setHourlyWage: (wage: number) => void;
};

const SettingsContext = createContext<SettingsContextType>({
  username: "User",
  hourlyWage: 9.4,
  setHourlyWage: () => {},
});

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [hourlyWage, setHourlyWage] = useState(9.4);
  const [username, setUsername] = useState("User");

  return (
    <SettingsContext.Provider value={{ username, hourlyWage, setHourlyWage }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => useContext(SettingsContext);