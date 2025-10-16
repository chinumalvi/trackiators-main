// 📁 src/context/DateContext.js
import { createContext, useContext, useState } from "react";

// Create the context
const DateContext = createContext();

// ✅ Custom hook (safe to use anywhere inside <DateProvider>)
export const useDateContext = () => {
  const context = useContext(DateContext);
  if (!context) {
    throw new Error("useDateContext must be used within a DateProvider");
  }
  return context;
};

// ✅ Provider
export const DateProvider = ({ children }) => {
  const [dateFilter, setDateFilter] = useState({
    type: "day",
    value: new Date(),
    range: null,
  });

  return (
    <DateContext.Provider value={{ dateFilter, setDateFilter }}>
      {children}
    </DateContext.Provider>
  );
};
