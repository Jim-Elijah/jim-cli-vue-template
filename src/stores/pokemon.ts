import { defineStore } from 'pinia';
import { getPokemonDetails, getPokemonList } from '@/services/pokemon';
import type { PokemonDetail, APIPokemonItem } from '@/types/pokemon';
import { getIdFromUrl } from '@/util/pokemon';

export const usePokemonStore = defineStore('pokemon', {
  persist: true,
  state: () => ({
    // 总数据量
    count: 0,
    // Pokemon 数组
    pokemonList: [] as APIPokemonItem[],
    // 搜索
    searchText: '',
    // 详情页 数据
    pokemonDetail: null as PokemonDetail | null,
    isLoading: false,
  }),
  getters: {
    // map name to id
    mapNameToId(state) {
      const map = {} as Record<string, number>;
      state.pokemonList.forEach(({ name, url }) => {
        map[name] = getIdFromUrl(url) as number;
      });
      return map;
    },
    searchedPokemonList(state): Array<APIPokemonItem & { id: number }> {
      const text = state.searchText.trim();
      if (!text) {
        return state.pokemonList.map((pokemon) => ({
          ...pokemon,
          id: this.mapNameToId[pokemon.name] || 0,
        }));
      }
      if (!(Array.isArray(state.pokemonList) && state.pokemonList.length)) {
        return [];
      }
      return state.pokemonList
        .filter(
          (pokemon) =>
            pokemon.name.includes(text.toLowerCase()) ||
            this.mapNameToId[pokemon.name].toString().includes(text),
        )
        .map((pokemon) => ({
          ...pokemon,
          id: this.mapNameToId[pokemon.name] || 0,
        }));
    },
  },
  actions: {
    async fetchPokemonList() {
      this.isLoading = true;
      try {
        const { count, results } = await getPokemonList();
        this.count = count;
        this.pokemonList = results;
      } catch (error) {
        console.error(error);
        this.count = 0;
        this.pokemonList = [];
      } finally {
        this.isLoading = false;
      }
    },
    async fetchPokemonDetail(id: number) {
      this.isLoading = true;
      try {
        this.pokemonDetail = await getPokemonDetails(id);
      } catch (error) {
        console.error(error);
        this.pokemonDetail = null;
      } finally {
        this.isLoading = false;
      }
    },
  },
});
