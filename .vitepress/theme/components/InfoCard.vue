<script setup lang="ts">
defineProps<{ title: string; href?: string; label?: string; quote?: string }>();
</script>

<template>
  <component :is="href ? 'a' : 'div'" :href="href" class="info-card">
    <p v-if="label" class="info-card-label">{{ label }}</p>
    <p class="info-card-title">{{ title }}</p>
    <p v-if="quote" class="info-card-quote">“{{ quote }}”</p>
    <div class="info-card-text"><slot /></div>
    <p v-if="href" class="info-card-more" aria-hidden="true">Read more →</p>
  </component>
</template>

<style scoped>
.info-card {
  display: flex;
  flex-direction: column;
  padding: 22px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  color: inherit;
  text-decoration: none;
  transition: border-color 0.2s, transform 0.2s;
}
a.info-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-2px);
}
.info-card p {
  margin: 0;
}
.info-card-label {
  margin-bottom: 6px !important;
  color: var(--vp-c-brand-1);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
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
  font-size: 14px;
  line-height: 1.6;
}
.info-card-more {
  margin-top: auto !important;
  padding-top: 14px;
  color: var(--vp-c-brand-1);
  font-size: 14px;
  font-weight: 500;
}
@media (prefers-reduced-motion: reduce) {
  .info-card {
    transition: none;
  }
}
</style>
