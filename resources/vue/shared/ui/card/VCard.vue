<template>
  <section class="vCard" :class="{ centered }">
    <slot />
  </section>
</template>

<script setup lang="ts">
interface Props {
  centered?: boolean
}

const {
  centered = false,
} = defineProps<Props>()
</script>

<style scoped lang="scss">
.vCard {
  width: 100%;
  max-width: 110rem;
  margin: 0 auto;
  padding: 2.4rem;
  border: 0.1rem solid var(--color-border);
  border-radius: var(--radius-xl);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.centered {
  text-align: center;
}
</style>