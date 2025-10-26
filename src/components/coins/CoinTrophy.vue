<template>
  <img v-show="!hidden"
       @mouseover="eAwardMouseOver"
       @mouseout="eAwardMouseOut"
       @click="onClick" :src="image"/>
</template>

<script>
  import CoinTrophyImage from '../../assets/coins/coin-trophy.svg'
  import { CoinTransitionMixin } from '../../mixins/coin-transition-mixin'

  export default {
    name: 'CoinTrophy',
    components: {},
    props: {
      // https://vuejs.org/v2/guide/components.html#Prop-Validation
      // propname: String
      coin: {
        type: String,
        default: CoinTrophyImage
      },
      route: {
        type: String,
        default: ''
      }
    },
    mixins: [
      CoinTransitionMixin
    ],
    computed: {},
    watch: {},
    data: function () {
      return {
        hidden: true,
        image: this.coin
      }
    },
    methods: {
      onClick () {
        if (this.$route.name !== this.route) {
          this.$router.push({ name: this.route })
        }
        this.eAnimateClick(event)
        this.$ga.event({
          eventCategory: 'coin trophy',
          eventAction: 'click',
          eventLabel: `to ${this.route}`,
          // eventValue: 101
        })
      }
    },
    created () {
    },
    mounted () {
      this.$nextTick(() => {
        this.hidden = false
      })
    }
  }
</script>

<style scoped>
  img {
    height: var(--coin-height);
    width: auto;
    cursor: pointer;
  }
</style>
