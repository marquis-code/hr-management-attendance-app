export const attendanceFactory = (api: any) => ({
  async checkIn(payload: { location: any; method: string }) {
    return api.post('/attendance/check-in', payload)
  },

  async checkOut(payload: { location: any }) {
    return api.post('/attendance/check-out', payload)
  },

  async getMyRecords() {
    const data = await api.get('/attendance/my')
    return data.data
  },

  async login(payload: any) {
    const data = await api.post('/auth/login', payload)
    return data.data
  }
})
