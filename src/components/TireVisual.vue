<script setup>
import { computed } from 'vue'

const props = defineProps({
  tires: Array, // array of calcTire results
})

const maxDiam = computed(() => Math.max(...props.tires.map(t => t.outerDiameter)))
const scale = computed(() => 200 / maxDiam.value)

const colors = ['#3b82f6', '#ef4444', '#10b981']
</script>

<template>
  <div class="flex justify-center items-end gap-8 py-4">
    <div v-for="(tire, i) in tires" :key="i" class="flex flex-col items-center">
      <svg :width="tire.width * scale + 20" :height="tire.outerDiameter * scale + 20" viewBox="0 0 220 220">
        <!-- Outer tire -->
        <ellipse
          cx="110" cy="110"
          :rx="tire.width * scale / 2"
          :ry="tire.outerDiameter * scale / 2"
          :fill="colors[i] + '22'"
          :stroke="colors[i]"
          stroke-width="2"
        />
        <!-- Rim -->
        <ellipse
          cx="110" cy="110"
          :rx="tire.width * scale / 2 - 8"
          :ry="tire.rim * 25.4 * scale / 2"
          fill="#f3f4f6"
          stroke="#9ca3af"
          stroke-width="1.5"
        />
        <!-- Hub -->
        <circle cx="110" cy="110" r="12" fill="#d1d5db" stroke="#9ca3af" stroke-width="1"/>
        <!-- Spokes -->
        <line v-for="a in 5" :key="a"
          x1="110" y1="110"
          :x2="110 + Math.cos(a * Math.PI * 2 / 5) * (tire.rim * 25.4 * scale / 2 - 10)"
          :y2="110 + Math.sin(a * Math.PI * 2 / 5) * (tire.rim * 25.4 * scale / 2 - 10)"
          stroke="#9ca3af" stroke-width="2"
        />
      </svg>
      <p class="text-sm font-bold mt-2" :style="{ color: colors[i] }">{{ tire.label }}</p>
      <p class="text-xs text-gray-500">⌀ {{ tire.outerDiameter }} мм</p>
    </div>
  </div>
</template>
