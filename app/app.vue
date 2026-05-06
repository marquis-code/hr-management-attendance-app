<template>
  <div class="min-h-screen max-w-md mx-auto flex flex-col p-6 space-y-8 bg-neutral-50">
    <UiToast />
    <UiModal />

    <AttendanceAuthViews 
      v-if="state !== 'dashboard'" 
      :state="state" 
      :loading="authLoading" 
      @change-state="s => state = s"
      @login="handleLogin"
    />

    <template v-else>
      <header class="flex items-center justify-between">
        <div class="flex items-center space-x-3">
          <div class="w-10 h-10 rounded-xl bg-black flex items-center justify-center text-white font-black text-xs">CF</div>
          <div>
            <h2 class="font-bold text-sm text-black">Attendance</h2>
            <p class="text-[10px] text-neutral-400 font-bold tracking-tight leading-none">Smart portal</p>
          </div>
        </div>
        <button @click="confirmLogout" class="p-3 bg-white rounded-full text-neutral-900  border border-neutral-100 transition-all active:scale-90"><LogOutIcon class="w-5 h-5 text-red-500" /></button>
      </header>

      <div class="bg-white rounded-[2rem]  border border-neutral-100 flex flex-col items-center justify-center py-10 space-y-2 relative overflow-hidden">
        <div v-if="!isWithinRange" class="absolute inset-0 bg-red-500/5 backdrop-blur-[1px] flex items-center justify-center z-10 p-6 text-center">
          <div class="bg-white p-4 rounded-2xl border border-red-100  space-y-1">
            <p class="text-[10px] font-black text-red-500 tracking-tight">Access restricted</p>
            <p class="text-[9px] font-bold text-neutral-600 leading-tight">Move within 200m of the office to enable clocking.</p>
          </div>
        </div>
        <p class="text-[10px] font-bold text-neutral-400 tracking-[0.3em]">{{ today }}</p>
        <h3 class="text-6xl font-black tracking-tighter text-black">{{ currentTime }}</h3>
        <div class="flex items-center space-x-2 px-3 py-1 bg-green-500/10 rounded-full">
          <div class="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse "></div>
          <span class="text-[10px] font-bold text-green-600 tracking-tight">Live sync</span>
        </div>
      </div>

      <AttendanceStatusCards :current-location="currentLocation" :is-within-range="isWithinRange" />

      <div class="flex-1 flex flex-col items-center justify-center">
        <button @click="handleAttendance" :disabled="!isWithinRange || attLoading" class="w-56 h-56 rounded-full relative group transition-all disabled:grayscale disabled:opacity-20 active:scale-95">
          <div class="absolute inset-0 rounded-full bg-black opacity-5 group-hover:opacity-10 transition-opacity"></div>
          <div class="absolute inset-8 rounded-full bg-white flex flex-col items-center justify-center  border border-neutral-50">
            <FingerprintIcon v-if="!isCheckedIn" class="w-12 h-12 text-black mb-2" />
            <LogOutIcon v-else class="w-12 h-12 text-black mb-2 rotate-180" />
            <span class="text-black font-black text-xs tracking-tight">{{ isCheckedIn ? 'Clock out' : 'Clock in' }}</span>
          </div>
          <svg class="absolute inset-0 w-full h-full -rotate-90">
            <circle cx="112" cy="112" r="108" stroke="currentColor" stroke-width="4" fill="transparent" stroke-dasharray="680" :stroke-dashoffset="680 - (680 * (progress/100))" class="text-black transition-all duration-1000" />
          </svg>
        </button>
        <p class="text-[10px] font-black text-neutral-900 mt-8 tracking-[0.3em]">Hold for scan</p>
      </div>

      <AttendanceActivityHistory :logs="logs" />
    </template>
  </div>
</template>

<script setup>
import { FingerprintIcon, LogOutIcon } from 'lucide-vue-next'

const { state, loading: authLoading, login, logout, checkAuth } = useAuth()
const { logs, isCheckedIn, loading: attLoading, fetchLogs, performAction } = useAttendance()
const { currentLocation, coords, isWithinRange, updateLocation } = useLocation()
const uiStore = useUiStore()

const currentTime = ref('')
const today = ref('')
const progress = ref(0)

const handleLogin = async (creds) => {
  if (await login(creds.staffId, creds.password)) {
    await initializeData()
  }
}

const handleAttendance = async () => {
  let intv = setInterval(() => {
    progress.value += 2
    if (progress.value >= 100) {
      clearInterval(intv)
      processAction()
    }
  }, 20)

  const processAction = async () => {
    const loc = await updateLocation()
    if (await performAction(loc, !isCheckedIn.value)) {
      progress.value = 0
    }
  }
}

const confirmLogout = () => {
  uiStore.showConfirm('Sign out?', 'Are you sure you want to exit?', logout)
}

const initializeData = async () => {
  await fetchLogs()
  try { await updateLocation() } catch {}
}

onMounted(() => {
  setInterval(() => {
    const now = new Date()
    currentTime.value = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })
    today.value = now.toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long' })
  }, 1000)
  
  if (checkAuth()) initializeData()
})
</script>

<style>
body { font-family: 'Onest', sans-serif; }
</style>