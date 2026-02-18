<script setup>
import { ref, computed } from 'vue'
import TireInput from './TireInput.vue'
import TireVisual from './TireVisual.vue'
import { calcTire } from '../utils/tire.js'

const input = ref({ width: 205, profile: 55, rim: 16 })
const tire = computed(() => calcTire(input.value.width, input.value.profile, input.value.rim))
</script>

<template>
  <div class="bg-white rounded-2xl shadow-lg p-6">
    <h2 class="text-xl font-bold text-gray-800 mb-4">📐 Калькулятор розмірів шин</h2>
    
    <TireInput v-model="input" />

    <TireVisual :tires="[tire]" class="my-6" />

    <div class="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-4">
      <div class="bg-blue-50 rounded-xl p-4 text-center">
        <p class="text-xs text-gray-500">Зовнішній діаметр</p>
        <p class="text-2xl font-bold text-blue-600">{{ tire.outerDiameter }}<span class="text-sm"> мм</span></p>
        <p class="text-xs text-gray-400">{{ tire.outerDiameterInch }}"</p>
      </div>
      <div class="bg-green-50 rounded-xl p-4 text-center">
        <p class="text-xs text-gray-500">Ширина</p>
        <p class="text-2xl font-bold text-green-600">{{ tire.width }}<span class="text-sm"> мм</span></p>
        <p class="text-xs text-gray-400">{{ tire.widthInch }}"</p>
      </div>
      <div class="bg-purple-50 rounded-xl p-4 text-center">
        <p class="text-xs text-gray-500">Висота профілю</p>
        <p class="text-2xl font-bold text-purple-600">{{ tire.sidewall }}<span class="text-sm"> мм</span></p>
        <p class="text-xs text-gray-400">{{ tire.sidewallInch }}"</p>
      </div>
      <div class="bg-orange-50 rounded-xl p-4 text-center">
        <p class="text-xs text-gray-500">Довжина кола</p>
        <p class="text-2xl font-bold text-orange-600">{{ tire.circumference }}<span class="text-sm"> мм</span></p>
      </div>
      <div class="bg-rose-50 rounded-xl p-4 text-center">
        <p class="text-xs text-gray-500">Оборотів на км</p>
        <p class="text-2xl font-bold text-rose-600">{{ tire.revsPerKm }}</p>
      </div>
      <div class="bg-cyan-50 rounded-xl p-4 text-center">
        <p class="text-xs text-gray-500">Розмір</p>
        <p class="text-xl font-bold text-cyan-600">{{ tire.label }}</p>
      </div>
    </div>
  </div>
</template>
