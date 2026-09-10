<template>
  <div class="stat">
    <div :class="['inner', themeColor]" :style="{ width: (current / total) * 100 + '%' }">
      <span>{{ current }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
interface PokemonStatProps {
  total?: number;
  current: number;
  themeColor: string;
}

const { current, themeColor, total = 100 } = defineProps<PokemonStatProps>();
</script>

<style scoped>
@import '/src/assets/pokemon/pokemon.css';

.stat {
  width: 200px;
  border-radius: 4px;
  background-color: #e9ecef;
  display: flex;
}

.inner {
  color: #fff;
  text-align: right;
  padding-right: 2px;
  border-radius: 4px;
}
</style>
