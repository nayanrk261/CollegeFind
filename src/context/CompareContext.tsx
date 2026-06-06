"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface CompareContextType {
  selectedIds: number[];
  addToCompare: (id: number) => boolean;
  removeFromCompare: (id: number) => void;
  clearCompare: () => void;
  isCompared: (id: number) => boolean;
}

const CompareContext = createContext<CompareContextType | undefined>(undefined);

export function CompareProvider({ children }: { children: React.ReactNode }) {
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from local storage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("collegefind_compare");
      if (stored) {
        setSelectedIds(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to load compare list from localStorage", e);
    }
    setIsLoaded(true);
  }, []);

  // Sync to local storage
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem("collegefind_compare", JSON.stringify(selectedIds));
    } catch (e) {
      console.error("Failed to save compare list to localStorage", e);
    }
  }, [selectedIds, isLoaded]);

  const addToCompare = (id: number): boolean => {
    if (selectedIds.includes(id)) return true;
    if (selectedIds.length >= 3) {
      return false; // Limit reached
    }
    setSelectedIds((prev) => [...prev, id]);
    return true;
  };

  const removeFromCompare = (id: number) => {
    setSelectedIds((prev) => prev.filter((item) => item !== id));
  };

  const clearCompare = () => {
    setSelectedIds([]);
  };

  const isCompared = (id: number) => {
    return selectedIds.includes(id);
  };

  return (
    <CompareContext.Provider
      value={{
        selectedIds,
        addToCompare,
        removeFromCompare,
        clearCompare,
        isCompared,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const context = useContext(CompareContext);
  if (context === undefined) {
    throw new Error("useCompare must be used within a CompareProvider");
  }
  return context;
}
