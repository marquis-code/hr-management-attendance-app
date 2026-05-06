import { useApiFactory } from '~/composables/core/useApiFactory'

export const useAttendance = () => {
  const factory = useApiFactory()
  const uiStore = useUiStore()
  
  const logs = ref([])
  const isCheckedIn = ref(false)
  const loading = ref(false)

  const fetchLogs = async () => {
    try {
      const data = await factory.attendance.getMyRecords()
      if (!Array.isArray(data)) {
          logs.value = []
          return
      }
      logs.value = data.map((record: any) => ({
        id: record.id,
        type: record.checkOutTime ? 'OUT' : 'IN',
        time: new Date(record.checkOutTime || record.checkInTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        date: new Date(record.date).toLocaleDateString([], { month: 'short', day: 'numeric' }),
        location: record.checkOutLocation?.address || record.checkInLocation?.address || 'Unknown'
      }))
      isCheckedIn.value = data.length > 0 && !data[0].checkOutTime
    } catch (e) {
      console.error('Fetch error', e)
    }
  }

  const performAction = async (location: any, isCheckIn: boolean) => {
    loading.value = true
    try {
      if (isCheckIn) {
        await factory.attendance.checkIn({ location, method: 'WEB' })
      } else {
        await factory.attendance.checkOut({ location })
      }
      await fetchLogs()
      uiStore.showToast('Attendance updated successfully', 'success')
      return true
    } catch (e: any) {
      uiStore.showAlert('Action Failed', e.response?.data?.message || 'Verification failed')
      return false
    } finally {
      loading.value = false
    }
  }

  return {
    logs,
    isCheckedIn,
    loading,
    fetchLogs,
    performAction
  }
}
