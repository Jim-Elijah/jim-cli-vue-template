<template>
  <div v-if="!isLoading" class="pokemon-list-wrapper">
    <div class="pokemon-list">
      <VirtualGrid :data-source="pokemonList" :container-height="420" :item-height="50">
        <template #default="{ item, index, itemHeight }">
          <div
            :class="['list-item', colorList[index % colorList.length]]"
            :style="{ height: itemHeight + 'px' }"
          >
            No.{{ index + 1 }} - {{ item.name }}
          </div>
        </template>
      </VirtualGrid>
    </div>
  </div>
  <Loading v-if="isLoading" />
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import { usePokemonStore } from '@/stores/pokemon';
import VirtualGrid from '@/components/VirtualGrid.vue';
import Loading from '@/components/PokemonLoading.vue';

const store = usePokemonStore();

const { pokemonList, isLoading } = storeToRefs(store);
const { fetchPokemonList } = store;

const colorList = [
  'black',
  'blue',
  'brown',
  'gray',
  'green',
  'pink',
  'purple',
  'red',
  'white',
  'yellow',
];

onMounted(async () => {
  await fetchPokemonList();
});
</script>

<style scoped>
@import '/src/assets/pokemon/pokemon.css';

.pokemon-list-wrapper {
  margin-top: 2rem;
}

.pokemon-list {
  box-shadow: 0px 0px 40px 8px rgba(0, 0, 0, 0.5);
}

.list-item {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
