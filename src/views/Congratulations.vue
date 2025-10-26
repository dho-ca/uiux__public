<template>
  <div class="CongratulationsComponent">
    <full-page-hero :image="heroBackground">
      <template #title><span class="white--text">We Have Won!</span></template>
      <template #subtitle><span class="white--text">Together We Can Forge a Path to Success!</span></template>
    </full-page-hero>

    <wrapper-responsive-center>
      <markdown-copy color-class="white--text">
        <copy-congratulations/>

        <div class="text-center pt-5 pb-10">
          <v-btn class="success" large
                 @click="contactDan()"
                 href="mailto:dan@dho.ca?subject=Pitch+App">
            Contact Dan Now
          </v-btn>
        </div>
        <p class="white--text">You have won a free drink (coffee / tea / beer) that you can claim when we meet in
          person.
          Terms and conditions<sup>+</sup> apply.</p>
        <p class="white--text subtitle-2">
          <sup>+</sup>You can claim the free drink if you hire Dan! :)
        </p>
        <p class="text-center">
          <v-btn text class="white--text"
                 @click="resetGame">Reset and Play Again!
          </v-btn>
        </p>
      </markdown-copy>
    </wrapper-responsive-center>

  </div>
</template>

<script>
  import WrapperResponsiveCenter from '../components/structure/WrapperResponsiveCenter'
  import FullPageHero from '../components/widgets/FullPageHero'
  import HeroBackground from '../assets/hero-bg/win.png'
  import { mapGetters } from 'vuex'
  import MarkdownCopy from '../components/structure/MarkdownCopy'
  import CopyCongratulations from '../components/copy/CopyCongratulations'

  export default {
    name: 'Congratulations',
    components: { CopyCongratulations, MarkdownCopy, FullPageHero, WrapperResponsiveCenter },
    props: {
      // https://vuejs.org/v2/guide/components.html#Prop-Validation
      // propname: String
    },
    computed: {
      ...mapGetters('game', ['isWinAll'])
    },
    watch: {},
    mixins: [],
    data: function () {
      return {
        heroBackground: HeroBackground
      }
    },
    methods: {
      contactDan () {
        this.$ga.event({
          eventCategory: 'trophy contact dan',
          eventAction: 'click'
          // eventLabel: `no route`,
          // eventValue: 101
        })
      },
      resetGame () {
        this.$router.push({ name: 'reset' })
        this.$ga.event({
          eventCategory: 'trophy reset game',
          eventAction: 'click'
          // eventLabel: `no route`,
          // eventValue: 101
        })
      }
    },
    created () {
      if (!this.isWinAll) {
        this.$router.push({ name: 'home' })
      }
    },
    mounted () {
    }
  }
</script>

<style scoped>
  .CongratulationsComponent {
    min-height: 100vh;
    background: rgb(99, 91, 233);
    background: linear-gradient(180deg, rgba(99, 91, 233, 1) 0%, rgba(141, 141, 230, 1) 29%, rgba(25, 60, 208, 1) 100%);
  }
</style>
