export interface PokemonType {
    type: { name: string };
}
export interface PokemonStat {
    base_stat: number;
    stat: { name: string };
}
export interface Pokemon {
    id: number;
    name: string;
    frName?: string;
    frTypes?: { name: string; image: string }[];
    sprites: {
        other: {
            'official-artwork': {
                front_default: string;
                front_shiny: string;
            };
        };
    };
    types: PokemonType[];
    stats: PokemonStat[];
}