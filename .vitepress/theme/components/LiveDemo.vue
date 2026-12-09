<script setup lang="ts">
// A staged illustration of Taube round trips with sample data.
// It is not a recording; the monitor GIF below the fold is one.
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

type Step = {
  // Milliseconds this step waits before it appears.
  wait: number;
  kind?: "skill" | "tool" | "note" | "answer";
  text?: string;
  start?: number[];
  finish?: number[];
};
type Scenario = {
  tab: string;
  host: string;
  prompt: string;
  rows: { name: string; agent: string; duration: number }[];
  steps: Step[];
};

const scenarios: Scenario[] = [
  {
    tab: "Spec to code",
    host: "claude",
    prompt:
      "Implement docs/specs/rate-limit.md with Taube. Let Codex and Grok compete, each in its own worktree. Judge both against the acceptance criteria and keep the winner.",
    rows: [
      { name: "limit.1-codex", agent: "codex", duration: 431 },
      { name: "limit.2-grok", agent: "grok", duration: 356 },
      { name: "review", agent: "grok", duration: 97 },
    ],
    steps: [
      { wait: 700, kind: "skill", text: "taube-orchestrating" },
      { wait: 900, kind: "tool", text: "taube dispatch --group limit --worktree → codex, grok", start: [0, 1] },
      { wait: 2300, finish: [1] },
      { wait: 1100, kind: "note", text: "Codex meets 9 of 9 criteria. Grok meets 8: the burst limit is missing.", finish: [0] },
      { wait: 1900, kind: "tool", text: "taube dispatch grok --request-id review", start: [2] },
      { wait: 2000, kind: "answer", text: "Codex wins. Grok reviewed the winner and found nothing. I merged that worktree and removed the other. 9 of 9 criteria, 14 new tests.", finish: [2] },
    ],
  },
  {
    tab: "Review",
    host: "codex",
    prompt:
      "Get a cross-family review of this branch with Taube: Claude and Grok, in parallel. Fix what holds up, then have both check the fixes.",
    rows: [
      { name: "review-claude", agent: "claude", duration: 163 },
      { name: "review-grok", agent: "grok", duration: 148 },
      { name: "recheck-claude", agent: "claude", duration: 44 },
      { name: "recheck-grok", agent: "grok", duration: 38 },
    ],
    steps: [
      { wait: 700, kind: "skill", text: "taube-cross-family-review" },
      { wait: 900, kind: "tool", text: "taube dispatch claude --request-id review-claude", start: [0] },
      { wait: 500, kind: "tool", text: "taube dispatch grok --request-id review-grok", start: [1] },
      { wait: 2200, finish: [1] },
      { wait: 900, kind: "note", text: "Claude: parser.ts:88 drops a trailing comma. Grok: empty input has no test. Both hold up, fixing.", finish: [0] },
      { wait: 2000, kind: "tool", text: "taube dispatch --session … (both reviewers)", start: [2, 3] },
      { wait: 1500, finish: [3] },
      { wait: 700, kind: "answer", text: "Clean verdict from both in round 2. Two model families other than mine reviewed it. Both fixes are in, 86 tests pass.", finish: [2] },
    ],
  },
  {
    tab: "Parallel",
    host: "codex",
    prompt:
      "Orchestrate this with Taube: split the API migration into independent jobs, one worktree each. Verify every result before you integrate.",
    rows: [
      { name: "api", agent: "claude", duration: 312 },
      { name: "tests", agent: "grok", duration: 187 },
      { name: "docs", agent: "claude", duration: 95 },
    ],
    steps: [
      { wait: 700, kind: "skill", text: "taube-orchestrating" },
      { wait: 900, kind: "tool", text: "taube dispatch claude --worktree --request-id api", start: [0] },
      { wait: 500, kind: "tool", text: "taube dispatch grok --worktree --request-id tests", start: [1] },
      { wait: 500, kind: "tool", text: "taube dispatch claude --worktree --request-id docs", start: [2] },
      { wait: 1800, finish: [2] },
      { wait: 1200, kind: "note", text: "tests used the old route name. Sent that back to Grok.", finish: [1] },
      { wait: 1900, kind: "answer", text: "All three finished. I checked each diff against its brief, merged the worktrees and ran the suite: 212 pass.", finish: [0] },
    ],
  },
  {
    tab: "Compare",
    host: "grok",
    prompt:
      "Send this flaky test to Codex, Claude and Grok as one Taube group. Compare their diagnoses and say which one you would trust.",
    rows: [
      { name: "flaky.1-codex", agent: "codex", duration: 203 },
      { name: "flaky.2-claude", agent: "claude", duration: 176 },
      { name: "flaky.3-grok", agent: "grok", duration: 131 },
    ],
    steps: [
      { wait: 700, kind: "skill", text: "taube-dispatch" },
      { wait: 900, kind: "tool", text: "taube dispatch --group flaky → codex, claude, grok", start: [0, 1, 2] },
      { wait: 2000, finish: [2] },
      { wait: 900, finish: [1] },
      { wait: 900, kind: "tool", text: "taube sessions wait --group flaky · 3/3", finish: [0] },
      { wait: 1400, kind: "answer", text: "Codex and Claude both blame the shared temp directory and reproduce it with a failing test. Grok suspects the timer mock, without a repro. I would go with the temp directory." },
    ],
  },
];

const HOLD = 6500;
const active = ref(0);
const shown = ref(0);
const typed = ref(0);
const playing = ref(false);
const now = ref(0);
let timer: ReturnType<typeof setTimeout> | undefined;
let ticker: ReturnType<typeof setInterval> | undefined;
// When each row started, by row index, for the running clock.
const startedAt = ref<Record<number, number>>({});

const scenario = computed(() => scenarios[active.value]!);
const typing = computed(() => typed.value < scenario.value.prompt.length);
const chat = computed(() =>
  scenario.value.steps.slice(0, shown.value).filter((step) => step.kind),
);

function reached(key: "start" | "finish", row: number) {
  return scenario.value.steps
    .slice(0, shown.value)
    .some((step) => step[key]?.includes(row));
}

// How long a row runs in the illustration, to pace its clock.
function runMs(row: number) {
  const steps = scenario.value.steps;
  const from = steps.findIndex((step) => step.start?.includes(row));
  const to = steps.findIndex((step) => step.finish?.includes(row));
  return steps.slice(from + 1, to + 1).reduce((sum, step) => sum + step.wait, 0);
}

function clock(seconds: number) {
  const whole = Math.round(seconds);
  return whole < 60 ? `${whole}s` : `${Math.floor(whole / 60)}m ${String(whole % 60).padStart(2, "0")}s`;
}

function durationOf(row: number) {
  const total = scenario.value.rows[row]!.duration;
  if (reached("finish", row)) return clock(total);
  const since = now.value - (startedAt.value[row] ?? now.value);
  return clock(total * Math.min(since / runMs(row), 0.97));
}

const running = computed(
  () => scenario.value.rows.filter((_, row) => reached("start", row) && !reached("finish", row)).length,
);

function next() {
  if (typing.value) {
    typed.value += 2;
    timer = setTimeout(next, 22);
    return;
  }
  if (shown.value === scenario.value.steps.length) {
    play((active.value + 1) % scenarios.length);
    return;
  }
  const step = scenario.value.steps[shown.value]!;
  for (const row of step.start ?? []) startedAt.value[row] = Date.now();
  shown.value += 1;
  const upcoming = scenario.value.steps[shown.value];
  timer = setTimeout(next, upcoming ? upcoming.wait : HOLD);
}

function halt() {
  clearTimeout(timer);
  clearInterval(ticker);
}

function play(index: number) {
  halt();
  active.value = index;
  shown.value = 0;
  typed.value = 0;
  startedAt.value = {};
  playing.value = true;
  ticker = setInterval(() => (now.value = Date.now()), 120);
  timer = setTimeout(next, 500);
}

// The finished state of a scenario, without motion.
function show(index: number) {
  halt();
  active.value = index;
  shown.value = scenarios[index]!.steps.length;
  typed.value = scenarios[index]!.prompt.length;
  playing.value = false;
}

const calm = ref(false);
function pick(index: number) {
  if (calm.value) show(index);
  else play(index);
}

onMounted(() => {
  calm.value = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!calm.value) play(0);
});
onBeforeUnmount(halt);
// Rendered on the server and without motion: the first scenario, finished.
show(0);
</script>

<template>
  <figure class="live">
    <div class="tabs" role="group" aria-label="Demo scenario">
      <button
        v-for="(item, index) in scenarios"
        :key="item.tab"
        type="button"
        :aria-pressed="index === active"
        @click="pick(index)"
      >
        {{ item.tab }}
      </button>
    </div>
    <div class="live-panes">
      <section class="pane" aria-label="Your agent">
        <header><i /><i /><i /><span>{{ scenario.host }}</span></header>
        <div class="pane-body chat">
          <div class="log">
            <p class="who">You</p>
            <p class="bubble you">
              {{ scenario.prompt.slice(0, typed) }}<span v-if="typing" class="caret" />
            </p>
            <p v-if="chat.length" class="who">{{ scenario.host }}</p>
            <p v-for="step in chat" :key="step.text" class="bubble" :class="step.kind">
              <template v-if="step.kind === 'skill'">skill · </template>{{ step.text }}
            </p>
          </div>
        </div>
      </section>

      <section class="pane" aria-label="Taube Monitor">
        <header><i /><i /><i /><span>taube-monitor</span></header>
        <div class="pane-body monitor">
          <p class="title">
            TAUBE MONITOR <span>sample sessions</span>
          </p>
          <p class="group">
            Active sessions <b>{{ running }}</b>
          </p>
          <div class="row head">
            <span>NAME</span><span>HARNESS</span><span>STATUS</span><span>DURATION</span>
          </div>
          <template v-for="(job, row) in scenario.rows" :key="scenario.tab + job.name">
            <div v-if="reached('start', row)" class="row">
              <span>{{ job.name }}</span>
              <span :class="job.agent">{{ job.agent }}</span>
              <span :class="reached('finish', row) ? 'completed' : 'running'">
                {{ reached("finish", row) ? "✓ completed" : "● running" }}
              </span>
              <span>{{ durationOf(row) }}</span>
            </div>
          </template>
          <p v-if="!reached('start', 0)" class="empty">No sessions yet</p>
          <p class="keys">↑/↓ move · → details · / search · q quit</p>
        </div>
      </section>
    </div>
    <figcaption>
      <span>Illustration with sample data.</span>
      <button type="button" @click="playing ? show(active) : play(active)">
        {{ playing ? "Stop" : "Play" }}
      </button>
    </figcaption>
  </figure>
</template>

<style scoped>
.live {
  margin: 28px 0 0;
}
.tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-bottom: 12px;
}
.tabs button {
  min-height: 36px;
  padding: 4px 14px;
  border: 1px solid transparent;
  border-radius: 4px;
  color: var(--vp-c-text-2);
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
}
.tabs button:hover {
  color: var(--vp-c-text-1);
}
.tabs button[aria-pressed="true"] {
  border-color: var(--vp-c-divider);
  color: var(--vp-c-brand-1);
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
  border-radius: 6px;
  background: var(--taube-window);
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
  height: 364px;
  padding: 16px;
  overflow: hidden;
}
/* The log starts at the top and, once it is too long, keeps its end in view. */
.chat {
  display: flex;
  flex-direction: column-reverse;
}
.log {
  flex-shrink: 0;
  margin-bottom: auto;
}
@media (max-width: 859px) {
  .pane .chat {
    height: 400px;
  }
  .pane .monitor {
    height: 250px;
  }
}
@media (max-width: 480px) {
  .pane .monitor {
    font-size: 11.5px;
  }
  .pane .row {
    grid-template-columns: 1.4fr 0.75fr 1.25fr 1fr;
    gap: 6px;
  }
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
  color: #e6e9f7;
}
.bubble.skill {
  color: #565f89;
  font-family: var(--vp-font-family-mono);
  font-size: 12.5px;
}
.bubble.note {
  color: #a9b1d6;
}
.bubble.tool {
  padding: 5px 10px;
  border: 1px solid var(--taube-window-border);
  border-radius: 3px;
  color: #7dcfff;
  font-family: var(--vp-font-family-mono);
  font-size: 12.5px;
}
.bubble.answer {
  padding-left: 10px;
  border-left: 2px solid #bb9af7;
  color: #e6e9f7;
}
.bubble.tool {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.bubble.skill,
.bubble.tool,
.bubble.note,
.bubble.answer,
.monitor .row:not(.head) {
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
  grid-template-columns: 1.5fr 0.9fr 1.4fr 0.9fr;
  gap: 8px;
  padding: 3px 0;
  white-space: nowrap;
}
.row span {
  overflow: hidden;
  text-overflow: ellipsis;
}
.row.head {
  margin-top: 4px;
  color: #565f89;
}
.claude {
  color: #ff9e64;
}
.codex {
  color: #7aa2f7;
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
  padding: 3px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 4px;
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
  .bubble,
  .monitor .row,
  .caret {
    animation: none !important;
  }
}
</style>
