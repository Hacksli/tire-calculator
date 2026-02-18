<script setup>
import { ref, computed } from 'vue'
import TireInput from './TireInput.vue'
import TireVisual from './TireVisual.vue'
import { calcTire, compareTires } from '../utils/tire.js'

const input1 = ref({ width: 205, profile: 55, rim: 16 })
const input2 = ref({ width: 225, profile: 45, rim: 17 })

const tire1 = computed(() => calcTire(input1.value.width, input1.value.profile, input1.value.rim))
const tire2 = computed(() => calcTire(input2.value.width, input2.value.profile, input2.value.rim))
const diff = computed(() => compareTires(tire1.value, tire2.value))

function diffClass(val) {
  if (val > 0) return 'text-green-600'
  if (val < 0) return 'text-red-600'
  return 'text-gray-600'
}
function diffSign(val) {
  return val > 0 ? `+${val}` : `${val}`
}
</script>

<template>
  <div class="bg-white rounded-2xl shadow-lg p-6">
    <h2 class="text-xl font-bold text-gray-800 mb-4">⚖️ Порівняння шин</h2>
    
    <div class="grid sm:grid-cols-2 gap-6 mb-4">
      <div class="bg-blue-50 rounded-xl p-4">
        <TireInput v-model="input1" label="🔵 Оригінальна шина" />
      </div>
      <div class="bg-red-50 rounded-xl p-4">
        <TireInput v-model="input2" label="🔴 Нова шина" />
      </div>
    </div>

    <TireVisual :tires="[tire1, tire2]" />

    <h3 class="font-bold text-gray-700 mt-6 mb-3">Результати порівняння</h3>
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
      <div class="bg-gray-50 rounded-xl p-4 text-center">
        <p class="text-xs text-gray-500">Різниця діаметру</p>
        <p class="text-xl font-bold" :class="diffClass(diff.diamDiff)">{{ diffSign(diff.diamDiff) }} мм</p>
      </div>
      <div class="bg-gray-50 rounded-xl p-4 text-center">
        <p class="text-xs text-gray-500">Різниця ширини</p>
        <p class="text-xl font-bold" :class="diffClass(diff.widthDiff)">{{ diffSign(diff.widthDiff) }} мм</p>
      </div>
      <div class="bg-gray-50 rounded-xl p-4 text-center">
        <p class="text-xs text-gray-500">Зміна кліренсу</p>
        <p class="text-xl font-bold" :class="diffClass(diff.clearanceDiff)">{{ diffSign(diff.clearanceDiff) }} мм</p>
      </div>
      <div class="bg-gray-50 rounded-xl p-4 text-center">
        <p class="text-xs text-gray-500">Похибка спідометра</p>
        <p class="text-xl font-bold" :class="diffClass(diff.speedoError)">{{ diffSign(diff.speedoError) }}%</p>
      </div>
    </div>

    <div class="mt-6 overflow-x-auto">
      <table class="w-full text-sm">
        <thead>
          <tr class="border-b text-left text-gray-500">
            <th class="py-2">Параметр</th>
            <th class="py-2 text-blue-600">{{ tire1.label }}</th>
            <th class="py-2 text-red-600">{{ tire2.label }}</th>
            <th class="py-2">Різниця</th>
          </tr>
        </thead>
        <tbody class="text-gray-700">
          <tr class="border-b">
            <td class="py-2">Зовнішній діаметр</td>
            <td>{{ tire1.outerDiameter }} мм</td>
            <td>{{ tire2.outerDiameter }} мм</td>
            <td :class="diffClass(diff.diamDiff)">{{ diffSign(diff.diamDiff) }} мм</td>
          </tr>
          <tr class="border-b">
            <td class="py-2">Ширина</td>
            <td>{{ tire1.width }} мм</td>
            <td>{{ tire2.width }} мм</td>
            <td :class="diffClass(diff.widthDiff)">{{ diffSign(diff.widthDiff) }} мм</td>
          </tr>
          <tr class="border-b">
            <td class="py-2">Висота профілю</td>
            <td>{{ tire1.sidewall }} мм</td>
            <td>{{ tire2.sidewall }} мм</td>
            <td :class="diffClass(tire2.sidewall - tire1.sidewall)">{{ diffSign(Math.round((tire2.sidewall - tire1.sidewall)*10)/10) }} мм</td>
          </tr>
          <tr class="border-b">
            <td class="py-2">Оборотів на км</td>
            <td>{{ tire1.revsPerKm }}</td>
            <td>{{ tire2.revsPerKm }}</td>
            <td :class="diffClass(tire2.revsPerKm - tire1.revsPerKm)">{{ diffSign(tire2.revsPerKm - tire1.revsPerKm) }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="Math.abs(diff.speedoError) > 3" class="mt-4 bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-sm text-yellow-800">
      ⚠️ Похибка спідометра перевищує 3%. Такий розмір може бути несумісним з вашим автомобілем.
    </div>
  </div>
</template>
