<template>
  <div class="pb-10">
    <div class="flex items-center justify-between mb-4">
      <h4 class="text-xs font-bold text-black tracking-tight">Activity history</h4>
      <button class="text-[10px] font-bold text-gray-400 hover:text-black transition-colors">View all</button>
    </div>
    <div class="space-y-3">
      <div v-for="log in logs" :key="log.id" v-if="log" class="bg-white rounded-3xl p-4 flex items-center justify-between border border-gray-300">
        <div class="flex items-center space-x-4">
          <div class="w-10 h-10 rounded-xl flex items-center justify-center" :class="log.type === 'IN' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'">
            <ArrowUpRightIcon v-if="log.type === 'IN'" class="w-4 h-4" />
            <ArrowDownLeftIcon v-else class="w-4 h-4" />
          </div>
          <div>
            <p class="text-xs font-bold">Checked {{ log.type === 'IN' ? 'In' : 'Out' }}</p>
            <p class="text-[10px] text-neutral-500 leading-tight truncate max-w-[150px]">{{ log.time }} • {{ log.location }}</p>
          </div>
        </div>
        <div class="text-[10px] font-bold text-neutral-900">{{ log.date }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ArrowUpRightIcon, ArrowDownLeftIcon } from 'lucide-vue-next'
defineProps(['logs'])
</script>
