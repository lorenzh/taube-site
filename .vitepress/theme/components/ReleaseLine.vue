<script setup lang="ts">
import { data as versions } from "../versions.data.ts";
</script>

<template>
  <p class="release-line">
    <a href="/taube/changelog">taube {{ versions.taube }}</a>
    <span aria-hidden="true">·</span>
    <a href="/monitor/changelog">taube-monitor {{ versions.monitor }}</a>
    <span aria-hidden="true">·</span>
    MIT
  </p>
</template>

<style scoped>
.release-line {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 10px;
  margin: 28px 0 0;
  color: var(--vp-c-text-2);
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
}
.release-line a {
  color: inherit;
  text-decoration: underline;
  text-decoration-color: var(--vp-c-divider);
  text-underline-offset: 3px;
}
.release-line a:hover {
  color: var(--vp-c-brand-1);
}
</style>
