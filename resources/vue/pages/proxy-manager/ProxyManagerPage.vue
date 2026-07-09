<template>
  <main class="page">
    <VCard class="headerCard" centered>
      <p class="eyebrow">
        Proxy Manager
      </p>
      <h1 class="title">
        Управление прокси-серверами
      </h1>
      <p class="description">
        Добавляйте прокси, проверяйте статус и управляйте списком в одном интерфейсе.
      </p>
    </VCard>
    <VCard class="contentCard">
      <div class="sectionHeader">
        <div>
          <h2 class="sectionTitle">
            {{ isEditMode() ? 'Редактировать прокси' : 'Добавить прокси' }}
          </h2>
          <p class="sectionDescription">
            Укажите host, port и при необходимости данные авторизации.
          </p>
        </div>
      </div>
      <form class="form" @submit.prevent="submitProxyHandler">
        <VInput v-model="form.host" label="Host" placeholder="127.0.0.1" type="text" />
        <VInput v-model="form.port" label="Port" min="1" max="65535" placeholder="8080" type="number" />
        <VInput v-model="form.username" label="Username" placeholder="optional" type="text" />
        <VInput v-model="form.password" label="Password" placeholder="optional" type="password" />
        <div class="formActions">
          <VButton type="submit" :disabled="isCreating">
            {{ isCreating ? 'Сохраняем...' : isEditMode() ? 'Сохранить' : 'Добавить прокси' }}
          </VButton>
          <VButton v-if="isEditMode()" variant="secondary" type="button" :disabled="isCreating" @click="resetForm">
            Отмена
          </VButton>
        </div>
      </form>
    </VCard>
    <VCard class="contentCard">
      <div class="sectionHeader">
        <div>
          <h2 class="sectionTitle">
            Список прокси
          </h2>
          <p class="sectionDescription">
            Всего: {{ proxies.length }}
          </p>
        </div>
        <VButton variant="secondary" type="button" :disabled="isLoading" @click="loadProxies">
          Обновить список
        </VButton>
      </div>
      <p v-if="errorMessage" class="error">
        {{ errorMessage }}
      </p>
      <p v-if="isLoading" class="emptyText">
        Загружаем прокси...
      </p>
      <ProxyTable v-else-if="proxies.length" :proxies="proxies" :get-status-label="getStatusLabel"
        :get-checked-at-label="getCheckedAtLabel" @edit="editProxyHandler" @check="checkProxyHandler"
        @delete="deleteProxyHandler" />
      <p v-else class="emptyText">
        Прокси пока не добавлены.
      </p>
    </VCard>
  </main>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'

import { VButton, VCard, VInput } from '@/shared/ui'
import { useProxyManager } from './model'
import { ProxyTable } from './ui'

const {
  proxies,
  form,
  isLoading,
  isCreating,
  errorMessage,
  loadProxies,
  submitProxyHandler,
  editProxyHandler,
  checkProxyHandler,
  deleteProxyHandler,
  resetForm,
  isEditMode,
  getStatusLabel,
  getCheckedAtLabel,
} = useProxyManager()

onMounted((): void => {
  loadProxies()
})
</script>

<style scoped lang="scss">
.page {
  min-height: 100vh;
  padding: 4rem 1.6rem 6rem;
  background: var(--background-secondary, #f3f6f9);
}

.headerCard {
  position: relative;
  padding: 5.6rem 3.2rem 4.8rem;
  border: 0.1rem solid var(--color-border, #d7dde5);
  background: var(--color-surface, #ffffff);
}

.contentCard {
  margin-top: 2.4rem;
  border: 0.1rem solid var(--color-border, #d7dde5);
  background: var(--color-surface, #ffffff);
}

.eyebrow {
  position: absolute;
  top: 2.4rem;
  left: 3.2rem;
  margin: 0;
  color: var(--color-primary, #38bdf8);
  font-size: 1.2rem;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.title {
  max-width: 72rem;
  margin: 0 auto;
  font-size: 6.2rem;
  line-height: 0.95;
  letter-spacing: -0.08em;
}

.description {
  max-width: 52rem;
  margin: 2rem auto 0;
  color: var(--color-text-muted, #667085);
  font-size: 1.7rem;
  line-height: 1.7;
}

.sectionHeader {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.6rem;
  margin-bottom: 2.4rem;
}

.sectionTitle {
  margin: 0;
  font-size: 2.4rem;
  line-height: 1.2;
}

.sectionDescription {
  margin: 0.6rem 0 0;
  color: var(--color-text-muted, #667085);
  font-size: 1.4rem;
}

.form {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.6rem;
  align-items: flex-end;
  padding: 2rem;
  border: 0.1rem solid var(--color-border, #d7dde5);
  border-radius: 2rem;
  background: var(--background-secondary, #f3f6f9);
}

.formActions {
  grid-column: 1 / -1;
  display: flex;
  justify-content: flex-end;
  gap: 1.6rem;
  margin-top: 0.8rem;
}

.emptyText,
.error {
  margin: 0;
  padding: 1.6rem;
  border: 0.1rem solid var(--color-border, #d7dde5);
  border-radius: 1.6rem;
  font-size: 1.4rem;
}

.emptyText {
  color: var(--color-text-muted, #667085);
  background: var(--background-secondary, #f3f6f9);
}

.error {
  margin-bottom: 1.6rem;
  color: #991b1b;
  background: #fee2e2;
  border-color: #fecaca;
}

@media (max-width: 1100px) {
  .form {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 720px) {
  .headerCard {
    padding: 5.6rem 2rem 3.2rem;
  }

  .title {
    font-size: 4.2rem;
  }

  .sectionHeader {
    align-items: flex-start;
    flex-direction: column;
  }

  .form {
    grid-template-columns: 1fr;
  }

  .formActions {
    flex-direction: column;
  }

  .formActions :deep(.vButton),
  .sectionHeader :deep(.vButton) {
    width: 100%;
  }
}
</style>