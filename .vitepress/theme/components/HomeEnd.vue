<script setup lang="ts">
import { data as versions } from "../versions.data.ts";

const others = [
  {
    id: "collie",
    name: "Collie",
    does: "Your guide for software projects, from a first idea to a checked change.",
    size: [274, 400],
  },
  {
    id: "basset",
    name: "Basset",
    does: "Find out whether a skill works, with real agents and real tasks.",
    size: [359, 400],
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
        MIT license. Taube isn't at 1.0 yet, so commands can still change between releases.
      </p>
    </div>
  </footer>
</template>
