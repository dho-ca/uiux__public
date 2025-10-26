<template>
  <div class="WritingComponent">
    <full-page-hero :image="heroBackground">
      <template #title>Taking Things "Literary"</template>
      <template #subtitlee>Words Lead Your User As Much As Visual Elements</template>
    </full-page-hero>
    <wrapper-responsive-center>
      <copy-writing/>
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
  import HeroBackground from '../assets/hero-bg/writing.jpg'
  import FullPageHero from '../components/widgets/FullPageHero'
  import { PageGuardMixin } from '../mixins/page-guard'
  import CopyWriting from '../components/copy/CopyWriting'

  export default {
    name: 'Writing',
    components: {
      CopyWriting,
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
  .WritingComponent {
  }
</style>
