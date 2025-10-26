<template>
  <div class="CodingComponent">
    <full-page-hero :image="heroBackground">
      <template #title>Design To Life</template>
      <template #subtitle>Bringing Imagination to Life</template>
    </full-page-hero>
    <wrapper-responsive-center>
      <copy-coding/>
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
  import HeroBackground from '../assets/hero-bg/coding.jpg'
  import FullPageHero from '../components/widgets/FullPageHero'
  import { PageGuardMixin } from '../mixins/page-guard'
  import CopyCoding from '../components/copy/CopyCoding'

  export default {
    name: 'Coding',
    components: {
      CopyCoding,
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
  .CodingComponent {
  }
</style>
