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
      <code>{{ alias }}</code>
      <span>{{ name }}</span>
    </li>
  </ul>
</template>

<style scoped>
.agents {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 10px;
  margin: 24px 0;
  padding: 0;
  list-style: none;
}
.agents li {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin: 0;
  padding: 12px 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
}
.agents code {
  align-self: flex-start;
  color: var(--vp-c-brand-1);
  font-size: 13px;
}
.agents span {
  color: var(--vp-c-text-2);
  font-size: 14px;
}
</style>
