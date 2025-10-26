<template>
  <div class="CoinListComponent">
    <v-layout>
      <v-flex
        v-for="(q, key) in questions"
        :key="key">
        <transition
          @before-enter="tAwardBeforeEnter"
          @enter="tAwardEnter">
          <coin-awarded v-if="isCorrect(key)" :coin="q.medal" :route="key"/>
        </transition>
        <transition
          @enter="tBaseEnter">
          <coin-base v-if="!isCorrect(key)" :route="key"/>
        </transition>
        <div class="current white" v-if="$route.name === key"></div>
      </v-flex>
      <v-flex>
        <transition
          @before-enter="tAwardBeforeEnter"
          @enter="tAwardEnter">
          <coin-trophy v-if="isWinAll" route="congratulations"/>
        </transition>
        <transition
          @enter="tBaseEnter">
          <coin-base-trophy v-if="!isWinAll"/>
        </transition>
        <div class="current white" v-if="$route.name === 'congratulations'"></div>
      </v-flex>
    </v-layout>
  </div>
</template>

<script>
  import { mapGetters } from 'vuex'
  import CoinBase from './CoinBase'
  import CoinAwarded from './CoinAwarded'
  import CoinTrophy from './CoinTrophy'
  import CoinBaseTrophy from './CoinBaseTrophy'
  import { CoinTransitionMixin } from '../../mixins/coin-transition-mixin'

  export default {
    name: 'CoinList',
    components: { CoinBaseTrophy, CoinTrophy, CoinAwarded, CoinBase },
    props: {
      // https://vuejs.org/v2/guide/components.html#Prop-Validation
      // propname: String
    },
    mixins: [
      CoinTransitionMixin
    ],
    computed: {
      ...mapGetters('game', ['questions', 'isCorrect', 'isWinAll'])
    },
    watch: {},
    data: function () {
      return {}
    },
    methods: {},
    created () {
    },
    mounted () {
    }
  }
</script>

<style scoped>
  .CoinListComponent {
    display: inline-block;
    max-height: 48px;
    .current{
      height: 3px;
    }
    .active{
      border-bottom: 3px solid #0000ff;
    }
  }
</style>
