<template>
  <img v-show="!hidden"
       ref="image"
       @mouseover="eTrophyBaseMouseOver"
       @mouseout="eTrophyBaseMouseOut"
       @click="onClick" :src="image"/>
</template>

<script>
  import Velocity from 'velocity-animate'
  import CoinBaseTrophyImg from '../../assets/coins/coin-empty.svg'
  import { CoinTransitionMixin } from '../../mixins/coin-transition-mixin'

  export default {
    name: 'CoinBaseTrophy',
    components: {},
    props: {
      // https://vuejs.org/v2/guide/components.html#Prop-Validation
      // propname: String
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
        image: CoinBaseTrophyImg
      }
    },
    methods: {
      onClick () {
        // if (this.$route.name !== this.route) {
        //   this.$router.push({ name: this.route })
        // }
        this.$ga.event({
          eventCategory: 'coin trophy',
          eventAction: 'click',
          eventLabel: `no route`,
          // eventValue: 101
        })
      },

      pulsateIfCurrentRoute () {
        if (this.$route.name === this.route) {
          let el = this.$refs.image
          Velocity(el, { scale: 1.1 }, { loop: true })
        }
      }
    },
    created () {
    },
    mounted () {
      let self = this
      this.$nextTick(() => {
        self.hidden = false
        // self.pulsateIfCurrentRoute()
      })
    }
  }
</script>

<style scoped>
  img {
    height: var(--coin-height);
    width: auto;
    cursor: not-allowed;
    opacity: 0.7;
  }
</style>
