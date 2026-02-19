import { createPortal } from 'react-dom'; // 1. On importe la magie de React
import type { Pokemon } from '../types';
import { PokemonCard } from './PokemonCard';

interface PokemonModalProps {
    pokemon: Pokemon;
    onClose: () => void;
    onAdd: (pokemon: Pokemon) => void;
}

export const PokemonModal = ({ pokemon, onClose, onAdd }: PokemonModalProps) => {

    return createPortal(
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}>✕</button>
                <PokemonCard
                    pokemon={pokemon}
                    actionButton={
                        <button className="btn-glow success" onClick={() => onAdd(pokemon)}>
                            + Ajouter à l'équipe
                        </button>
                    }
                />
            </div>
        </div>,
        document.body
    );
};