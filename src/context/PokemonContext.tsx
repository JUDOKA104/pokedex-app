/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Pokemon } from '../types';
import { usePersistentState } from '../hooks/usePersistentState';

interface PokemonContextType {
    team: Pokemon[];
    addPokemon: (pokemon: Pokemon) => void;
    removePokemon: (id: number) => void;
    toastMessage: string | null;
}

const PokemonContext = createContext<PokemonContextType | undefined>(undefined);

export const useTeam = () => {
    const context = useContext(PokemonContext);
    if (!context) throw new Error("useTeam doit être utilisé dans un PokemonProvider");
    return context;
};

export const PokemonProvider = ({ children }: { children: ReactNode }) => {
    const [team, setTeam] = usePersistentState<Pokemon[]>('pokedex_team', []);
    const [toastMessage, setToastMessage] = useState<string | null>(null);

    const showToast = (msg: string) => {
        setToastMessage(msg);
        setTimeout(() => setToastMessage(null), 3000);
    };

    const addPokemon = (pokemon: Pokemon) => {
        if (team.length >= 6) {
            showToast("❌ Ton équipe est déjà complète !"); return;
        }
        if (team.find(p => p.id === pokemon.id)) {
            showToast("⚠️ Ce Pokémon est déjà dans ton équipe !"); return;
        }

        setTeam(prev => [...prev, pokemon]);
        const displayName = pokemon.frName || pokemon.name;
        showToast(`✅ ${displayName.toUpperCase()} a rejoint l'équipe !`);
    };

    const removePokemon = (id: number) => {
        setTeam(prev => prev.filter(p => p.id !== id));
    };

    return (
        <PokemonContext.Provider value={{ team, addPokemon, removePokemon, toastMessage }}>
            {children}
        </PokemonContext.Provider>
    );
};