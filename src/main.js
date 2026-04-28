import { createApp } from "vue";

import "normalize.css/normalize.css"; // A modern alternative to CSS resets

import ElementPlus, { ElMessage, ElMessageBox } from "element-plus";
import "element-plus/dist/index.css";
import locale from "element-plus/es/locale/lang/en"; // lang i18n

import "@/styles/index.scss"; // global css

import App from "./App.vue";
import store from "./store";
import router from "./router";

import { setupIcons } from "@/icons"; // icon
import "@/permission"; // permission control

// Fixing warning `Uncaught runtime errors: ResizeObserver loop completed with undelivered notifications.`
const debounce = window.requestAnimationFrame || setTimeout;
class ResizeObserverWrapper extends window.ResizeObserver {
  constructor(callback) {
    super((entries, observer) => {
      debounce(() => {
        callback(entries, observer);
      });
    });
  }
}
window.ResizeObserver = ResizeObserverWrapper;

/**
 * If you don't want to use mock-server
 * you want to use MockJs for mock api
 * you can execute: mockXHR()
 *
 * Currently MockJs will be used in the production environment,
 * please remove it before going online ! ! !
 */
if (import.meta.env.PROD) {
  import("../mock").then(({ mockXHR }) => {
    mockXHR();
  });
}

const app = createApp(App);

app.use(store);
app.use(router);
app.use(ElementPlus, { locale });
setupIcons(app);

// Preserve the existing Options API usage of `this.$message` / message box helpers.
app.config.globalProperties.$message = ElMessage;
app.config.globalProperties.$msgbox = ElMessageBox;
app.config.globalProperties.$alert = ElMessageBox.alert;
app.config.globalProperties.$confirm = ElMessageBox.confirm;
app.config.globalProperties.$prompt = ElMessageBox.prompt;

app.mount("#app");
