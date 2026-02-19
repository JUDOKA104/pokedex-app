import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTeam } from '../context/PokemonContext';
import { PokemonCard } from '../components/PokemonCard';
import { usePokemonIndex } from '../hooks/usePokemonIndex';
import type { Pokemon } from '../types';

export const PokemonSearchPage = () => {
    const [searchParams] = useSearchParams();
    const queryParam = searchParams.get('q') || '';

    const [searchTerm, setSearchTerm] = useState(queryParam);
    const [pokemon, setPokemon] = useState<Pokemon | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const { addPokemon } = useTeam();
    const { pokemonList } = usePokemonIndex();

    const fetchPokemon = async (term: string) => {
        if (!term.trim()) return;
        setLoading(true); setError(''); setPokemon(null);

        try {
            let query = term.toLowerCase().trim();

            // Vérification de la correspondance FR (par nom ou ID)
            const foundInFrench = pokemonList.find(p => p.name.toLowerCase() === query || p.id.toString() === query);
            if (foundInFrench) {
                query = foundInFrench.id.toString();
            }

            const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${query}`);
            if (!response.ok) throw new Error("Pokémon introuvable ! Vérifiez l'orthographe.");

            const data = await response.json();

            if (foundInFrench) {
                data.frName = foundInFrench.name;
                data.frTypes = foundInFrench.apiTypes;
            }

            setPokemon(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (queryParam && pokemonList.length > 0) {
            fetchPokemon(queryParam);
        }
    }, [queryParam, pokemonList]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        fetchPokemon(searchTerm);
    };

    return (
        <div className="page-container fade-in">
            <div className="section-header">
                <h2>Scanner de Pokémon</h2>
                <p>Entrez un nom français (ex: Dracaufeu) ou un ID.</p>
            </div>

            <form onSubmit={handleSearch} className="search-form">
                <input
                    type="text"
                    placeholder="Ex: Ronflex, 143, Pikachu..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input"
                />
                <button type="submit" className="btn-glow" disabled={loading}>
                    {loading ? 'Analyse...' : 'Scanner 🔍'}
                </button>
            </form>

            {error && <div className="error-box">{error}</div>}

            {pokemon && (
                <div className="search-result fade-in">
                    <PokemonCard
                        pokemon={pokemon}
                        actionButton={
                            <button className="btn-glow success" onClick={() => addPokemon(pokemon)}>
                                + Ajouter à l'équipe
                            </button>
                        }
                    />
                </div>
            )}
        </div>
    );
};