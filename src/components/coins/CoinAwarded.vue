<template>
  <img v-show="!hidden"
       @mouseover="eAwardMouseOver"
       @mouseout="eAwardMouseOut"
       @click="onClick"
       :src="image"
       :style="coinStyle"
  />
</template>

<script>
  import CoinAwardedImage from '../../assets/coins/coin-awarded.svg'
  import { CoinTransitionMixin } from '../../mixins/coin-transition-mixin'

  export default {
    name: 'CoinAwarded',
    components: {},
    props: {
      // https://vuejs.org/v2/guide/components.html#Prop-Validation
      // propname: String
      coin: {
        type: String,
        default: CoinAwardedImage
      },
      route: {
        type: String,
        default: ''
      },
      height: {
        type: Number,
        default: 0
      }
    },
    mixins: [CoinTransitionMixin],
    computed: {
      coinStyle () {
        if (this.height > 0) {
          return {
            height: `${this.height}px`,
            width: `${this.height}px`
          }
        } else {
          return {}
        }
      }
    },
    watch: {},
    data: function () {
      return {
        hidden: true,
        image: this.coin
      }
    },
    methods: {
      onClick (event) {
        if ((this.route !== '') && (this.$route.name !== this.route)) {
          this.$router.push({ name: this.route })
        }
        this.eAnimateClick(event)
        this.$emit('coinClicked', this.route)
        this.$ga.event({
          eventCategory: `coin ${this.coin}`,
          eventAction: 'click',
          eventLabel: `to ${this.route}`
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
