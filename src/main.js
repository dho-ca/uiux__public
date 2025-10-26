import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import './registerServiceWorker'
import vuetify from './plugins/vuetify'
import './assets/styles/main.pcss'
import './plugins/vue-markdown'
import './plugins/vue-analytics'
import './plugins/vue-scrollto'

Vue.config.productionTip = false

new Vue({
  router,
  store,
  vuetify,
  render: h => h(App)
}).$mount('#app')
