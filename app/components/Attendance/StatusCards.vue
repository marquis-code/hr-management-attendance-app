<template>
  <div class="grid grid-cols-2 gap-4">
    <div class="bg-white rounded-3xl p-4 space-y-4 border border-gray-300">
      <div class="p-2 bg-blue-500/10 rounded-lg w-fit">
        <MapPinIcon class="w-5 h-5 text-blue-500" />
      </div>
      <div>
        <p class="text-[10px] font-bold text-gray-400">Location</p>
        <p class="text-[10px] font-bold mt-1 text-black leading-tight truncate">{{ currentLocation }}</p>
      </div>
    </div>
    <div class="bg-white rounded-3xl p-4 space-y-4 border border-neutral-100 ">
      <div class="p-2 bg-amber-500/10 rounded-lg w-fit">
        <ClockIcon class="w-5 h-5 text-amber-500" />
      </div>
      <div>
        <p class="text-[10px] font-bold text-gray-400">Proximity</p>
        <p class="text-[10px] font-bold mt-1 leading-tight" :class="isWithinRange ? 'text-green-600' : 'text-red-500'">
          {{ isWithinRange ? 'Authorized' : 'Out of range' }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { MapPinIcon, ClockIcon } from 'lucide-vue-next'
defineProps(['currentLocation', 'isWithinRange'])
</script>
