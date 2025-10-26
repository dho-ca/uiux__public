<template>
  <v-app>
    <nav-toolbar app/>

    <v-content class="white">
      <transition
        name="fade"
        mode="out-in">
        <router-view app/>
      </transition>
    </v-content>
    <v-snackbar
      v-model="updatedAppSnackbar"
      :timeout="0">
      An update to this app has been downloaded.
      <v-btn @click="reloadClick" text>Refresh</v-btn>
    </v-snackbar>
  </v-app>
</template>

<script>
  import NavToolbar from './components/navigation/NavToolbar'
  import { mapActions } from 'vuex'

  export default {
    name: 'App',
    components: {
      NavToolbar
    },
    data: () => ({
      updatedAppSnackbar: false,
      registration: null,
      cred: ''
      //
    }),
    methods: {
      ...mapActions('game', [
        'loadQuestions'
      ]),
      listenToUpdateEvent () {
        let self = this
        // eslint-disable-next-line
        window.addEventListener('thereIsAnUpdate', evt => {
          self.updatedAppSnackbar = true
          this.registration = evt.detail

          // console.log('Event object')
          // console.log(evt)
        })
      },
      reloadClick () {
        console.log('Navigator object')
        console.log(navigator)
        if ('serviceWorker' in navigator) {
          navigator.serviceWorker.controller.postMessage('skipWaiting')
        }
        if (!navigator.isSecureContext) {
          console.warn('Trying to reload PWA but not in Secure Context.')
        }
        let worker = this.registration.waiting
        worker.postMessage({ action: 'skipWaiting' })
        location.reload(true)
        this.updatedAppSnackbar = false
      },
      printCred () {
        let string = 'Created by Dan Ho <dan@dho.ca>'
        let outString = 'let cred = '
        for (let i = 0; i < string.length; i++) {
          let ascii = string.charCodeAt(i)
          this.cred = this.cred + `let char${i} = String.fromCharCode(${ascii})<br>`
          outString = outString + `char${i} + `
        }
        this.cred = this.cred + outString
      },
      printCred2 () {
        let char0 = String.fromCharCode(67)
        let char1 = String.fromCharCode(114)
        let char2 = String.fromCharCode(101)
        let char3 = String.fromCharCode(97)
        let char4 = String.fromCharCode(116)
        let char5 = String.fromCharCode(101)
        let char6 = String.fromCharCode(100)
        let char7 = String.fromCharCode(32)
        let char8 = String.fromCharCode(98)
        let char9 = String.fromCharCode(121)
        let char10 = String.fromCharCode(32)
        let char11 = String.fromCharCode(68)
        let char12 = String.fromCharCode(97)
        let char13 = String.fromCharCode(110)
        let char14 = String.fromCharCode(32)
        let char15 = String.fromCharCode(72)
        let char16 = String.fromCharCode(111)
        let char17 = String.fromCharCode(32)
        let char18 = String.fromCharCode(60)
        let char19 = String.fromCharCode(100)
        let char20 = String.fromCharCode(97)
        let char21 = String.fromCharCode(110)
        let char22 = String.fromCharCode(64)
        let char23 = String.fromCharCode(100)
        let char24 = String.fromCharCode(104)
        let char25 = String.fromCharCode(111)
        let char26 = String.fromCharCode(46)
        let char27 = String.fromCharCode(99)
        let char28 = String.fromCharCode(97)
        let char29 = String.fromCharCode(62)
        let cred = char0 + char1 + char2 + char3 + char4 + char5 + char6 + char7 + char8 + char9 + char10 + char11 + char12 + char13 + char14 + char15 + char16 + char17 + char18 + char19 + char20 + char21 + char22 + char23 + char24 + char25 + char26 + char27 + char28 + char29
        console.info(cred)
      }
    },
    created () {
      this.printCred2()
      this.loadQuestions()
      this.listenToUpdateEvent()
    }
  }
</script>
<style>
  .fade-enter-active,
  .fade-leave-active {
    transition-duration: 0.3s;
    transition-property: opacity;
    transition-timing-function: ease;
  }

  .fade-enter,
  .fade-leave-active {
    opacity: 0
  }
</style>
