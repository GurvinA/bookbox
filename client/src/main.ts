import { createApp } from "vue";
import App from "./App.vue";
import { createPinia } from "pinia";

// import "vuetify/styles";
import { createVuetify } from "vuetify";

const app = createApp(App);
app.use(createPinia());
app.use(createVuetify());
app.mount("#app");