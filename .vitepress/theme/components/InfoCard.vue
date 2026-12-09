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
  padding: 18px 0 20px;
  border-top: 1px solid var(--vp-c-divider);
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
  color: var(--vp-c-brand-1);
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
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
</style>
