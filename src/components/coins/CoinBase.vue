<template>
  <img v-show="!hidden"
       ref="image"
       @mouseover="eBaseMouseOver"
       @mouseout="eBaseMouseOut"
       @click="onClick" :src="image"/>
</template>

<script>
  import Velocity from 'velocity-animate'
  import CoinBaseImg from '../../assets/coins/coin-empty.svg'
  import { CoinTransitionMixin } from '../../mixins/coin-transition-mixin'

  export default {
    name: 'CoinBase',
    components: {},
    props: {
      // https://vuejs.org/v2/guide/components.html#Prop-Validation
      // propname: String
      route: {
        type: String,
        default: ''
      }
    },
    mixins: [CoinTransitionMixin],
    computed: {},
    watch: {},
    data: function () {
      return {
        hidden: true,
        image: CoinBaseImg
      }
    },
    methods: {
      onClick () {
        if (this.$route.name !== this.route) {
          this.$router.push({ name: this.route })
        }
        this.eAnimateClick(event)
        this.$ga.event({
          eventCategory: 'coin base',
          eventAction: 'click',
          eventLabel: `to ${this.route}`,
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
    cursor: pointer;
  }
</style>
