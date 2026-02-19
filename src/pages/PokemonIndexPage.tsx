import { useState, useMemo } from 'react';
import { usePokemonIndex } from '../hooks/usePokemonIndex';
import { useTeam } from '../context/PokemonContext';
import { PokemonModal } from '../components/PokemonModal';
import type { Pokemon } from '../types';

export const PokemonIndexPage = () => {
    const { pokemonList, loading } = usePokemonIndex();
    const { addPokemon } = useTeam();

    const [searchTerm, setSearchTerm] = useState('');
    const [selectedPokemon, setSelectedPokemon] = useState<Pokemon | null>(null);
    const [isFetching, setIsFetching] = useState(false);

    // FILTRE INSTANTANÉ
    const filteredList = useMemo(() => {
        return pokemonList.filter(poke =>
            poke.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            poke.id.toString() === searchTerm
        );
    }, [pokemonList, searchTerm]);

    const handleCardClick = async (pokeId: number, frName: string, frTypes: any[]) => {
        setIsFetching(true);
        try {
            const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokeId}`);
            const data = await res.json();
            data.frName = frName;
            data.frTypes = frTypes;
            setSelectedPokemon(data);
        } catch (error) {
            console.error(error);
        } finally {
            setIsFetching(false);
        }
    };

    if (loading) return <div className="loader">Chargement des données du PC de Léo...</div>;

    return (
        <div className="page-container fade-in">
            <div className="section-header">
                <h2>Pokédex National</h2>
                <p>
                    Base de données complète de la région
                    {isFetching && <span style={{ color: 'var(--text-muted)', marginLeft: '10px' }}>⏳ Analyse en cours...</span>}
                </p>
            </div>

            {/* BARRE DE RECHERCHE */}
            <div className="index-search-bar">
                <input
                    type="text"
                    placeholder="🔍 Filtrer par nom (ex: Dracaufeu) ou ID..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <div className="index-grid">
                {filteredList.length === 0 ? (
                    <div className="no-results">Aucun Pokémon ne correspond à votre recherche.</div>
                ) : (
                    filteredList.map((poke) => (
                        <div key={poke.id} className="index-card" onClick={() => handleCardClick(poke.id, poke.name, poke.apiTypes)}>
                            <span className="index-id">#{poke.id.toString().padStart(3, '0')}</span>
                            <img src={poke.image} alt={poke.name} loading="lazy" />
                            <h3>{poke.name}</h3>
                            <div className="index-types">
                                {poke.apiTypes.map(t => (
                                    <img key={t.name} src={t.image} alt={t.name} title={t.name} />
                                ))}
                            </div>
                        </div>
                    ))
                )}
            </div>

            {selectedPokemon && (
                <PokemonModal
                    pokemon={selectedPokemon}
                    onClose={() => setSelectedPokemon(null)}
                    onAdd={(p) => { addPokemon(p); setSelectedPokemon(null); }}
                />
            )}
        </div>
    );
};