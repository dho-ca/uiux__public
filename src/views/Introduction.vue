<template>
  <div class="IntroductionComponent">
    <full-page-hero :image="heroBackground" text-color="black--text">
      <template #title>UX and Product Designer</template>
      <template #subtitle>Solving Problems Digitally</template>
    </full-page-hero>
    <wrapper-responsive-center>
      <markdown-copy>
        <p>I’m a driven, passionate, energetic product designer who learned to code just to bring my products to
          life!</p>
        <p>Empathy and a deadline oriented mindset is what I bring from my past career as a journalist and I also
          contribute a strong technical background from my experience as a developer.</p>
        <three-points>
          <template #one>
            <div :class="cssClass.threePoints">
              <v-icon :class="cssClass.threePointsIcon">mdi-brain</v-icon>
              <br class="hidden-xs-only"/>
              Quick<br class="hidden-xs-only"/> Learner
            </div>
          </template>
          <template #two>
            <div :class="cssClass.threePoints">
              <v-icon :class="cssClass.threePointsIcon">mdi-account-heart</v-icon>
              <br class="hidden-xs-only"/>
              Empathetic<br class="hidden-xs-only"/> Observer
            </div>
          </template>
          <template #three>
            <div :class="cssClass.threePoints">
              <v-icon :class="cssClass.threePointsIcon">mdi-draw</v-icon>
              <br class="hidden-xs-only"/>
              Passionate<br class="hidden-xs-only"/> Designer
            </div>
          </template>
        </three-points>
        <p>Let's embark on a journey that I hope will lead to a talk and we can learn about each other!</p>
        <h2>
          Earn coins for a reward
        </h2>
        <p>Along the way, you can earn coins for a reward by answering questions correctly. There’s a prize at the end
          of this pitch but you’ll have to earn it!</p>
        <p>Let's start you off with the first coin in the collection. Please claim the coin by clicking on it.</p>
        <div ref="coin" class="text-center">
          <coin-awarded @click.native="coinClick" :height="80" :coin="firstCoin"/>
        </div>
        <div v-if="isCoinListVisible" class="mt-5">
          <v-card class="elevation-0 ma-2 mx-sm-0">
            <v-card-text>
              <p class="text-center font-weight-bold dh-font-size-body mt-0">
                Great! Now that you've got the hang of this, we're ready to roll!
              </p>
              <div class="text-center">
                <v-btn class="success" @click="getStartedClick">Begin The Journey</v-btn>
                <div v-if="isWinAll">
                  <v-btn class="error--text" text @click="resetGame">Or Reset And Re-experience
                    This
                  </v-btn>
                </div>
              </div>
            </v-card-text>
          </v-card>

        </div>
      </markdown-copy>
    </wrapper-responsive-center>
  </div>
</template>

<script>
  import HeroBackground from '../assets/hero-bg/introduction.jpg'
  import WrapperResponsiveCenter from '../components/structure/WrapperResponsiveCenter'
  import PageCopy from '!raw-loader!../assets/copy/introduction.md'
  import FullPageHero from '../components/widgets/FullPageHero'
  import CoinAwarded from '../components/coins/CoinAwarded'
  import FirstCoin from '../assets/coins/coin-awarded.svg'
  import { mapGetters, mapActions } from 'vuex'
  import { MobileCardsMarginMixin } from '../mixins/mobile-cards-margin-mixin'
  import MarkdownCopy from '../components/structure/MarkdownCopy'
  import ThreePoints from '../components/structure/ThreePoints'
  import EmpathyIcon from '../assets/icons/account-heart.svg'
  import BrainIcon from '../assets/icons/brain.svg'

  export default {
    name: 'Introduction',
    components: {
      ThreePoints,
      MarkdownCopy,
      CoinAwarded,
      FullPageHero,
      WrapperResponsiveCenter
    },
    props: {
      // https://vuejs.org/v2/guide/components.html#Prop-Validation
      // propname: String
    },
    computed: {
      ...mapGetters('game', [
        'isCoinListVisible',
        'isWinAll'
      ])
    },
    mixins: [
      MobileCardsMarginMixin
    ],
    watch: {},
    data: function () {
      return {
        pageCopy: PageCopy,
        firstCoin: FirstCoin,
        heroBackground: HeroBackground,
        img: {
          brainIcon: BrainIcon,
          heartIcon: EmpathyIcon
        },
        cssClass: {
          threePoints: [
            'three-points',
            'pa-3',
            'pa-sm-10',
            'highlight--text',
            'text-xs-left',
            'text-sm-center'
          ],
          threePointsIcon: [
            'primary--text'
          ]
        }
      }
    },
    methods: {
      ...mapActions('game', [
        'showCoinList',
        'answerQuestion',
        'resetAnswers'
      ]),
      coinClick () {
        let el = this.$refs.coin
        let self = this
        console.log('Onboarding coin clicked')
        this.showCoinList()
        this.$nextTick(() => {
          this.answerQuestion({ key: 'home', answer: 1 })
          this.$nextTick(() => {
            setTimeout(() => {
              self.$scrollTo(el, { duration: 750, easing: 'easeOut' })
            }, 1000)
          })
        })
        this.$ga.event({
          eventCategory: 'front claim first coin',
          eventAction: 'click'
          // eventLabel: `no route`,
          // eventValue: 101
        })
      },
      getStartedClick () {
        this.$router.push({ name: 'simplify' })
        this.$ga.event({
          eventCategory: 'front get started',
          eventAction: 'click'
          // eventLabel: `no route`,
          // eventValue: 101
        })
      },
      resetGame () {
        this.$router.push({ name: 'reset' })
        this.$ga.event({
          eventCategory: 'front reset game',
          eventAction: 'click'
          // eventLabel: `no route`,
          // eventValue: 101
        })
      }
    },
    created () {
      if (this.$route.params['reset']) {
        this.$nextTick(() => {
          this.resetAnswers()
        })
      }
    },
    mounted () {

    }
  }
</script>

<style scoped>
  .IntroductionComponent {
    .three-points {
      font-size: 24px;

      .mdi {
        font-size: 60px;
      }
    }
  }
</style>
