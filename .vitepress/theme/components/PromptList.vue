<script setup lang="ts">
// The three most common uses. The prompts come from the README of Taube.
const prompts = [
  {
    want: "Get a second opinion",
    why: "If the same agent writes the code and the test, it makes the same assumption twice, and the test passes.",
    say: "Use Taube to let Grok review this diff. Fix what it finds, then ask it to check again.",
    href: "/use-cases/second-opinion",
  },
  {
    want: "Split the work",
    why: "The jobs run at the same time. With a worktree each, the agents don't get in each other's way.",
    say: "Split this refactoring into three jobs and run them with Taube, each in its own worktree.",
    href: "/use-cases/parallel-work",
  },
  {
    want: "Compare answers",
    why: "Several agents look at the same bug. You read the answers and decide which one you trust.",
    say: "Send this bug to Codex, Claude and Grok as one Taube group and compare their answers.",
    href: "/use-cases/compare-agents",
  },
];
</script>

<template>
  <ul class="prompts">
    <li v-for="prompt in prompts" :key="prompt.want">
      <a :href="prompt.href">
        <strong>{{ prompt.want }}</strong>
        <span class="why">{{ prompt.why }}</span>
        <span class="say-it">{{ prompt.say }}</span>
      </a>
    </li>
  </ul>
</template>

<style scoped>
.prompts {
  display: grid;
  gap: 16px;
  margin: 28px 0 24px;
  padding: 0;
  list-style: none;
}
@media (min-width: 860px) {
  .prompts {
    grid-template-columns: repeat(3, 1fr);
  }
}
.prompts li {
  margin: 0;
}
.prompts a {
  display: flex;
  flex-direction: column;
  gap: 12px;
  height: 100%;
  padding: 22px;
  border-radius: 24px;
  background: var(--vp-c-bg-soft);
  color: var(--p-text);
  font-weight: 400;
  text-decoration: none;
}
.prompts strong {
  color: var(--p-accent);
  font-size: 18px;
  font-weight: 600;
}
.why {
  color: var(--p-soft);
  line-height: 1.55;
}
/* All bubbles sit on the lower edge, however long the text above is. */
.say-it {
  margin-top: auto;
  padding: 12px 18px;
  border-radius: 4px 20px 20px 20px;
  background: var(--vp-c-bg);
  line-height: 1.55;
}
.prompts a:hover strong {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.prompts a:focus-visible {
  outline: 3px solid var(--p-accent);
  outline-offset: 2px;
}
</style>
