import firebase from 'firebase/app'
import 'firebase/auth'
import { firebaseConfig } from './firebase-config'

export const firebaseVue = {
  install: function (Vue, options) {
    // const api = new API()

    if (!firebase.apps.length) {
      firebase.initializeApp(firebaseConfig)
      firebase.analytics()

    }
    Vue.prototype.$firebase = firebase
    // Vuex.Store.prototype.$util = util
  }
}
