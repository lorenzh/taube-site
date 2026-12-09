<script setup lang="ts">
// One prompt per skill the Taube plugin ships, each linked to its page.
const prompts = [
  {
    want: "To build from a spec",
    say: "Implement docs/specs/rate-limit.md with Taube. Let Codex and Grok compete, each in its own worktree. Judge both against the acceptance criteria and keep the winner.",
    skill: "taube-orchestrating",
    href: "/use-cases/spec-to-code",
  },
  {
    want: "A second opinion",
    say: "Get a cross-family review of this branch with Taube: Claude and Grok, in parallel. Fix what holds up, then have both check the fixes.",
    skill: "taube-cross-family-review",
    href: "/use-cases/second-opinion",
  },
  {
    want: "Parallel work",
    say: "Orchestrate this with Taube: split the migration into independent jobs, one worktree each. Verify every result before you integrate.",
    skill: "taube-orchestrating",
    href: "/use-cases/parallel-work",
  },
  {
    want: "To compare agents",
    say: "Send this flaky test to Codex, Claude and Grok as one Taube group. Compare their diagnoses and say which one you would trust.",
    skill: "taube-dispatch",
    href: "/use-cases/compare-agents",
  },
  {
    want: "A follow-up",
    say: "Tell the Taube job `review` to also check the migration tests.",
    skill: "taube-dispatch",
    href: "/use-cases/steer-a-running-job",
  },
  {
    want: "A status",
    say: "Which Taube jobs are still running? Collect the finished results.",
    skill: "taube-collect",
    href: "/use-cases/steer-a-running-job#ask-for-the-status",
  },
  {
    want: "An explanation",
    say: "How does Taube continue a conversation that has already ended?",
    skill: "taube-docs",
    href: "/taube/resume",
  },
];
</script>

<template>
  <ul class="prompts">
    <li v-for="prompt in prompts" :key="prompt.want">
      <a :href="prompt.href">
        <span class="want">{{ prompt.want }}</span>
        <span class="line"><span aria-hidden="true">&gt; </span>{{ prompt.say }}</span>
        <span class="skill">{{ prompt.skill }}</span>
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
    grid-template-columns: 10rem 1fr auto;
    align-items: baseline;
  }
}
.want {
  color: var(--vp-c-text-2);
  font-size: 14px;
}
.skill {
  color: var(--vp-c-text-3);
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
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
