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
.agents {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 24px 0;
  padding: 0;
  list-style: none;
}
.agents li {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  padding: 8px 18px;
  border-radius: 999px;
  background: var(--vp-c-bg-soft);
}
.agents span {
  color: var(--p-text);
  font-weight: 500;
}
.agents code {
  padding: 0;
  background: none;
  color: var(--p-soft);
  font-size: 13px;
}
</style>
