import type { Theme } from "vitepress";
import DefaultTheme from "vitepress/theme";
import { h } from "vue";
import AgentList from "./components/AgentList.vue";
import CardGrid from "./components/CardGrid.vue";
import InfoCard from "./components/InfoCard.vue";
import LiveDemo from "./components/LiveDemo.vue";
import ReleaseBadge from "./components/ReleaseBadge.vue";
import "./custom.css";

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      "home-hero-info-before": () => h(ReleaseBadge),
    }),
  enhanceApp({ app }) {
    app.component("AgentList", AgentList);
    app.component("CardGrid", CardGrid);
    app.component("InfoCard", InfoCard);
    app.component("LiveDemo", LiveDemo);
  },
} satisfies Theme;
