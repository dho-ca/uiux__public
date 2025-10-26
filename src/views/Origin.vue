<template>
  <div class="SimpleComponent">
    <full-page-hero :image="heroBackground">
      <template #title>Every Great Idea</template>
      <template #subtitle>Begins In a Dream</template>
    </full-page-hero>
    <wrapper-responsive-center>
      <copy-simple/>
    </wrapper-responsive-center>
    <wrapper-responsive-center>
      <page-question :route="$route.name"
                     next="projects"/>
    </wrapper-responsive-center>
  </div>
</template>

<script>
  import PageQuestion from '../components/widgets/PageQuestion'
  import WrapperResponsiveCenter from '../components/structure/WrapperResponsiveCenter'
  // import PageCopy from '!raw-loader!../assets/copy/Simple.md'
  import HeroBackground from '../assets/hero-bg/simplify.jpg'
  import FullPageHero from '../components/widgets/FullPageHero'
  import { PageGuardMixin } from '../mixins/page-guard'
  import CopySimple from '../components/copy/CopySimple'

  export default {
    name: 'Simple',
    components: {
      CopySimple,
      FullPageHero,
      WrapperResponsiveCenter,
      PageQuestion
    },
    props: {
      // https://vuejs.org/v2/guide/components.html#Prop-Validation
      // propname: String
    },
    computed: {},
    watch: {},
    mixins: [
      PageGuardMixin
    ],
    data: function () {
      return {
        heroBackground: HeroBackground
      }
    },
    methods: {},
    created () {
    },
    mounted () {
    }
  }
</script>

<style scoped>
  .SimpleComponent {
  }
</style>
