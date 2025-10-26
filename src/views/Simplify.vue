<template>
  <div class="SimplifyComponent">
    <full-page-hero :image="heroBackground">
      <template #title>Simplify Actions</template>
      <template #subtitle>Create Intuitive, Meaningful Interfaces</template>
    </full-page-hero>
    <wrapper-responsive-center>
      <copy-simplify/>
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
  // import PageCopy from '!raw-loader!../assets/copy/Simplify.md'
  import HeroBackground from '../assets/hero-bg/simplify.jpg'
  import FullPageHero from '../components/widgets/FullPageHero'
  import { PageGuardMixin } from '../mixins/page-guard'
  import CopySimplify from '../components/copy/CopySimplify'

  export default {
    name: 'Simplify',
    components: {
      CopySimplify,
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
  .SimplifyComponent {
  }
</style>
