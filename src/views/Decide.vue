<template>
  <div class="DecideComponent">
    <full-page-hero :image="heroBackground">
      <template #title>Informed Decisions</template>
      <template #subtitle>Present Elements to Inform or Motivate Actions</template>
    </full-page-hero>
    <wrapper-responsive-center>
      <copy-decide/>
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
  // import PageCopy from '!raw-loader!../assets/copy/Decide.md'
  import HeroBackground from '../assets/hero-bg/decide.jpg'
  import FullPageHero from '../components/widgets/FullPageHero'
  import { PageGuardMixin } from '../mixins/page-guard'
  import CopyDecide from '../components/copy/CopyDecide'

  export default {
    name: 'Decide',
    components: {
      CopyDecide,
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
  .DecideComponent {
  }
</style>
