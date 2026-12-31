<script setup lang="ts">
const projects = ["Collie", "Basset", "Taube", "Seal"];
const own = "Taube";
</script>

<template>
  <nav class="p-family" aria-label="Projects by Lorenz Hilpert">
    <a href="https://losoft.dev/">losoft.dev</a>
    <ul>
      <li v-for="name in projects" :key="name">
        <a
          :href="name === own ? '/' : `https://${name.toLowerCase()}.losoft.dev/`"
          :aria-current="name === own ? 'true' : undefined"
        >
          <img :src="`/brand/${name.toLowerCase()}-logo.webp`" alt="" width="22" height="22" />{{ name }}
        </a>
      </li>
    </ul>
  </nav>
</template>
