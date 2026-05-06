<template>
  <div class="fixed top-6 right-6 z-50 flex flex-col space-y-2 pointer-events-none">
    <TransitionGroup 
      enter-active-class="transform ease-out duration-300 transition"
      enter-from-class="translate-y-2 opacity-0 sm:translate-y-0 sm:translate-x-2"
      enter-to-class="translate-y-0 opacity-100 sm:translate-x-0"
      leave-active-class="transition ease-in duration-100"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div 
        v-for="(toast, index) in uiStore.toasts" 
        :key="toast?.id || index"
        v-if="toast"
        class="pointer-events-auto max-w-sm w-full bg-white  rounded-xl pointer-events-auto ring-1 ring-black ring-opacity-5 overflow-hidden border border-neutral-100"
      >
        <div class="p-4 flex items-center space-x-4">
          <div class="flex-shrink-0">
             <div v-if="toast.type === 'success'" class="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center">
                <CheckCircleIcon class="w-5 h-5 text-green-500" />
             </div>
             <div v-else-if="toast.type === 'error'" class="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center">
                <XCircleIcon class="w-5 h-5 text-red-500" />
             </div>
          </div>
          <div class="flex-1">
            <p class="text-xs font-bold text-neutral-900">{{ toast.message }}</p>
          </div>
        </div>
      </div>
    </TransitionGroup>
  </div>
</template>

<script setup>
import { CheckCircleIcon, XCircleIcon } from 'lucide-vue-next'
const uiStore = useUiStore()
</script>
