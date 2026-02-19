import { useTeam } from '../context/PokemonContext';
import { PokemonCard } from '../components/PokemonCard';

export const MyTeamPage = () => {
    const { team, removePokemon } = useTeam();
    const slots = Array.from({ length: 6 });

    return (
        <div className="page-container fade-in">
            <div className="team-header">
                <h2>Mon Équipe Pokémon</h2>
                <span className="team-count">{team.length} / 6</span>
            </div>

            <div className="team-grid">
                {slots.map((_, index) => {
                    const pokemon = team[index];

                    if (pokemon) {
                        return (
                            <PokemonCard
                                key={pokemon.id}
                                pokemon={pokemon}
                                actionButton={
                                    <button className="btn-glow danger" onClick={() => removePokemon(pokemon.id)}>
                                        X RETIRER
                                    </button>
                                }
                            />
                        );
                    }

                    return (
                        <div key={`empty-${index}`} className="empty-slot">
                            <div className="pokeball-placeholder"></div>
                            <span>Emplacement vide</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};