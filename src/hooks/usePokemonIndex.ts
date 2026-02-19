import { useState, useEffect } from 'react';

export interface PokemonIndexItem {
    id: number;
    name: string;
    image: string;
    apiTypes: { name: string; image: string }[];
}

export const usePokemonIndex = () => {
    const [pokemonList, setPokemonList] = useState<PokemonIndexItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const cachedData = localStorage.getItem('pokedex_index_fr');

        if (cachedData) {
            setPokemonList(JSON.parse(cachedData));
            setLoading(false);
            return;
        }

        fetch('https://pokebuildapi.fr/api/v1/pokemon')
            .then(res => res.json())
            .then(data => {
                localStorage.setItem('pokedex_index_fr', JSON.stringify(data));
                setPokemonList(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Erreur de chargement de l'index", err);
                setLoading(false);
            });
    }, []);

    return { pokemonList, loading };
};