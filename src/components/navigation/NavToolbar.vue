<template>
  <v-app-bar
    app
    :hide-on-scroll="isCoinListVisible"
    class="NavToolbarComponent highlight">
    <v-toolbar-title v-on:click="homeClick" class="toolbar-title headline text-uppercase">
      <span class="white--text text-shadow dh-font-primary pr-2">{{ theTitle }}</span>
      <span class="white--text text-shadow font-weight-thin">Products</span>
    </v-toolbar-title>
    <v-spacer/>
    <v-toolbar-items>
      <v-btn @click="clickCTA" href="mailto:dan@dho.ca" icon class=" white--text">
        <v-icon>mdi-email</v-icon>
      </v-btn>
    </v-toolbar-items>

    <template v-if="isCoinListVisible" #extension>
      <transition
        @before-enter="tListBeforeEnter"
        @enter="tListEnter">
        <div class="flex justify-center text-center align-center pt-1">
          <coin-list></coin-list>
        </div>
      </transition>
    </template>
  </v-app-bar>
</template>

<script>
  import CoinList from '../coins/CoinList'
  import { CoinTransitionMixin } from '../../mixins/coin-transition-mixin'
  import { mapGetters } from 'vuex'

  export default {
    name: 'NavToolbar',
    components: { CoinList },
    props: {
      // https://vuejs.org/v2/guide/components.html#Prop-Validation
      // propname: String
    },
    mixins: [
      CoinTransitionMixin
    ],
    computed: {
      ...mapGetters('game', [
        'isCoinListVisible'
      ])
    },
    watch: {},
    data: function () {
      return {
        theTitle: ''
      }
    },
    methods: {
      homeClick () {
        if (this.$route.name !== 'home') {
          this.$router.push({ name: 'home' })
        }
      },
      clickCTA () {
        this.$ga.event({
          eventCategory: 'toolbar email',
          eventAction: 'click',
          eventLabel: 'contact us toolbar'
          // eventValue: 10001
        })
      }
    },
    created () {
      let char1 = String.fromCharCode(68)
      let char2 = String.fromCharCode(65)
      let char3 = String.fromCharCode(78)
      let charsp = String.fromCharCode(32)
      let char4 = String.fromCharCode(72)
      let char5 = String.fromCharCode(79)
      this.theTitle = char1 + char2 + char3 + charsp + char4 + char5
      console.log(this.theTitle)
    },
    mounted () {
    }
  }
</script>

<style scoped>
  .NavToolbarComponent {
    .text-shadow {
      text-shadow: 2px 2px 8px #222222;
    }

    .toolbar-title {
      cursor: pointer;
    }
  }
</style>
