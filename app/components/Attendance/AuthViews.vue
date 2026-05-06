<template>
  <div class="flex-1 flex flex-col justify-center space-y-8 py-12" v-if="state === 'landing'">
    <div class="space-y-4">
      <div class="w-16 h-16 bg-black rounded-3xl flex items-center justify-center text-white font-black text-2xl">CF</div>
      <h1 class="text-4xl font-black tracking-tight leading-none">Smart Attendance <br/><span class="text-neutral-900 font-medium text-2xl">for Capital Field Staff</span></h1>
      <p class="text-sm font-semibold text-neutral-500 leading-relaxed">Secure, location-aware check-in system. Please ensure your GPS is enabled before proceeding.</p>
    </div>
    <div class="space-y-4">
      <div class="flex items-center space-x-4 p-4 bg-white rounded-2xl  border border-neutral-100 font-bold text-xs text-black">
        <MapPinIcon class="w-5 h-5 text-blue-500" /> Geofencing active
      </div>
      <div class="flex items-center space-x-4 p-4 bg-white rounded-2xl  border border-neutral-100 font-bold text-xs text-black">
        <FingerprintIcon class="w-5 h-5 text-amber-500" /> Biometric verification
      </div>
    </div>
    <button @click="$emit('changeState', 'login')" class="w-full py-5 bg-black text-white rounded-2xl font-black text-xs tracking-widest transition-all active:scale-95">Get started</button>
  </div>

  <div class="space-y-8 py-12" v-else-if="state === 'login'">
    <button @click="$emit('changeState', 'landing')" class="p-3 bg-white rounded-full hover:bg-black hover:text-white transition-all"><ArrowLeftIcon class="w-4 h-4" /></button>
    <div class="space-y-2">
      <h2 class="text-3xl font-black tracking-tight text-black">Staff login</h2>
      <p class="text-xs font-bold text-gray-400 tracking-tight">Enter your credentials to continue</p>
    </div>
    <div class="space-y-4">
      <input v-model="staffId" type="text" placeholder="Staff ID" class="w-full p-5 bg-white border border-gray-300 rounded-2xl font-bold text-xs outline-none focus:border-black transition-all" />
      <input v-model="password" type="password" placeholder="Password" class="w-full p-5 bg-white border border-gray-300 rounded-2xl font-bold text-xs outline-none focus:border-black transition-all" />
    </div>
    <button @click="$emit('login', {staffId, password})" :disabled="loading" class="w-full py-5 bg-black text-white rounded-2xl font-black text-xs tracking-widest disabled:opacity-50 transition-all active:scale-95">
      {{ loading ? 'Verifying...' : 'Sign in' }}
    </button>
  </div>
</template>

<script setup>
import { MapPinIcon, FingerprintIcon, ArrowLeftIcon } from 'lucide-vue-next'
defineProps(['state', 'loading'])
const staffId = ref('')
const password = ref('')
</script>
