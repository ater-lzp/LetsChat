import { createApp } from "vue";
import { createPinia } from "pinia";
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import "./style.css";
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";
import router from "./routes/index";
import App from "./App.vue";
import * as ElementPlusIconsVue from "@element-plus/icons-vue";
import "./../public/font/font_4752680_efk6i6bjum9/iconfont.css";
const pinia = createPinia();
pinia.use(piniaPluginPersistedstate)
const app = createApp(App);
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component);
}
app.use(pinia).use(ElementPlus).use(router).mount("#app");
