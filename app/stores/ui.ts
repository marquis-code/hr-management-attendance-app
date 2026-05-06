import { defineStore } from 'pinia'

export const useUiStore = defineStore('ui', {
  state: () => ({
    toasts: [] as { id: number; message: string; type: 'success' | 'error' | 'info' }[],
    modal: {
      show: false,
      title: '',
      message: '',
      onConfirm: null as (() => void) | null,
    }
  }),
  actions: {
    showToast(message: string, type: 'success' | 'error' | 'info' = 'success') {
      const id = Date.now()
      this.toasts.push({ id, message, type })
      setTimeout(() => {
        this.toasts = this.toasts.filter(t => t.id !== id)
      }, 3000)
    },
    showAlert(title: string, message: string) {
      this.modal = {
        show: true,
        title,
        message,
        onConfirm: null
      }
    },
    showConfirm(title: string, message: string, onConfirm: () => void) {
      this.modal = {
        show: true,
        title,
        message,
        onConfirm
      }
    },
    closeModal() {
      this.modal.show = false
    }
  }
})
