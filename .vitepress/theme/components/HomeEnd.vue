<script setup lang="ts">
import { data as versions } from "../versions.data.ts";

const others = [
  {
    id: "collie",
    name: "Collie",
    does: "Your guide for software projects. It picks the right skill, so you don't have to know them all.",
    size: [274, 400],
  },
  {
    id: "basset",
    name: "Basset",
    does: "Shows whether an agent really uses a skill, and what it does with it.",
    size: [359, 400],
  },
  {
    id: "seal",
    name: "Seal",
    does: "An MCP server that lets your AI agent slice, print and calibrate on your 3D printer.",
    size: [664, 820],
  },
];
</script>

<template>
  <section class="p-wrap p-more" aria-labelledby="more-projects">
    <h2 id="more-projects">My other projects</h2>
    <div class="p-more-grid">
      <a
        v-for="project in others"
        :key="project.id"
        class="p-project"
        :class="project.id"
        :href="`https://${project.id}.losoft.dev/`"
      >
        <img
          :src="`/brand/${project.id}.webp`"
          alt=""
          loading="lazy"
          :width="project.size[0]"
          :height="project.size[1]"
        />
        <span><strong>{{ project.name }}</strong><span>{{ project.does }}</span></span>
      </a>
    </div>
  </section>
  <footer class="p-footer">
    <div class="p-wrap">
      <nav aria-label="Taube">
        <a href="/faq">FAQ</a>
        <a href="/community">Community</a>
        <a href="/taube/changelog">Taube {{ versions.taube }}</a>
        <a href="/monitor/changelog">Taube Monitor {{ versions.monitor }}</a>
        <a href="https://github.com/lorenzh/taube">GitHub</a>
      </nav>
      <nav aria-label="Legal">
        <a href="https://losoft.dev/imprint/">Imprint</a>
        <a href="https://losoft.dev/privacy/">Privacy</a>
      </nav>
      <p>
        By <a href="https://losoft.dev/">Lorenz Hilpert</a> and contributors. Open source under the
        MIT license. I'm still working on it, so commands can change before 1.0.
      </p>
    </div>
  </footer>
</template>
