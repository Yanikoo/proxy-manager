<template>
  <div class="vTableWrapper">
    <table class="vTable">
      <thead>
        <tr>
          <th v-for="column in columns" :key="column.key">
            {{ column.label }}
          </th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="row in rows" :key="getRowKey(row)">
          <td v-for="column in columns" :key="column.key">
            <slot :name="column.key" :row="row" :value="getCellValue(row, column.key)">
              {{ getCellLabel(getCellValue(row, column.key)) }}
            </slot>
          </td>
        </tr>

        <tr v-if="!rows.length">
          <td class="emptyCell" :colspan="columns.length || 1">
            <slot name="empty">
              Нет данных
            </slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts" generic="T extends object">
export interface TableColumn {
  key: string
  label: string
}

interface Props {
  columns: Array<TableColumn>
  rows: Array<T>
  rowKey?: string
}

const {
  columns,
  rows,
  rowKey = 'id',
} = defineProps<Props>()

const getCellValue = (row: T, key: string): unknown => {
  return (row as Partial<Record<string, unknown>>)[key]
}

const getRowKey = (row: T): string => {
  return String(getCellValue(row, rowKey))
}

const getCellLabel = (value: unknown): string => {
  if (value === null || value === undefined || value === '') return '-'

  return String(value)
}
</script>

<style scoped lang="scss">
.vTableWrapper {
  width: 100%;
  overflow-x: auto;
  border: 0.1rem solid var(--color-border);
  border-radius: var(--radius-xl);
  background: var(--background-secondary);
}

.vTable {
  width: 100%;
  border-collapse: collapse;
  font-size: 1.4rem;

  th,
  td {
    padding: 1.6rem;
    border-bottom: 0.1rem solid var(--color-border);
    text-align: left;
    white-space: nowrap;
  }

  th {
    color: var(--color-text-muted);
    font-weight: 700;
  }

  td {
    color: var(--color-text);
  }

  tbody tr {
    transition: background var(--transition-base);

    &:hover {
      background: rgba(148, 163, 184, 0.08);
    }

    &:last-child td {
      border-bottom: 0;
    }
  }
}

.emptyCell {
  padding: 2.4rem 1.6rem;
  color: var(--color-text-muted);
  text-align: center;
}
</style>