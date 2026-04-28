import SvgIcon from "@/components/SvgIcon/index.vue";
import "virtual:svg-icons-register"; // С помощью плагина vite-plugin-svg-icons

export function setupIcons(app) {
  app.component("svg-icon", SvgIcon);
}
