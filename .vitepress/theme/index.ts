import type { Theme } from "vitepress";
import DefaultTheme from "vitepress/theme";
import { h } from "vue";
import AgentList from "./components/AgentList.vue";
import CardGrid from "./components/CardGrid.vue";
import InfoCard from "./components/InfoCard.vue";
import LiveDemo from "./components/LiveDemo.vue";
import PromptList from "./components/PromptList.vue";
import ReleaseLine from "./components/ReleaseLine.vue";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import "./custom.css";

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      "home-hero-actions-after": () => h(ReleaseLine),
    }),
  enhanceApp({ app }) {
    app.component("AgentList", AgentList);
    app.component("CardGrid", CardGrid);
    app.component("InfoCard", InfoCard);
    app.component("LiveDemo", LiveDemo);
    app.component("PromptList", PromptList);
  },
} satisfies Theme;
