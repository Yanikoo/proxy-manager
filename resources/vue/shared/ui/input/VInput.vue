<template>
  <label class="vInput">
    <span v-if="label" class="label">
      {{ label }}
    </span>

    <input v-bind="$attrs" v-model="modelValue" class="input">
  </label>
</template>

<script setup lang="ts">
defineOptions({
  inheritAttrs: false,
})

interface Props {
  label?: string
}

defineProps<Props>()

const modelValue = defineModel<string | number | null>()
</script>

<style scoped lang="scss">
.vInput {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

.label {
  color: var(--color-text, #111827);
  font-size: 1.3rem;
  font-weight: 700;
  line-height: 1.4;
}

.input {
  width: 100%;
  height: 4.4rem;
  padding: 0 1.4rem;
  border: 0.1rem solid var(--color-border, #d7dde5);
  border-radius: 10rem;
  outline: none;
  appearance: none;
  box-sizing: border-box;
  color: var(--color-text, #111827);
  background: var(--background-secondary, #f3f6f9);
  font: inherit;
  font-size: 1.4rem;
  font-weight: 500;
  transition:
    border-color var(--transition-base, 0.2s ease),
    box-shadow var(--transition-base, 0.2s ease),
    background var(--transition-base, 0.2s ease),
    opacity var(--transition-base, 0.2s ease);

  &::placeholder {
    color: var(--color-text-muted, #667085);
    opacity: 0.8;
  }

  &:hover:not(:disabled) {
    border-color: var(--color-primary, #38bdf8);
  }

  &:focus {
    border-color: var(--color-primary, #38bdf8);
    background: var(--color-surface, #ffffff);
    box-shadow: 0 0 0 0.3rem rgba(56, 189, 248, 0.16);
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
}

.input[type='number'] {
  appearance: textfield;
  -moz-appearance: textfield;

  &::-webkit-inner-spin-button,
  &::-webkit-outer-spin-button {
    margin: 0;
    -webkit-appearance: none;
  }
}
</style>