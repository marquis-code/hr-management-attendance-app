<template>
  <Transition 
    enter-active-class="ease-out duration-300"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="ease-in duration-200"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div v-if="uiStore.modal.show" class="fixed inset-0 z-[60] overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-6">
      <div class="bg-white w-full max-w-sm rounded-[2rem] overflow-hidden  transform transition-all border border-white/20">
        <div class="p-8 text-center space-y-6">
          <div class="w-20 h-20 bg-neutral-100 rounded-3xl mx-auto flex items-center justify-center">
            <AlertCircleIcon class="w-10 h-10 text-neutral-900" />
          </div>
          <div class="space-y-2">
            <h3 class="text-xl font-black tracking-tight text-neutral-900">{{ uiStore.modal.title }}</h3>
            <p class="text-xs font-semibold text-neutral-500 leading-relaxed">{{ uiStore.modal.message }}</p>
          </div>
          <div class="flex flex-col space-y-3">
             <button 
               @click="confirm"
               class="w-full py-4 bg-black text-white rounded-2xl font-bold text-xs uppercase tracking-widest hover:scale-[0.98] transition-transform"
             >
               {{ uiStore.modal.onConfirm ? 'Confirm' : 'Got it' }}
             </button>
             <button 
               v-if="uiStore.modal.onConfirm"
               @click="uiStore.closeModal()"
               class="w-full py-4 bg-neutral-100 text-neutral-900 rounded-2xl font-bold text-xs uppercase tracking-widest"
             >
               Cancel
             </button>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { AlertCircleIcon } from 'lucide-vue-next'
const uiStore = useUiStore()

const confirm = () => {
  if (uiStore.modal.onConfirm) {
    uiStore.modal.onConfirm()
  }
  uiStore.closeModal()
}
</script>
