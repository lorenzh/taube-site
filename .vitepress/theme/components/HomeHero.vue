<script setup lang="ts">
// The jobs of a real run. Source: the case study linked below the card.
const story = "https://losoft.dev/notes/taube-one-chat-three-agents/";
const jobs = [
  { agent: "Codex", time: "1 min", did: "Wrote the tool." },
  { agent: "Grok", time: "17 min", did: "Wrote the tests without seeing the code. 26 of 27 passed." },
  { agent: "Claude", time: "", did: "Reviewed it and found five problems the tests had missed." },
];
</script>

<template>
  <header class="p-hero">
    <div class="p-wrap">
      <div>
        <h1>Use one harness to run the others.</h1>
        <p class="p-lead">
          Stay in your favorite harness and let the others help. Claude Code can ask Codex for a
          review, or Codex can ask Grok to write the tests.
        </p>
        <div class="p-actions">
          <a class="p-button is-main" href="/start">Get started</a>
          <a class="p-button" href="/taube/">Read the docs</a>
        </div>
      </div>
      <div class="p-stage">
        <img
          class="p-animal"
          src="/brand/taube.webp"
          alt="Taube, a pigeon folded from paper, with a letter in its red backpack"
          width="674"
          height="820"
        />
        <div class="p-card">
          <p class="p-bubble">
            Build a small CLI […], then let one agent build it while another writes the tests,
            review it with the other model family, and fix what the review proves.
          </p>
          <ul class="p-steps">
            <li v-for="job in jobs" :key="job.agent">
              <b>{{ job.agent }}</b><span v-if="job.time">{{ job.time }}</span>
              <p>{{ job.did }}</p>
            </li>
          </ul>
          <p class="p-source">
            A real run, started from one chat in Claude Code. <a :href="story">How it went on</a>
          </p>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
/* The page starts behind the header, which has no background at the top. */
.p-hero {
  --p-animal-left: 24%;
  --p-animal-overlap: -14px;
}
@media (min-width: 960px) {
  .p-hero {
    margin-top: calc(-1 * var(--vp-nav-height));
    padding-top: var(--vp-nav-height);
  }
}
</style>
