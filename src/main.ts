import { createApp } from 'vue'
import './assets/styles/main.scss'
import './assets/styles/animation.scss'
import App from './App.vue'
import router from "./router/index.ts";

createApp(App).use(router).mount('#app')
