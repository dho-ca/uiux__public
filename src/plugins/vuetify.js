import Vue from 'vue'
import Vuetify from 'vuetify/lib'

Vue.use(Vuetify)

export default new Vuetify({
  icons: {
    iconfont: 'mdi'
  },
  theme: {
    themes: {
      light: {
        highlight: '#fe6000',
        // highlight: '#fe6143',
        highlight2: '#C6FF5C'
      },
      dark: {}
    }
  }
})
