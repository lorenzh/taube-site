<script setup lang="ts">
// Aliases from the Taube README. Any agent of the ACP registry works too.
const agents = [
  ["codex", "Codex"],
  ["claude", "Claude Code"],
  ["grok", "Grok Build"],
  ["copilot", "GitHub Copilot CLI"],
  ["droid", "Factory Droid"],
  ["qwen", "Qwen Code"],
  ["amp", "Amp"],
  ["mistral", "Mistral Vibe"],
];
</script>

<template>
  <ul class="agents">
    <li v-for="[alias, name] in agents" :key="alias">
      <span>{{ name }}</span>
      <code>{{ alias }}</code>
    </li>
  </ul>
</template>

<style scoped>
/* Plain labels in one row on a wide screen. They wrap on a narrow one. */
.agents {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 18px 28px;
  margin: 24px 0;
  padding: 18px 0;
  border-block: 1px solid var(--vp-c-divider);
  list-style: none;
}
.agents li {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin: 0;
  white-space: nowrap;
}
.agents span {
  color: var(--vp-c-text-1);
  font-size: 15px;
  font-weight: 500;
}
.agents code {
  padding: 0;
  background: none;
  color: var(--vp-c-text-2);
  font-size: 12.5px;
}
</style>
