import { createApp } from 'vue'
import App from './App.vue'
import '@fontsource/jetbrains-mono';

import router from './router' 

createApp(App)
  .use(router)
  .mount('#app')