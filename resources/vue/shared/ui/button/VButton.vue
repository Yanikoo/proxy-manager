<template>
  <button v-bind="$attrs" class="vButton" :class="variant" :type="type">
    <slot />
  </button>
</template>

<script setup lang="ts">
defineOptions({
  inheritAttrs: false,
})

type ButtonVariant = 'primary' | 'secondary' | 'danger'
type ButtonType = 'button' | 'submit' | 'reset'

interface Props {
  variant?: ButtonVariant
  type?: ButtonType
}

const {
  variant = 'primary',
  type = 'button',
} = defineProps<Props>()
</script>

<style scoped lang="scss">
.vButton {
  min-height: 4.4rem;
  width: fit-content;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 1.6rem;
  padding: 0 1.8rem;
  border: 0.1rem solid transparent;
  border-radius: 10rem;
  outline: none;
  appearance: none;
  box-sizing: border-box;
  font: inherit;
  font-size: 1.4rem;
  font-weight: 700;
  line-height: 1;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
  transition:
    border-color var(--transition-base, 0.2s ease),
    background var(--transition-base, 0.2s ease),
    color var(--transition-base, 0.2s ease),
    box-shadow var(--transition-base, 0.2s ease),
    transform var(--transition-base, 0.2s ease),
    opacity var(--transition-base, 0.2s ease);

  &:hover:not(:disabled) {
    transform: translateY(-0.1rem);
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }

  &:focus-visible {
    box-shadow: 0 0 0 0.3rem rgba(56, 189, 248, 0.22);
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
}

.primary {
  color: #07111f;
  border-color: #38bdf8;
  background: #38bdf8;

  &:hover:not(:disabled) {
    border-color: #0ea5e9;
    background: #0ea5e9;
  }

  &:active:not(:disabled) {
    border-color: #0284c7;
    background: #0284c7;
  }
}

.secondary {
  color: #0f172a;
  border-color: #cbd5e1;
  background: #e2e8f0;

  &:hover:not(:disabled) {
    border-color: #38bdf8;
    background: #cbd5e1;
  }

  &:active:not(:disabled) {
    border-color: #0ea5e9;
    background: #94a3b8;
  }
}

.danger {
  color: #fff;
  border-color: #ef4444;
  background: #ef4444;

  &:hover:not(:disabled) {
    border-color: #dc2626;
    background: #dc2626;
  }

  &:active:not(:disabled) {
    border-color: #991b1b;
    background: #b91c1c;
  }
}
</style>