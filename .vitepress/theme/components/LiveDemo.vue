<script setup lang="ts">
// A staged illustration of one Taube round trip with sample data.
// It is not a recording; the monitor GIF below the fold is one.
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

const prompt =
  "Use Taube to ask Claude Code to review my changes. Let Grok write the missing tests.";
const jobs = [
  { name: "review", agent: "claude", doneAt: 4, duration: "1m 42s" },
  { name: "tests", agent: "grok", doneAt: 5, duration: "2m 07s" },
];
// Milliseconds each step stays on screen: typing, dispatch, two rows,
// first and second result, the answer.
const pauses = [0, 1100, 700, 1700, 1500, 1300, 5200];
const last = pauses.length - 1;

const step = ref(last);
const typed = ref(prompt.length);
const playing = ref(false);
let timer: ReturnType<typeof setTimeout> | undefined;

const shownPrompt = computed(() => prompt.slice(0, typed.value));

function stateOf(job: (typeof jobs)[number]) {
  return step.value >= job.doneAt ? "completed" : "running";
}

function next() {
  if (step.value === 0 && typed.value < prompt.length) {
    typed.value += 2;
    timer = setTimeout(next, 26);
    return;
  }
  if (step.value === last) {
    start();
    return;
  }
  step.value += 1;
  timer = setTimeout(next, pauses[step.value]);
}

function start() {
  clearTimeout(timer);
  step.value = 0;
  typed.value = 0;
  playing.value = true;
  timer = setTimeout(next, 500);
}

function stop() {
  clearTimeout(timer);
  playing.value = false;
  step.value = last;
  typed.value = prompt.length;
}

onMounted(() => {
  // Without motion the demo shows its final state and plays on request.
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) start();
});
onBeforeUnmount(() => clearTimeout(timer));
</script>

<template>
  <figure class="live">
    <div class="live-panes">
      <section class="pane" aria-label="Your agent">
        <header><i /><i /><i /><span>codex</span></header>
        <div class="pane-body chat">
          <p class="who">You</p>
          <p class="bubble you">
            {{ shownPrompt }}<span v-if="step === 0" class="caret" />
          </p>
          <template v-if="step >= 1">
            <p class="who">Codex</p>
            <p class="bubble tool">
              <span class="dove" aria-hidden="true">🕊</span>
              taube dispatch → claude, grok
            </p>
          </template>
          <p v-if="step >= 4" class="bubble tool">
            taube sessions wait · {{ step >= 5 ? 2 : 1 }}/2 finished
          </p>
          <p v-if="step >= 6" class="bubble answer">
            Claude Code found 2 regressions in the parser. Grok added 3 tests;
            all pass. Here is the summary …
          </p>
        </div>
      </section>

      <section class="pane" aria-label="Taube Monitor">
        <header><i /><i /><i /><span>taube-monitor</span></header>
        <div class="pane-body monitor">
          <p class="title">
            TAUBE MONITOR <span>sample sessions</span>
          </p>
          <p class="group">
            Active sessions
            <b>{{ step < 2 ? 0 : jobs.filter((j) => stateOf(j) === "running").length }}</b>
          </p>
          <div class="row head">
            <span>NAME</span><span>HARNESS</span><span>STATUS</span><span>DURATION</span>
          </div>
          <TransitionGroup name="row">
            <div
              v-for="(job, index) in jobs"
              v-show="step >= 2 + index"
              :key="job.name"
              class="row"
            >
              <span>{{ job.name }}</span>
              <span :class="job.agent">{{ job.agent }}</span>
              <span :class="stateOf(job)">
                {{ stateOf(job) === "completed" ? "✓ completed" : "● running" }}
              </span>
              <span>{{ stateOf(job) === "completed" ? job.duration : "…" }}</span>
            </div>
          </TransitionGroup>
          <p v-if="step < 2" class="empty">No sessions yet</p>
          <p class="keys">↑/↓ move · → details · / search · q quit</p>
        </div>
      </section>
    </div>
    <figcaption>
      <span>Illustration with sample data.</span>
      <button type="button" @click="playing ? stop() : start()">
        {{ playing ? "Stop" : "Play again" }}
      </button>
    </figcaption>
  </figure>
</template>

<style scoped>
.live {
  margin: 28px 0 0;
}
.live-panes {
  display: grid;
  gap: 16px;
}
@media (min-width: 860px) {
  .live-panes {
    grid-template-columns: 1fr 1.15fr;
  }
}
.pane {
  min-width: 0;
  border: 1px solid var(--taube-window-border);
  border-radius: 12px;
  background: var(--taube-window);
  box-shadow: 0 24px 60px -32px var(--taube-glow);
  color: #c0caf5;
  overflow: hidden;
}
.pane header {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 9px 14px;
  border-bottom: 1px solid var(--taube-window-border);
  color: #565f89;
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
}
.pane header i {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #414868;
}
.pane header span {
  margin-left: auto;
}
.pane-body {
  height: 300px;
  padding: 16px;
  overflow: hidden;
}
.pane p {
  margin: 0;
  line-height: 1.5;
}
.who {
  margin-top: 10px !important;
  color: #565f89;
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.who:first-child {
  margin-top: 0 !important;
}
.bubble {
  margin-top: 6px !important;
  font-size: 14px;
}
.bubble.you {
  min-height: 3em;
  color: #e6e9f7;
}
.bubble.tool {
  padding: 5px 10px;
  border: 1px solid var(--taube-window-border);
  border-radius: 7px;
  color: #7dcfff;
  font-family: var(--vp-font-family-mono);
  font-size: 12.5px;
}
.bubble.answer {
  padding-left: 10px;
  border-left: 2px solid #bb9af7;
  color: #e6e9f7;
}
.bubble.tool,
.bubble.answer {
  animation: appear 0.35s ease;
}
.caret {
  display: inline-block;
  width: 7px;
  height: 1em;
  margin-left: 2px;
  background: #bb9af7;
  vertical-align: text-bottom;
  animation: blink 0.9s steps(2) infinite;
}
.monitor {
  font-family: var(--vp-font-family-mono);
  font-size: 12.5px;
  display: flex;
  flex-direction: column;
}
.title {
  color: #bb9af7;
}
.title span {
  float: right;
  color: #565f89;
}
.group {
  margin-top: 14px !important;
  color: #bb9af7;
}
.group b {
  margin-left: 8px;
  color: #c0caf5;
  font-weight: 400;
}
.row {
  display: grid;
  grid-template-columns: 1.1fr 1fr 1.5fr 1fr;
  gap: 8px;
  padding: 3px 0;
  white-space: nowrap;
}
.row.head {
  margin-top: 4px;
  color: #565f89;
}
.claude {
  color: #ff9e64;
}
.grok {
  color: #9ece6a;
}
.running {
  color: #7dcfff;
}
.completed {
  color: #9ece6a;
}
.empty {
  margin-top: 8px !important;
  color: #565f89;
}
.keys {
  margin-top: auto !important;
  padding-top: 10px;
  border-top: 1px solid var(--taube-window-border);
  color: #565f89;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.row-enter-active {
  transition: opacity 0.35s, transform 0.35s;
}
.row-enter-from {
  opacity: 0;
  transform: translateY(4px);
}
figcaption {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 10px;
  color: var(--vp-c-text-2);
  font-size: 13px;
}
figcaption button {
  padding: 3px 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  color: var(--vp-c-text-1);
  font-size: 13px;
  font-weight: 500;
}
figcaption button:hover {
  border-color: var(--vp-c-brand-1);
}
@keyframes appear {
  from {
    opacity: 0;
    transform: translateY(4px);
  }
}
@keyframes blink {
  50% {
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .bubble.tool,
  .bubble.answer,
  .caret {
    animation: none;
  }
  .row-enter-active {
    transition: none;
  }
}
</style>
