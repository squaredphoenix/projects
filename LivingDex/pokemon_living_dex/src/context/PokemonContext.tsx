"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { Pokemon } from "@/types/pokemon";

type FilterContextType = {
  selectedFilter: string | null;
  setSelectedFilter: (pokemon: string | null) => void;
  selectedPokemon: Pokemon | null;
  setSelectedPokemon: (pokemon: Pokemon | null) => void;
};

const FilterContext = createContext<FilterContextType | undefined>(undefined);

export function PokemonProvider({ children }: { children: ReactNode }) {
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);
  const [selectedPokemon, setSelectedPokemon] = useState<Pokemon | null>(null);

  return (
    <FilterContext.Provider
      value={{
        selectedFilter,
        setSelectedFilter,
        selectedPokemon,
        setSelectedPokemon,
      }}
    >
      {children}
    </FilterContext.Provider>
  );
}

export function useFilter() {
  const context = useContext(FilterContext);

  if (!context) {
    throw new Error("useFilter must be used inside FilterProvider");
  }

  return context;
}
