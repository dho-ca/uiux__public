<template>
  <div class="NavFooterComponent">
    <transition>
      <v-footer
        app
        v-show="$route.name !== 'home'"
        class="transparent text-center justify-center align-center">
        <coin-list/>
      </v-footer>
    </transition>
  </div>
</template>

<script>
  import Velocity from 'velocity-animate'
  import CoinList from '../coins/CoinList'

  export default {
    name: 'NavFooter',
    components: { CoinList },
    props: {
      // https://vuejs.org/v2/guide/components.html#Prop-Validation
      // propname: String
    },
    computed: {},
    watch: {},
    data: function () {
      return {}
    },
    methods: {
      beforeEnter (el) {
        el.style.opacity = 0
      },
      enter (el, done) {
        Velocity(el, { opacity: 1 }, { duration: 600, complete: done })
      },
      leave (el, done) {
      }
    },
    created () {
    },
    mounted () {
    }
  }
</script>

<style scoped>
  .NavFooterComponent {
  }
</style>
