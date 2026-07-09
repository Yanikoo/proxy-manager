<template>
  <VTable :columns="columns" :rows="proxies">
    <template #status="{ row }">
      <VStatusBadge :text="getStatusLabel(row.status)" :variant="getStatusVariant(row.status)" />
    </template>
    <template #checkedAt="{ row }">
      {{ getCheckedAtLabel(row.checkedAt) }}
    </template>
    <template #actions="{ row }">
      <div class="actions">
        <VButton variant="secondary" @click="$emit('edit', row)">
          Редактировать
        </VButton>
        <VButton variant="secondary" @click="$emit('check', row.id)">
          Обновить статус
        </VButton>
        <VButton variant="danger" @click="$emit('delete', row.id)">
          Удалить
        </VButton>
      </div>
    </template>
  </VTable>
</template>

<script setup lang="ts">
import type { Proxy } from '@/entities/proxy'

import { VButton, VStatusBadge, VTable } from '@/shared/ui'

interface Props {
  proxies: Array<Proxy>
  getStatusLabel: (status: Proxy['status']) => string
  getCheckedAtLabel: (checkedAt: string | null) => string
}

interface Emits {
  edit: [proxy: Proxy]
  check: [id: number]
  delete: [id: number]
}

type StatusVariant = 'neutral' | 'success' | 'danger'

defineProps<Props>()
defineEmits<Emits>()

const columns = [
  {
    key: 'id',
    label: 'ID',
  },
  {
    key: 'host',
    label: 'Host',
  },
  {
    key: 'port',
    label: 'Port',
  },
  {
    key: 'status',
    label: 'Status',
  },
  {
    key: 'checkedAt',
    label: 'Checked at',
  },
  {
    key: 'actions',
    label: 'Actions',
  },
]

const STATUS_VARIANT_MAP = {
  unchecked: 'neutral',
  working: 'success',
  failed: 'danger',
} as const satisfies Record<Proxy['status'], StatusVariant>

const getStatusVariant = (status: Proxy['status']): StatusVariant => STATUS_VARIANT_MAP[status]
</script>

<style scoped lang="scss">
.actions {
  display: flex;
  align-items: center;
  gap: 1.6rem;
}
</style>