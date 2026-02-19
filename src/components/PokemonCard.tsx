import { useState } from 'react';
import type { Pokemon } from '../types';

interface PokemonCardProps {
    pokemon: Pokemon;
    actionButton: React.ReactNode;
}

const typeColors: Record<string, string> = {
    fire: '#ef4444', water: '#3b82f6', grass: '#22c55e', electric: '#eab308',
    psychic: '#d946ef', ice: '#67e8f9', dragon: '#6366f1', dark: '#1e293b',
    fairy: '#f472b6', normal: '#94a3b8', poison: '#a855f7', bug: '#84cc16',
    ground: '#d97706', rock: '#78716c', ghost: '#8b5cf6', fighting: '#ea580c',
    steel: '#cbd5e1', flying: '#60a5fa'
};

const statNamesFr: Record<string, string> = { hp: 'PV', attack: 'ATTAQUE', defense: 'DÉFENSE' };

export const PokemonCard = ({ pokemon, actionButton }: PokemonCardProps) => {
    const [isShiny, setIsShiny] = useState(false);

    const mainType = pokemon.types[0].type.name;
    const bgColor = typeColors[mainType] || '#334155';
    const displayName = pokemon.frName || pokemon.name;

    // Détermination de l'image (Normale ou Shiny)
    const artwork = pokemon.sprites.other['official-artwork'];
    const imageSrc = isShiny && artwork.front_shiny ? artwork.front_shiny : artwork.front_default;

    // Fonction pour jouer le cri via l'API officielle
    const playCry = () => {
        const audio = new Audio(`https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/${pokemon.id}.ogg`);
        audio.volume = 0.3;
        audio.play().catch(e => console.log("Audio non disponible", e));
    };

    return (
        <div className="pokemon-card" style={{ '--type-color': bgColor } as React.CSSProperties}>
            <div className="card-header">
                <span className="poke-id">#{pokemon.id.toString().padStart(3, '0')}</span>
                <h3 className="poke-name">{displayName}</h3>
            </div>

            {/* CONTROLES AUDIO ET SHINY */}
            <div className="card-controls">
                <button className="control-btn" onClick={playCry} title="Jouer le cri">🔊</button>
                <button className={`control-btn ${isShiny ? 'active' : ''}`} onClick={() => setIsShiny(!isShiny)} title="Version Chromatique (Shiny)">✨</button>
            </div>

            <div className="image-container">
                <img src={imageSrc} alt={displayName} className={isShiny ? 'shiny-img' : ''} />
            </div>

            <div className="types-container">
                {pokemon.frTypes ? (
                    pokemon.frTypes.map(t => (
                        <div key={t.name} className="type-badge-fr">
                            <img src={t.image} alt={t.name} title={t.name} />
                            <span>{t.name}</span>
                        </div>
                    ))
                ) : (
                    pokemon.types.map(t => <span key={t.type.name} className="type-badge">{t.type.name}</span>)
                )}
            </div>

            <div className="stats-container">
                {pokemon.stats.slice(0, 3).map(s => (
                    <div key={s.stat.name} className="stat-row">
                        <span className="stat-name">{statNamesFr[s.stat.name] || s.stat.name}</span>
                        <div className="stat-bar-bg">
                            <div className="stat-bar-fill" style={{ width: `${Math.min(s.base_stat, 100)}%` }}></div>
                        </div>
                        <span className="stat-val">{s.base_stat}</span>
                    </div>
                ))}
            </div>

            <div className="card-action">
                {actionButton}
            </div>
        </div>
    );
};