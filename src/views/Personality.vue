<template>
  <div class="PersonalityComponent">
    <full-page-hero :image="heroBackground">
      <template #title>Building People</template>
      <template #subtitle>Creating Positive People Experiences in Real Life</template>
    </full-page-hero>
    <wrapper-responsive-center>
      <copy-personality/>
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
  import HeroBackground from '../assets/hero-bg/personality.jpg'
  import FullPageHero from '../components/widgets/FullPageHero'
  import { PageGuardMixin } from '../mixins/page-guard'
  import CopyPersonality from '../components/copy/CopyPersonality'

  export default {
    name: 'Personality',
    components: {
      CopyPersonality,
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
  .PersonalityComponent {
  }
</style>
