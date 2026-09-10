<template>
  <div v-if="!isLoading" class="pokemon-grid-wrapper">
    <div class="nav">
      <input
        ref="inputRef"
        v-model.trim="searchText"
        class="search"
        type="text"
        placeholder="Search..."
      />
    </div>
    <div class="pokemon-grid">
      <VirtualGrid
        ref="virtGridRef"
        :data-source="searchedPokemonList"
        :container-height="340"
        :grid-items="gridItems"
        :item-height="200"
      >
        <template #default="{ item, itemHeight }">
          <div
            class="pokemon-item"
            :style="{ height: itemHeight + 'px' }"
            @click="router.push(`/pokemon/${item.id}`)"
          >
            <div class="text">
              <div class="id">No. {{ item.id }}</div>
              <h3 class="name">{{ item.name }}</h3>
            </div>
            <img v-if="item.url" class="img" :src="getPokemonImage(item.url)" :alt="item.name" />
          </div>
        </template>
      </VirtualGrid>
    </div>
  </div>
  <Loading v-if="isLoading" />
</template>

<script setup lang="ts">
import {
  ref,
  onMounted,
  onBeforeUnmount,
  type Ref,
  type ComponentPublicInstance,
  nextTick,
  onUpdated,
} from 'vue';
import { useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { usePokemonStore } from '@/stores/pokemon';
import VirtualGrid from '@/components/VirtualGrid.vue';
import Loading from '@/components/PokemonLoading.vue';
import { getPokemonImage, throttle } from '@/util/pokemon';

const router = useRouter();
const store = usePokemonStore();

const { searchText, isLoading } = storeToRefs(store);
const { fetchPokemonList } = store;

// Notice: though searchedPokemonList is getter, but if don't use storeToRefs,
// it won't be reactive when searchText changes
const { searchedPokemonList } = storeToRefs(store);

onMounted(async () => {
  await fetchPokemonList();
});

const inputRef = ref<HTMLInputElement | null>(null);
const gridItems = ref<number>(4);
const virtGridRef: Ref<ComponentPublicInstance | null> = ref(null);

function calcGridItems() {
  if (!virtGridRef.value) {
    return 1;
  }
  const gridItemWidth = 150;
  const clientWidth = virtGridRef.value.$el.clientWidth;
  gridItems.value = Math.floor(clientWidth / gridItemWidth);
}

let throttleResizeHandler: (...args: unknown[]) => void;

onMounted(() => {
  nextTick(() => {
    inputRef.value?.focus();
  });

  calcGridItems();
  throttleResizeHandler = throttle(calcGridItems);
  window.addEventListener('resize', throttleResizeHandler);
});

onUpdated(() => {
  nextTick(() => {
    inputRef.value?.focus();
  });
});

onBeforeUnmount(() => {
  if (typeof throttleResizeHandler === 'function') {
    window.removeEventListener('resize', throttleResizeHandler);
  }
});
</script>

<style scoped>
.pokemon-grid-wrapper {
  margin-top: 2rem;
  position: relative;
}

.nav {
  position: absolute;
  top: 0;
  z-index: 100;
  width: 100%;
  height: 3.6rem;
  padding-left: 20px;
  display: flex;
  align-items: center;
  color: grey;
  box-shadow: 0 0 40px 8px rgba(0, 0, 0, 0.4);
}

.search {
  height: 60%;
  background-color: #f6f6f6;
  border: none;
  outline: none;
  border-radius: 18px;
  padding-left: 18px;
}

.pokemon-grid {
  padding-top: 3.6rem;
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.5);
}

.pokemon-item {
  box-sizing: border-box;
  width: 150px;
  min-width: 150px;
  padding: 6px;
  border: 1px solid rgba(0, 0, 0, 0.125);
  display: flex;
  flex-direction: column;
  cursor: pointer;
  overflow: hidden;
}

.pokemon-item:hover {
  background-color: #dbdbdb;
  transition: background-color 0.3s ease;
}

.img {
  height: 100px;
  margin: auto;
}

.text .id {
  font-size: 1.2rem;
  margin: 0;
}

.text .name {
  text-transform: capitalize;
  text-align: left;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
