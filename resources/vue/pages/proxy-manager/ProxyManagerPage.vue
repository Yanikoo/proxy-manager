<template>
  <main class="page">
    <section class="headerCard">
      <div>
        <p class="eyebrow">
          Proxy Manager
        </p>

        <h1 class="title">
          Управление прокси-серверами
        </h1>

        <p class="description">
          Добавляйте прокси, проверяйте статус и управляйте списком в одном интерфейсе.
        </p>
      </div>
    </section>

    <section class="contentCard">
      <div class="sectionHeader">
        <div>
          <h2 class="sectionTitle">
            Добавить прокси
          </h2>

          <p class="sectionDescription">
            Укажите host, port и при необходимости данные авторизации.
          </p>
        </div>
      </div>

      <form class="form" @submit.prevent="submitProxyHandler">
        <label class="field">
          <span class="label">Host</span>

          <input v-model.trim="form.host" class="input" placeholder="127.0.0.1" type="text">
        </label>

        <label class="field">
          <span class="label">Port</span>

          <input v-model.number="form.port" class="input" min="1" max="65535" placeholder="8080" type="number">
        </label>

        <label class="field">
          <span class="label">Username</span>

          <input v-model.trim="form.username" class="input" placeholder="optional" type="text">
        </label>

        <label class="field">
          <span class="label">Password</span>

          <input v-model.trim="form.password" class="input" placeholder="optional" type="password">
        </label>

        <button class="button" type="submit" :disabled="isCreating">
          {{ isCreating ? 'Сохраняем...' : isEditMode() ? 'Сохранить' : 'Добавить прокси' }}
        </button>
        <button v-if="isEditMode()" class="button secondaryButton" type="button" :disabled="isCreating"
          @click="resetForm">
          Отмена
        </button>
      </form>
    </section>

    <section class="contentCard">
      <div class="sectionHeader">
        <div>
          <h2 class="sectionTitle">
            Список прокси
          </h2>

          <p class="sectionDescription">
            Всего: {{ proxies.length }}
          </p>
        </div>

        <button class="button secondaryButton" type="button" :disabled="isLoading" @click="loadProxies">
          Обновить
        </button>
      </div>

      <p v-if="errorMessage" class="error">
        {{ errorMessage }}
      </p>

      <p v-if="isLoading" class="emptyText">
        Загружаем прокси...
      </p>

      <div v-else-if="proxies.length" class="tableWrapper">
        <table class="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Host</th>
              <th>Port</th>
              <th>Status</th>
              <th>Checked at</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="proxy in proxies" :key="proxy.id">
              <td>{{ proxy.id }}</td>
              <td>{{ proxy.host }}</td>
              <td>{{ proxy.port }}</td>
              <td>
                <span class="status">
                  {{ proxy.status }}
                </span>
              </td>
              <td>{{ proxy.checkedAt ?? 'Не проверялся' }}</td>
              <td>
                <div class="actions">
                  <button class="smallButton" type="button" @click="editProxyHandler(proxy)">
                    Редактировать
                  </button>

                  <button class="smallButton" type="button" @click="checkProxyHandler(proxy.id)">
                    Проверить
                  </button>

                  <button class="smallButton dangerButton" type="button" @click="deleteProxyHandler(proxy.id)">
                    Удалить
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p v-else class="emptyText">
        Прокси пока не добавлены.
      </p>
    </section>
  </main>
</template>

<script setup lang="ts">
import type { Ref } from 'vue'
import type { Proxy } from '@/entities/proxy'

import { onMounted, ref } from 'vue'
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

const proxies: Ref<Array<Proxy>> = ref([])
const isLoading: Ref<boolean> = ref(false)
const isCreating: Ref<boolean> = ref(false)
const errorMessage: Ref<string | null> = ref(null)
const editingProxyId: Ref<number | null> = ref(null)

const form: Ref<ProxyForm> = ref({
  host: '',
  port: null,
  username: '',
  password: '',
})

const resetForm = (): void => {
  editingProxyId.value = null

  form.value = {
    host: '',
    port: null,
    username: '',
    password: '',
  }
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

  const payload = {
    host: form.value.host,
    port: form.value.port,
    username: form.value.username || null,
    password: form.value.password || null,
  }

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

const isEditMode = (): boolean => editingProxyId.value !== null

const editProxyHandler = (proxy: Proxy): void => {
  editingProxyId.value = proxy.id

  form.value = {
    host: proxy.host,
    port: proxy.port,
    username: proxy.username ?? '',
    password: proxy.password ?? '',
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
    errorMessage.value = 'Не удалось проверить прокси'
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

onMounted((): void => {
  loadProxies()
})
</script>

<style scoped lang="scss">
.page {
  min-height: 100vh;
  padding: 4rem 1.6rem;
}

.headerCard,
.contentCard {
  max-width: 110rem;
  margin: 0 auto;
  border: 0.1rem solid var(--color-border);
  border-radius: var(--radius-xl);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
  backdrop-filter: blur(1.2rem);
}

.headerCard {
  padding: 3.2rem;
}

.contentCard {
  margin-top: 2rem;
  padding: 2.4rem;
}

.eyebrow {
  margin: 0 0 1.2rem;
  color: var(--color-primary);
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.title {
  max-width: 68rem;
  margin: 0;
  font-size: clamp(3.2rem, 7vw, 7.2rem);
  line-height: 0.95;
  letter-spacing: -0.08em;
}

.description {
  max-width: 52rem;
  margin: 2rem 0 0;
  color: var(--color-text-muted);
  font-size: 1.7rem;
  line-height: 1.7;
}

.sectionHeader {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.6rem;
  margin-bottom: 2rem;
}

.sectionTitle {
  margin: 0;
  font-size: 2.4rem;
}

.sectionDescription {
  margin: 0.4rem 0 0;
  color: var(--color-text-muted);
  font-size: 1.4rem;
}

.form {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr)) auto;
  gap: 1.2rem;
  align-items: flex-end;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.label {
  color: var(--color-text-muted);
  font-size: 1.3rem;
}

.input {
  width: 100%;
  height: 4.4rem;
  padding: 0 1.2rem;
  border: 0.1rem solid var(--color-border);
  border-radius: var(--radius-md);
  outline: none;
  color: var(--color-text);
  background: rgba(15, 23, 42, 0.72);
  transition:
    border-color var(--transition-base),
    box-shadow var(--transition-base);

  &:focus {
    border-color: var(--color-primary);
    box-shadow: 0 0 0 0.3rem rgba(56, 189, 248, 0.16);
  }
}

.button,
.smallButton {
  border: 0;
  border-radius: var(--radius-md);
  color: #07111f;
  background: var(--color-primary);
  font-weight: 700;
  transition:
    background var(--transition-base),
    transform var(--transition-base),
    opacity var(--transition-base);

  &:hover:not(:disabled) {
    background: var(--color-primary-hover);
    transform: translateY(-0.1rem);
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
}

.button {
  min-height: 4.4rem;
  padding: 0 1.6rem;
}

.secondaryButton {
  min-height: 4rem;
}

.smallButton {
  min-height: 3.2rem;
  padding: 0 1.2rem;
  font-size: 1.3rem;
}

.dangerButton {
  color: #fff;
  background: var(--color-danger);

  &:hover:not(:disabled) {
    background: #dc2626;
  }
}

.tableWrapper {
  overflow-x: auto;
}

.table {
  width: 100%;
  border-collapse: collapse;
  font-size: 1.4rem;

  th,
  td {
    padding: 1.2rem;
    border-bottom: 0.1rem solid var(--color-border);
    text-align: left;
    white-space: nowrap;
  }

  th {
    color: var(--color-text-muted);
    font-weight: 600;
  }

  td {
    color: var(--color-text);
  }
}

.status {
  display: inline-flex;
  padding: 0.4rem 0.8rem;
  border-radius: 10rem;
  background: rgba(148, 163, 184, 0.14);
  color: var(--color-text-muted);
  font-size: 1.2rem;
  font-weight: 700;
}

.actions {
  display: flex;
  gap: 0.8rem;
}

.emptyText,
.error {
  margin: 0;
  padding: 1.6rem;
  border-radius: var(--radius-md);
  font-size: 1.4rem;
}

.emptyText {
  color: var(--color-text-muted);
  background: rgba(15, 23, 42, 0.48);
}

.error {
  margin-bottom: 1.6rem;
  color: #fecaca;
  background: rgba(239, 68, 68, 0.14);
}
</style>