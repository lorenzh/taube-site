import type { Theme } from "vitepress";
import { useData } from "vitepress";
import DefaultTheme from "vitepress/theme-without-fonts";
import { defineComponent, h } from "vue";
import AgentList from "./components/AgentList.vue";
import CardGrid from "./components/CardGrid.vue";
import FamilyBar from "./components/FamilyBar.vue";
import HomeEnd from "./components/HomeEnd.vue";
import HomeHero from "./components/HomeHero.vue";
import InfoCard from "./components/InfoCard.vue";
import PromptList from "./components/PromptList.vue";
import "@fontsource-variable/onest";
import "@fontsource-variable/jetbrains-mono";
import "./palette.css";
import "./base/base.css";
import "./custom.css";

const Layout = defineComponent(() => {
  const { frontmatter } = useData();
  return () =>
    h(DefaultTheme.Layout, null, {
      "layout-top": () => h(FamilyBar),
      "home-hero-before": () => h(HomeHero),
      "layout-bottom": () => (frontmatter.value.layout === "home" ? h(HomeEnd) : null),
    });
});

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component("AgentList", AgentList);
    app.component("CardGrid", CardGrid);
    app.component("InfoCard", InfoCard);
    app.component("PromptList", PromptList);
  },
} satisfies Theme;
