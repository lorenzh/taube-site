<script setup lang="ts">
// Prompts for the most common uses, each linked to its page.
const prompts = [
  {
    want: "Get a second opinion",
    say: "Get a cross-family review of this branch with Taube: Claude and Grok, in parallel. Fix what holds up.",
    href: "/use-cases/second-opinion",
  },
  {
    want: "Split the work",
    say: "Orchestrate this with Taube: split the migration into independent jobs, one worktree each. Verify every result before you integrate.",
    href: "/use-cases/parallel-work",
  },
  {
    want: "Build from a spec",
    say: "Implement docs/specs/rate-limit.md with Taube. Let Codex and Grok compete, each in its own worktree. Judge both against the acceptance criteria and keep the winner.",
    href: "/use-cases/spec-to-code",
  },
  {
    want: "Compare agents",
    say: "Send this flaky test to Codex, Claude and Grok as one Taube group. Compare their diagnoses and say which one you would trust.",
    href: "/use-cases/compare-agents",
  },
  {
    want: "Add something later",
    say: 'Tell the Taube job "review" to also check the migration tests.',
    href: "/use-cases/steer-a-running-job",
  },
  {
    want: "Ask for the status",
    say: "Which Taube jobs are still running? Collect the finished results.",
    href: "/use-cases/steer-a-running-job#ask-for-the-status",
  },
];
</script>

<template>
  <ul class="prompts">
    <li v-for="prompt in prompts" :key="prompt.want">
      <a :href="prompt.href">
        <strong>{{ prompt.want }}</strong>
        <span>{{ prompt.say }}</span>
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
@media (min-width: 720px) {
  .prompts {
    grid-template-columns: 1fr 1fr;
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
  font-weight: 600;
}
.prompts span {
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
