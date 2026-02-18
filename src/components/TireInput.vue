<script setup>
import { ref, watch } from 'vue'

const props = defineProps({ label: String, modelValue: Object })
const emit = defineEmits(['update:modelValue'])

const width = ref(props.modelValue?.width ?? 205)
const profile = ref(props.modelValue?.profile ?? 55)
const rim = ref(props.modelValue?.rim ?? 16)

const widths = [145,155,165,175,185,195,205,215,225,235,245,255,265,275,285,295,305,315]
const profiles = [25,30,35,40,45,50,55,60,65,70,75,80]
const rims = [13,14,15,16,17,18,19,20,21,22]

watch([width, profile, rim], () => {
  emit('update:modelValue', { width: width.value, profile: profile.value, rim: rim.value })
}, { immediate: true })
</script>

<template>
  <div>
    <p v-if="label" class="font-semibold text-gray-700 mb-2">{{ label }}</p>
    <div class="flex gap-2 items-end flex-wrap">
      <div>
        <label class="text-xs text-gray-500">Ширина</label>
        <select v-model.number="width" class="block border rounded-lg px-3 py-2 bg-white">
          <option v-for="w in widths" :key="w" :value="w">{{ w }}</option>
        </select>
      </div>
      <span class="text-2xl text-gray-400 pb-1">/</span>
      <div>
        <label class="text-xs text-gray-500">Профіль</label>
        <select v-model.number="profile" class="block border rounded-lg px-3 py-2 bg-white">
          <option v-for="p in profiles" :key="p" :value="p">{{ p }}</option>
        </select>
      </div>
      <span class="text-2xl text-gray-400 pb-1">R</span>
      <div>
        <label class="text-xs text-gray-500">Діаметр</label>
        <select v-model.number="rim" class="block border rounded-lg px-3 py-2 bg-white">
          <option v-for="r in rims" :key="r" :value="r">{{ r }}</option>
        </select>
      </div>
    </div>
  </div>
</template>
