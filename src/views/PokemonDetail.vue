<template>
  <div class="detail-container" v-if="!isLoading && pokemonDetail">
    <div :class="['nav', themeColor]">
      <div class="arrow-container" @click="router.push('/pokemon')">
        <img class="arrow-left" src="/src/assets/pokemon/right-arrow.png" alt="arrow" />
      </div>
      <h1 class="name">{{ pokemonDetail.name.toUpperCase() }}</h1>
    </div>
    <div class="properties">
      <div class="basic">
        <table>
          <tbody>
            <tr>
              <td>ID</td>
              <td>#{{ pokemonDetail.id }}</td>
            </tr>
            <tr>
              <td>Height</td>
              <td>{{ pokemonDetail.height }}m</td>
            </tr>
            <tr>
              <td>Weight</td>
              <td>{{ pokemonDetail.weight }}kg</td>
            </tr>
            <tr>
              <td>Abilities</td>
              <td>
                <span
                  :class="['text-bg', themeColor]"
                  v-for="{ ability } in pokemonDetail.abilities"
                  :key="ability.name"
                  >{{ ability.name.toUpperCase() }}</span
                >
              </td>
            </tr>
            <tr>
              <td>Type</td>
              <td>
                <div class="type-container">
                  <div
                    :class="['text-bg type-box', type.name]"
                    v-for="{ type } in pokemonDetail.types"
                    :key="type.name"
                  >
                    <span>{{ upperFirst(type.name) }}</span>
                    <img
                      class="type-img"
                      :src="`/src/assets/pokemon/type-icons/${type.name}.png`"
                      :alt="type.name"
                    />
                  </div>
                </div>
              </td>
            </tr>
            <tr>
              <td>Forms</td>
              <td>
                <span
                  :class="['text-bg', themeColor]"
                  v-for="item in pokemonDetail.forms"
                  :key="item.name"
                  >{{ item.name.toUpperCase() }}</span
                >
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="img-container">
        <img
          v-if="pokemonDetail.id"
          :src="getPokemonImage(pokemonDetail.id)"
          :alt="pokemonDetail.name"
          class="img"
        />
      </div>
      <div class="stats">
        <table>
          <tbody>
            <tr v-for="{ base_stat, stat } in pokemonDetail.stats" :key="stat.name">
              <td>{{ formatStatName(stat.name, stat.name === 'hp') }}</td>
              <td>
                <PokemonStat :current="base_stat" :themeColor="themeColor"></PokemonStat>
              </td>
            </tr>
            <tr>
              <td>Total</td>
              <td>{{ pokemonDetail.stats.reduce((acc, { base_stat }) => acc + base_stat, 0) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    <h3>
      <span :class="['text-bg', themeColor]">{{ 'Evolution-Chain'.toUpperCase() }}</span>
    </h3>
    <div class="evolutions">
      <template v-for="(evolution, index) in pokemonDetail.evolutions" :key="evolution.name">
        <div class="evolution-arrow" v-if="index">
          <div class="trigger" v-if="evolution.trigger.name">
            {{ upperFirst(evolution.trigger.name) }} {{ evolution.trigger.value }}
          </div>
          <div class="trigger" v-else>?</div>
          <img class="arrow" src="/src/assets/pokemon/right-arrow.png" alt="arrow" />
        </div>
        <div
          class="evolution"
          :style="{ cursor: evolution.id !== pokemonDetail.id ? 'pointer' : 'default' }"
          @click="handleEvolutionClick(evolution.id)"
        >
          <img
            v-if="evolution.id"
            :src="getPokemonImage(evolution.id)"
            :alt="evolution.name"
            class="img"
          />
          <div v-if="evolution.id" class="id">#{{ evolution.id }}</div>
          <div :class="['name text-bg', themeColor]">{{ evolution.name.toUpperCase() }}</div>
          <div class="type-container">
            <div
              :class="['type-box', type.name]"
              v-for="{ type } in evolution.types"
              :key="type.name"
            >
              <img
                class="type-img"
                :src="`/src/assets/pokemon/type-icons/${type.name}.png`"
                :alt="type.name"
              />
            </div>
          </div>
        </div>
      </template>
    </div>
  </div>
  <Loading v-if="isLoading" />
</template>

<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { usePokemonStore } from '@/stores/pokemon'
import { formatStatName, getPokemonImage, upperFirst } from '@/util/pokemon'
import PokemonStat from '@/components/PokemonStat.vue'
import Loading from '@/components/PokemonLoading.vue'

const router = useRouter()

const route = useRoute()
const store = usePokemonStore()

const { pokemonDetail, isLoading } = storeToRefs(store)
const { fetchPokemonDetail } = store

const handleEvolutionClick = (id: number) => {
  if (id === pokemonDetail.value?.id) return
  router.push(`/pokemon/${id}`)
}

const themeColor = computed(() => {
  const speciesColor = pokemonDetail.value?.speciesColor
  return speciesColor || ''
})

watch(
  () => route.params.id,
  async (id) => {
    await fetchPokemonDetail(Number(id))
    if (!pokemonDetail.value) {
      alert('Pokemon not found')
      router.push('/pokemon')
    }
  },
  {
    immediate: true,
  },
)
</script>

<style scoped>
@import '/src/assets/pokemon/pokemon.css';

.detail-container {
  margin-top: 2rem;
  position: relative;
}

.nav {
  position: sticky;
  top: 0;
  z-index: 100;
  width: 100%;
  height: 3.6rem;
  padding-left: 20px;
  display: flex;
  align-items: center;
  box-shadow: 0 0 40px 8px rgba(0, 0, 0, 0.4);
  border-radius: 8px;
}

h1,
h3 {
  text-align: center;
}

.arrow-container {
  position: relative;
  width: 1rem;
  height: 1rem;
  overflow: hidden;
  cursor: pointer;
}

.arrow-left {
  width: 1rem;
  height: 1rem;
  position: absolute;
  top: 0;
  left: 100%;
  filter: drop-shadow(1rem 0px #fff);
  transform: rotate(180deg);
}

.name {
  flex: 1;
}

.properties {
  width: 100%;
  margin-top: 2rem;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
}

.basic,
.stats {
  perspective: 400px;
}

.basic table {
  transition: 0.3s;
  transform: rotateY(30deg);
}

.stats table {
  transition: 0.3s;
  transform: rotateY(-30deg);
}

table:hover {
  transform: rotateY(0deg);
}

.type-container {
  display: flex;
  align-items: center;
}

td .type-box {
  display: flex;
  align-items: center;
}

.type-box .type-img {
  height: 20px;
  margin-left: 1rem;
}

.properties,
.evolutions {
  margin-bottom: 3rem;
}

.img-container {
  flex: 1;
  display: flex;
  justify-content: center;
}

.img-container .img {
  max-width: 90%;
}

table td {
  padding: 0.75rem;
}

table tr td:first-child {
  font-weight: 700;
  text-align: right;
}

.text-bg {
  border-radius: 4px;
  padding: 4px 6px;
  margin-right: 6px;
  color: #fff;
}

.chain-title {
  padding: 4px;
  border-radius: 4px;
  background-color: #ff8a80;
  color: #fff;
}

.evolutions {
  display: flex;
  justify-content: space-around;
  align-items: center;
  flex-wrap: wrap;
}

.evolution {
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
  margin: 1rem 0;
  cursor: pointer;
}

.evolution .img {
  height: 100px;
  margin: auto;
}

.evolution-arrow {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.evolution-arrow .arrow {
  height: 40px;
}

.evolution .id {
  margin: 4px 0;
}

.evolution .name {
  margin-bottom: 6px;
  margin-right: 0;
}

.evolution .type-box {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  padding: 0;
  margin: 5px;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
}

.evolution .type-img {
  margin: 0;
  height: 60%;
  width: 60%;
}

@media (max-width: 1200px) {
  .img-container,
  .basic,
  .stats {
    flex: 0 0 100%;
    max-width: 100%;
    display: flex;
    justify-content: center;
  }

  .basic table,
  .stats table {
    transform: rotateY(0deg);
  }

  .evolution-arrow,
  .evolution {
    flex: 0 0 100%;
    max-width: 100%;
  }

  .evolution-arrow .arrow {
    transform: rotate(90deg);
  }
}
</style>
