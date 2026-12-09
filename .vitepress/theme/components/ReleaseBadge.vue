<script setup lang="ts">
import { data as versions } from "../versions.data.ts";
</script>

<template>
  <a class="release-badge" href="/taube/changelog">
    <span class="release-badge-dot" aria-hidden="true" />
    Taube {{ versions.taube }} · Monitor {{ versions.monitor }}
    <span aria-hidden="true">→</span>
  </a>
</template>

<style scoped>
.release-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 20px;
  padding: 4px 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  color: var(--vp-c-text-2);
  font-size: 13px;
  font-weight: 500;
  text-decoration: none;
  transition: border-color 0.2s, color 0.2s;
}
.release-badge:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-text-1);
}
.release-badge-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--taube-green);
}
</style>
