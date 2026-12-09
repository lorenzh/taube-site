<script setup lang="ts">
// Prompts from the Taube README, each linked to its use case.
const prompts = [
  {
    want: "A second opinion",
    say: "Use Taube to let Grok review this diff. Fix what it finds, then ask it to check again.",
    href: "/use-cases/second-opinion",
  },
  {
    want: "Parallel work",
    say: "Split this refactoring into three jobs and run them with Taube, each in its own worktree.",
    href: "/use-cases/parallel-work",
  },
  {
    want: "To compare agents",
    say: "Send this bug to Codex, Claude and Grok as one Taube group and compare their answers.",
    href: "/use-cases/compare-agents",
  },
  {
    want: "A follow-up",
    say: "Tell the Taube job `review` to also check the migration tests.",
    href: "/use-cases/steer-a-running-job",
  },
  {
    want: "A status",
    say: "Which Taube jobs are still running? Collect the finished results.",
    href: "/use-cases/steer-a-running-job#ask-for-the-status",
  },
];
</script>

<template>
  <ul class="prompts">
    <li v-for="prompt in prompts" :key="prompt.want">
      <a :href="prompt.href">
        <span class="want">{{ prompt.want }}</span>
        <span class="line"><span aria-hidden="true">&gt; </span>{{ prompt.say }}</span>
      </a>
    </li>
  </ul>
</template>

<style scoped>
.prompts {
  margin: 24px 0 16px;
  padding: 0;
  border-top: 1px solid var(--vp-c-divider);
  list-style: none;
}
.prompts li {
  margin: 0;
  border-bottom: 1px solid var(--vp-c-divider);
}
.prompts a {
  display: grid;
  gap: 4px 24px;
  padding: 14px 0;
  color: inherit;
  text-decoration: none;
}
@media (min-width: 720px) {
  .prompts a {
    grid-template-columns: 11rem 1fr;
    align-items: baseline;
  }
}
.want {
  color: var(--vp-c-text-2);
  font-size: 14px;
}
.line {
  color: var(--vp-c-text-1);
  font-family: var(--vp-font-family-mono);
  font-size: 14px;
  line-height: 1.6;
}
.line span {
  color: var(--vp-c-brand-1);
}
.prompts a:hover .line,
.prompts a:focus-visible .line {
  color: var(--vp-c-brand-1);
}
</style>
