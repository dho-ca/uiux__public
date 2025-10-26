<template>
  <div class="DesignComponent">
    <full-page-hero :image="heroBackground">
      <template #title>Every Great Idea</template>
      <template #subtitlee>Begins In a Dream</template>
    </full-page-hero>
    <wrapper-responsive-center>
      <copy-design/>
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
  // todo change hero
  import HeroBackground from '../assets/hero-bg/origin.jpg'
  import FullPageHero from '../components/widgets/FullPageHero'
  import { PageGuardMixin } from '../mixins/page-guard'
  import CopyDesign from '../components/copy/CopyDesign'

  export default {
    name: 'Design',
    components: {
      CopyDesign,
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
  .DesignComponent {
  }
</style>
