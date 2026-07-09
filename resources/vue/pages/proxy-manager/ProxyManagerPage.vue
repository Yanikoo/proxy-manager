<template>
  <main class="page">
    <section class="headerCard">
      <p class="eyebrow">
        Proxy Manager
      </p>

      <h1 class="title">
        Управление прокси-серверами
      </h1>

      <p class="description">
        Добавляйте прокси, проверяйте статус и управляйте списком в одном интерфейсе.
      </p>
    </section>
  </main>
</template>

<script setup lang="ts">
</script>

<style scoped lang="scss">
.page {
  min-height: 100vh;
  padding: 4rem 1.6rem;
}

.headerCard {
  max-width: 96rem;
  margin: 0 auto;
  padding: 3.2rem;
  border: 0.1rem solid rgba(148, 163, 184, 0.22);
  border-radius: 2.4rem;
  background: rgba(15, 23, 42, 0.72);
  box-shadow: 0 2.4rem 8rem rgba(0, 0, 0, 0.28);
  backdrop-filter: blur(1.2rem);
}

.eyebrow {
  margin: 0 0 1.2rem;
  color: #38bdf8;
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
  color: #94a3b8;
  font-size: 1.7rem;
  line-height: 1.7;
}
</style>