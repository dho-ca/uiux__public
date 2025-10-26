<template>
  <div class="Reset.vueComponent">
    <full-page-hero :image="heroBackground">
      <template #title>Reset All Answers</template>
      <template #subtitle>Experience The Fun Again</template>
    </full-page-hero>
    <wrapper-responsive-center>
      <markdown-copy>
        <vue-markdown :source="pageCopy"></vue-markdown>
      </markdown-copy>
      <div class="text-center">
        <v-btn @click="resetClick" class="error">Let's Do It Over</v-btn>
      </div>
    </wrapper-responsive-center>
  </div>
</template>

<script>
  import FullPageHero from '../components/widgets/FullPageHero'
  import HeroBackground from '../assets/hero-bg/reset.svg'
  import PageCopy from '!raw-loader!../assets/copy/reset.md'
  import WrapperResponsiveCenter from '../components/structure/WrapperResponsiveCenter'
  import MarkdownCopy from '../components/structure/MarkdownCopy'


  export default {
    name: 'Reset.vue',
    components: { MarkdownCopy, WrapperResponsiveCenter, FullPageHero },
    props: {
      // https://vuejs.org/v2/guide/components.html#Prop-Validation
      // propname: String
    },
    computed: {},
    watch: {},
    data: function () {
      return {
        heroBackground: HeroBackground,
        pageCopy: PageCopy
      }
    },
    methods: {
      resetClick () {
        this.$router.push({ name: 'home', params: { reset: true } })
      }
    },
    created () {
    },
    mounted () {
    }
  }
</script>

<style scoped>
  .Reset.vueComponent {
  }
</style>
