<template>
  <div
    ref="containerRef"
    class="container"
    :style="{
      height: typeof containerHeight === 'string' ? containerHeight : containerHeight + 'px',
    }"
    @scroll="scrollHandler"
  >
    <div class="phantom" :style="{ height: `${phantomHeight}px` }"></div>
    <div class="list" :style="{ transform: `translateY(${startOffset}px)` }">
      <template v-for="(row, rowIndex) in visibleGrid" :key="startRow + rowIndex">
        <div class="grid-row" :style="{ height: itemHeight + 'px' }">
          <template
            v-for="(item, colIndex) in row"
            :key="(startRow + rowIndex) * gridItems + colIndex"
          >
            <slot
              :item="item"
              :index="(startRow + rowIndex) * gridItems + colIndex"
              :item-height="itemHeight"
            ></slot>
          </template>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts" generic="T">
import { ref, computed } from 'vue';

interface VirtGridProps {
  itemHeight?: number;
  containerHeight?: number | string;
  dataSource?: T[];
  gridItems?: number;
}

const {
  itemHeight = 40,
  containerHeight = 400,
  gridItems = 1,
  dataSource = [],
} = defineProps<VirtGridProps>();

defineSlots<{
  default(props: { item: T; index: number; itemHeight: number }): unknown;
}>();

const containerRef = ref<HTMLElement | null>(null);

const totalRows = computed(() => Math.ceil(dataSource.length / gridItems));

const visibleRowCount = computed(() => {
  const clientHeight = containerRef.value?.clientHeight ?? 0;
  return Math.ceil(clientHeight / itemHeight);
});

const startRow = ref(0);
const endRow = computed(() => Math.min(startRow.value + visibleRowCount.value, totalRows.value));

const visibleGrid = computed(() => {
  const grid: T[][] = [];
  for (let row = startRow.value; row < endRow.value; row++) {
    const rowItems = [];
    for (let col = 0; col < gridItems; col++) {
      const idx = row * gridItems + col;
      if (idx < dataSource.length) {
        rowItems.push(dataSource[idx]);
      }
    }
    grid.push(rowItems);
  }
  return grid;
});

const phantomHeight = computed(() => itemHeight * totalRows.value);

const startOffset = computed(() => startRow.value * itemHeight);

function scrollHandler() {
  const scrollTop = containerRef.value?.scrollTop ?? 0;
  startRow.value = Math.floor(scrollTop / itemHeight);
}
</script>

<style>
.container {
  position: relative;
  overflow: auto;
}

.phantom {
  position: absolute;
  width: 100%;
}

.list {
  position: absolute;
  width: 100%;
  left: 0;
  top: 0;
}

.grid-row {
  width: 100%;
  display: flex;
}
</style>
