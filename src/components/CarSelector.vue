<script setup>
import { ref, computed } from 'vue'
import { carDatabase, parseSize, calcTire } from '../utils/tire.js'
import TireVisual from './TireVisual.vue'

const brands = [...new Set(carDatabase.map(c => c.brand))].sort()
const selectedBrand = ref('')
const selectedModel = ref('')
const selectedSize = ref('')

const models = computed(() => {
  if (!selectedBrand.value) return []
  return carDatabase.filter(c => c.brand === selectedBrand.value)
})

const car = computed(() => {
  if (!selectedModel.value) return null
  return carDatabase.find(c => c.brand === selectedBrand.value && c.model === selectedModel.value)
})

const sizes = computed(() => car.value?.sizes || [])

const tire = computed(() => {
  if (!selectedSize.value) return null
  const p = parseSize(selectedSize.value)
  return p ? calcTire(p.width, p.profile, p.rim) : null
})

const allTires = computed(() => {
  return sizes.value.map(s => {
    const p = parseSize(s)
    return p ? calcTire(p.width, p.profile, p.rim) : null
  }).filter(Boolean)
})

function onBrandChange() {
  selectedModel.value = ''
  selectedSize.value = ''
}
function onModelChange() {
  selectedSize.value = ''
}
</script>

<template>
  <div class="bg-white rounded-2xl shadow-lg p-6">
    <h2 class="text-xl font-bold text-gray-800 mb-4">🚗 Підбір шин під автомобіль</h2>

    <div class="flex flex-wrap gap-4 mb-6">
      <div>
        <label class="text-xs text-gray-500 block mb-1">Марка</label>
        <select v-model="selectedBrand" @change="onBrandChange" class="border rounded-lg px-3 py-2 bg-white min-w-[140px]">
          <option value="">Оберіть марку</option>
          <option v-for="b in brands" :key="b" :value="b">{{ b }}</option>
        </select>
      </div>
      <div>
        <label class="text-xs text-gray-500 block mb-1">Модель</label>
        <select v-model="selectedModel" @change="onModelChange" :disabled="!selectedBrand" class="border rounded-lg px-3 py-2 bg-white min-w-[140px] disabled:opacity-50">
          <option value="">Оберіть модель</option>
          <option v-for="m in models" :key="m.model" :value="m.model">{{ m.model }} ({{ m.years }})</option>
        </select>
      </div>
    </div>

    <div v-if="car" class="mb-6">
      <h3 class="font-semibold text-gray-700 mb-3">Рекомендовані розміри для {{ car.brand }} {{ car.model }}:</h3>
      <div class="flex flex-wrap gap-2 mb-4">
        <button
          v-for="s in sizes" :key="s"
          @click="selectedSize = s"
          class="px-4 py-2 rounded-lg border font-mono transition-all"
          :class="selectedSize === s ? 'bg-blue-600 text-white border-blue-600' : 'bg-white hover:bg-gray-50'"
        >{{ s }}</button>
      </div>

      <TireVisual v-if="allTires.length" :tires="allTires" />

      <div v-if="tire" class="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4">
        <div class="bg-blue-50 rounded-xl p-3 text-center">
          <p class="text-xs text-gray-500">Зовнішній діаметр</p>
          <p class="text-lg font-bold text-blue-600">{{ tire.outerDiameter }} мм</p>
        </div>
        <div class="bg-green-50 rounded-xl p-3 text-center">
          <p class="text-xs text-gray-500">Ширина</p>
          <p class="text-lg font-bold text-green-600">{{ tire.width }} мм</p>
        </div>
        <div class="bg-purple-50 rounded-xl p-3 text-center">
          <p class="text-xs text-gray-500">Висота профілю</p>
          <p class="text-lg font-bold text-purple-600">{{ tire.sidewall }} мм</p>
        </div>
      </div>
    </div>

    <div v-if="!selectedBrand" class="text-center py-12 text-gray-400">
      <p class="text-4xl mb-3">🚗</p>
      <p>Оберіть марку та модель автомобіля</p>
    </div>
  </div>
</template>
