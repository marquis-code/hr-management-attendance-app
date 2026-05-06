export const useUiStore = () => {
    const toasts = useState('ui_toasts', () => [] as { id: number; message: string; type: 'success' | 'error' | 'info' }[])
    const modal = useState('ui_modal', () => ({
        show: false,
        title: '',
        message: '',
        onConfirm: null as (() => void) | null,
    }))

    const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
        const id = Date.now()
        toasts.value.push({ id, message, type })
        setTimeout(() => {
            toasts.value = toasts.value.filter(t => t.id !== id)
        }, 3000)
    }

    const showAlert = (title: string, message: string) => {
        modal.value = {
            show: true,
            title,
            message,
            onConfirm: null
        }
    }

    const showConfirm = (title: string, message: string, onConfirm: () => void) => {
        modal.value = {
            show: true,
            title,
            message,
            onConfirm
        }
    }

    const closeModal = () => {
        modal.value.show = false
    }

    return {
        toasts,
        modal,
        showToast,
        showAlert,
        showConfirm,
        closeModal
    }
}
