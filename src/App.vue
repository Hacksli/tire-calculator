<script setup>
import { ref } from 'vue'
import TireCalculator from './components/TireCalculator.vue'
import TireCompare from './components/TireCompare.vue'
import CarSelector from './components/CarSelector.vue'

const tab = ref('calc')
const tabs = [
  { id: 'calc', label: '📐 Калькулятор' },
  { id: 'compare', label: '⚖️ Порівняння' },
  { id: 'car', label: '🚗 Підбір' },
]
</script>

<template>
  <div class="max-w-4xl mx-auto px-4 py-6">
    <h1 class="text-3xl font-bold text-center text-gray-800 mb-2">🛞 Калькулятор шин</h1>
    <p class="text-center text-gray-500 mb-6">Розрахунок, порівняння та підбір розмірів шин</p>
    
    <div class="flex justify-center gap-2 mb-8">
      <button
        v-for="t in tabs" :key="t.id"
        @click="tab = t.id"
        class="px-4 py-2 rounded-lg font-medium transition-all text-sm sm:text-base"
        :class="tab === t.id ? 'bg-blue-600 text-white shadow-lg' : 'bg-white text-gray-600 hover:bg-gray-100 border'"
      >{{ t.label }}</button>
    </div>

    <TireCalculator v-if="tab === 'calc'" />
    <TireCompare v-else-if="tab === 'compare'" />
    <CarSelector v-else />
  </div>
</template>
