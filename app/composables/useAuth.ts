import { useApiFactory } from '~/composables/core/useApiFactory'

export const useAuth = () => {
  const factory = useApiFactory()
  const uiStore = useUiStore()
  const state = useState('app_state', () => 'landing')
  const loading = ref(false)

  const login = async (staffId: string, password: string) => {
    loading.value = true
    try {
      const email = `${staffId}@capitalfield.com`
      const data = await factory.attendance.login({ email, password })
      localStorage.setItem('token', data.accessToken)
      state.value = 'dashboard'
      uiStore.showToast('Login successful', 'success')
      return true
    } catch (e: any) {
      uiStore.showAlert('Login Failed', e.response?.data?.message || 'Invalid credentials')
      return false
    } finally {
      loading.value = false
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    state.value = 'landing'
    uiStore.showToast('Signed out')
  }

  const checkAuth = () => {
      if (process.client) {
          state.value = 'dashboard'
          return true
      }
      return false
  }

  return {
    state,
    loading,
    login,
    logout,
    checkAuth
  }
}
