/* eslint-disable @typescript-eslint/no-empty-object-type */
// POKE_API 通用命名接口
export interface NamedAPIResource {
  name: string;
  url: string;
}

// POKE_API/pokemon?limit=120&offset=0 接口返回值
export interface APIPokemonItem extends NamedAPIResource {}

// POKE_API/pokemon/{name} 接口返回值
export interface APIPokemon {
  abilities: Abilities[];
  forms: NamedAPIResource[];
  height: number;
  id: number;
  name: string;
  order: number;
  pastTypes: [];
  stats: Stats[];
  types: Types[];
  species: NamedAPIResource;
  weight: number;
}

export interface Abilities {
  ability: NamedAPIResource;
  isHidden: boolean;
  slot: number;
}

export interface Types {
  slot: number;
  type: NamedAPIResource;
}

export interface Stats {
  base_stat: number;
  effort: number;
  stat: NamedAPIResource;
}

// POKE_API/pokemon-species/{name} 接口返回值
export interface APIPokemonSpecies {
  evolution_chain: {
    url: string;
  };
  color: NamedAPIResource;
}

// POKE_API/evolution-chain/{id} 接口返回值
export interface APIEvolutionChain {
  chain: EvolutionChain;
  id: number;
}

export interface EvolutionChain {
  evolution_details: EvolutionDetails[];
  evolves_to: EvolutionChain[];
  isBaby: boolean;
  species: NamedAPIResource;
}

export interface EvolutionDetails {
  held_item: NamedAPIResource;
  item: NamedAPIResource;
  trade_species: NamedAPIResource;
  known_move: NamedAPIResource;
  known_move_type: NamedAPIResource;
  party_species: NamedAPIResource;
  party_type: NamedAPIResource;
  min_affection: number;
  min_beauty: number;
  min_happiness: number;
  min_level: number;
  trigger: NamedAPIResource;
}

// 详情页数据
export interface PokemonDetail {
  abilities: Abilities[];
  forms: NamedAPIResource[];
  height: number;
  id: number;
  name: string;
  stats: Stats[];
  types: Types[];
  weight: number;
  speciesColor: string;
  evolutions: Array<NamedAPIResource & { id: number; trigger: EvolutionTrigger; types: Types[] }>;
}

export interface EvolutionTrigger extends NamedAPIResource {
  value: string | number;
}
