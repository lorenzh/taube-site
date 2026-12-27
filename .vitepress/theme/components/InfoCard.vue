<script setup lang="ts">
defineProps<{ title: string; href?: string; label?: string; quote?: string }>();
</script>

<template>
  <component :is="href ? 'a' : 'div'" :href="href" class="info-card">
    <p v-if="label" class="info-card-label">{{ label }}</p>
    <p class="info-card-title">{{ title }}</p>
    <p v-if="quote" class="info-card-quote">“{{ quote }}”</p>
    <div class="info-card-text"><slot /></div>
  </component>
</template>

<style scoped>
.info-card {
  display: flex;
  flex-direction: column;
  padding: 22px 24px;
  border-radius: 20px;
  background: var(--vp-c-bg-soft);
  color: inherit;
  text-decoration: none;
}
a.info-card:hover .info-card-title {
  color: var(--vp-c-brand-1);
}
.info-card p {
  margin: 0;
}
.info-card-label {
  margin-bottom: 6px !important;
  color: var(--p-accent);
  font-size: 14px;
  font-weight: 600;
}
.info-card-title {
  color: var(--vp-c-text-1);
  font-size: 17px;
  font-weight: 600;
  line-height: 1.35;
}
.info-card-quote {
  margin-top: 10px !important;
  padding-left: 10px;
  border-left: 2px solid var(--vp-c-brand-1);
  color: var(--vp-c-text-1);
  font-size: 14px;
  font-style: italic;
  line-height: 1.5;
}
.info-card-text {
  margin-top: 10px;
  color: var(--vp-c-text-2);
  font-size: 16px;
  line-height: 1.55;
}
</style>
