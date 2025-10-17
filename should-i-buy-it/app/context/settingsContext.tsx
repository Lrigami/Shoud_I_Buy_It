// context/SettingsContext.tsx
import React, { createContext, useContext, useEffect, useState, useMemo } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

type SettingsContextType = {
  username: string;
  hourlyWage: number;
  setUsername: (name: string) => void;
  setHourlyWage: (wage: number) => void;
};

const SettingsContext = createContext<SettingsContextType>({
  username: "User",
  hourlyWage: 9.4,
  setUsername: () => {},
  setHourlyWage: () => {},
});

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [hourlyWage, setHourlyWage] = useState(9.4);
  const [username, setUsername] = useState("User");

  useEffect(() => {
    const loadSettings = async () => {
      const storedUsername = await AsyncStorage.getItem("username");
      const storedHourlyWage = await AsyncStorage.getItem("hourlyWage");
      if (storedUsername) setUsername(JSON.parse(storedUsername));
      if (storedHourlyWage) setHourlyWage(JSON.parse(storedHourlyWage));
    };
    loadSettings();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem("username", JSON.stringify(username));
    AsyncStorage.setItem("hourlyWage", JSON.stringify(hourlyWage));
  }, [username, hourlyWage]);

  const value = useMemo(
    () => ({ username, hourlyWage, setUsername, setHourlyWage }),
    [username, hourlyWage]
  );

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => useContext(SettingsContext);