import type { Ref } from 'vue'
import type { CreateProxyPayload, Proxy } from '@/entities/proxy'

import { ref } from 'vue'
import {
  checkProxy,
  createProxy,
  deleteProxy,
  getProxies,
  updateProxy,
} from '@/entities/proxy'

interface ProxyForm {
  host: string
  port: number | null
  username: string
  password: string
}

interface UseProxyManagerReturn {
  proxies: Ref<Array<Proxy>>
  form: Ref<ProxyForm>
  isLoading: Ref<boolean>
  isCreating: Ref<boolean>
  errorMessage: Ref<string | null>
  editingProxyId: Ref<number | null>
  loadProxies: () => Promise<void>
  submitProxyHandler: () => Promise<void>
  editProxyHandler: (proxy: Proxy) => void
  checkProxyHandler: (id: number) => Promise<void>
  deleteProxyHandler: (id: number) => Promise<void>
  resetForm: () => void
  isEditMode: () => boolean
  getStatusLabel: (status: Proxy['status']) => string
  getCheckedAtLabel: (checkedAt: string | null) => string
}

const createProxyPayload = (form: ProxyForm): CreateProxyPayload => ({
  host: form.host,
  port: form.port ?? 0,
  username: form.username || null,
  password: form.password || null,
})

const useProxyManager = (): UseProxyManagerReturn => {
  const proxies: Ref<Array<Proxy>> = ref([])
  const form: Ref<ProxyForm> = ref({
    host: '',
    port: null,
    username: '',
    password: '',
  })

  const isLoading: Ref<boolean> = ref(false)
  const isCreating: Ref<boolean> = ref(false)
  const errorMessage: Ref<string | null> = ref(null)
  const editingProxyId: Ref<number | null> = ref(null)

  const isEditMode = (): boolean => editingProxyId.value !== null

  const resetForm = (): void => {
    editingProxyId.value = null

    form.value = {
      host: '',
      port: null,
      username: '',
      password: '',
    }
  }

  const getStatusLabel = (status: Proxy['status']): string => {
    const statusLabels: Record<Proxy['status'], string> = {
      unchecked: 'Не проверялся',
      working: 'Работает',
      failed: 'Не работает',
    }

    return statusLabels[status]
  }

  const getCheckedAtLabel = (checkedAt: string | null): string => {
    if (checkedAt === null) return 'Не проверялся'

    return new Intl.DateTimeFormat('ru-RU', {
      dateStyle: 'short',
      timeStyle: 'short',
    }).format(new Date(checkedAt))
  }

  const loadProxies = async (): Promise<void> => {
    isLoading.value = true
    errorMessage.value = null

    try {
      proxies.value = await getProxies()
    } catch {
      errorMessage.value = 'Не удалось загрузить список прокси'
    } finally {
      isLoading.value = false
    }
  }

  const submitProxyHandler = async (): Promise<void> => {
    if (!form.value.host || form.value.port === null) {
      errorMessage.value = 'Заполните host и port'
      return
    }

    isCreating.value = true
    errorMessage.value = null

    const payload = createProxyPayload(form.value)

    try {
      if (editingProxyId.value !== null) {
        const updatedProxy = await updateProxy(editingProxyId.value, payload)

        proxies.value = proxies.value.map((proxy: Proxy): Proxy => {
          if (proxy.id !== updatedProxy.id) return proxy

          return updatedProxy
        })

        resetForm()
        return
      }

      const proxy = await createProxy(payload)

      proxies.value = [proxy, ...proxies.value]
      resetForm()
    } catch {
      errorMessage.value = editingProxyId.value === null
        ? 'Не удалось добавить прокси'
        : 'Не удалось обновить прокси'
    } finally {
      isCreating.value = false
    }
  }

  const editProxyHandler = (proxy: Proxy): void => {
    editingProxyId.value = proxy.id

    form.value = {
      host: proxy.host,
      port: proxy.port,
      username: proxy.username ?? '',
      password: '',
    }
  }

  const checkProxyHandler = async (id: number): Promise<void> => {
    errorMessage.value = null

    try {
      const checkedProxy = await checkProxy(id)

      proxies.value = proxies.value.map((proxy: Proxy): Proxy => {
        if (proxy.id !== checkedProxy.id) return proxy

        return checkedProxy
      })
    } catch {
      errorMessage.value = 'Не удалось обновить статус прокси'
    }
  }

  const deleteProxyHandler = async (id: number): Promise<void> => {
    errorMessage.value = null

    try {
      await deleteProxy(id)

      proxies.value = proxies.value.filter((proxy: Proxy): boolean => proxy.id !== id)
    } catch {
      errorMessage.value = 'Не удалось удалить прокси'
    }
  }

  return {
    proxies,
    form,
    isLoading,
    isCreating,
    errorMessage,
    editingProxyId,
    loadProxies,
    submitProxyHandler,
    editProxyHandler,
    checkProxyHandler,
    deleteProxyHandler,
    resetForm,
    isEditMode,
    getStatusLabel,
    getCheckedAtLabel,
  }
}

export { useProxyManager }
export type { ProxyForm }