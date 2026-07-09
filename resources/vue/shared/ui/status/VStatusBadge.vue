<template>
  <span class="vStatusBadge" :class="variant">
    <slot>
      {{ text }}
    </slot>
  </span>
</template>

<script setup lang="ts">
type StatusVariant = 'neutral' | 'success' | 'danger' | 'process'

interface Props {
  text?: string
  variant?: StatusVariant
}

const {
  text,
  variant = 'neutral',
} = defineProps<Props>()
</script>

<style scoped lang="scss">
.vStatusBadge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 10.8rem;
  padding: 0.5rem 1rem;
  border-radius: 10rem;
  font-size: 1.2rem;
  font-weight: 800;
  line-height: 1;
  white-space: nowrap;
}

.neutral {
  color: #0f172a;
  background: #cbd5e1;
}

.success {
  color: #052e16;
  background: #4ade80;
}

.danger {
  color: #450a0a;
  background: #f87171;
}

.process {
  color: #422006;
  background: #facc15;
}
</style>