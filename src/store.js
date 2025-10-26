import Vue from 'vue'
import Vuex from 'vuex'
import { app } from './store-modules/app'
import { game } from './store-modules/game'
import createPersistedState from 'vuex-persistedstate'

Vue.use(Vuex)

export default new Vuex.Store({
  modules: {
    app,
    game
  },

  state: {},
  mutations: {},
  actions: {},
  plugins: [createPersistedState()]
})
